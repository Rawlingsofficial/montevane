import { BAG_SUB_CATEGORIES, BRAND_SUBCATEGORIES, CONDITION_SUBS, brandPath } from "@/lib/catalog/taxonomy";
import { countProducts, getBrandConditions, getBrands, getCategories, getCollections, getLiveModels, getProductIndex, getSubcategories, landingIndexable } from "@/lib/data/catalog";
import { publishedPosts, TOPICS } from "@/lib/journal";
import { DEFAULT_LOCALE, LOCALES, siteUrl, type Locale } from "@/lib/i18n/config";
import { GOOGLE_SHOPPING_SKUS } from "@/lib/feeds/channels";
import { RATGEBER } from "@/lib/ratgeber";
import { absoluteUrl, languageAlternates } from "@/lib/seo/metadata";

/**
 * Sitemaps. /sitemap.xml is an index pointing at /sitemaps/priority.xml (the
 * pages that matter most, so they are crawled first and their indexing can be
 * tracked on their own in Search Console), one file per language
 * (/sitemaps/en.xml, …) and /sitemap-images.xml.
 *
 * Product pages are listed in English and German only: the Uzbek product pages
 * still exist, but get almost no searches, and a young domain's crawl budget
 * is better spent on the other two. A single file with every
 * language and its hreflang links grew past 13 MB and was rebuilt on every
 * request, which crawlers often give up on; the per-language files are a few
 * MB each and served from cache.
 */

type Entry = { path: string; priority: number; lastModified?: Date; locales?: readonly Locale[]; key?: boolean };

export const SITEMAP_LOCALES = LOCALES;
export const SITEMAP_FILES = ["priority", ...SITEMAP_LOCALES] as const;
const PRODUCT_LOCALES = ["en", "de"] as const satisfies readonly Locale[];
const PRIORITY_LOCALES = ["en", "de"] as const satisfies readonly Locale[];

async function entries(): Promise<Entry[]> {
  const [products, brands, categories, collections, models] = await Promise.all([
    getProductIndex(),
    getBrands(),
    getCategories(),
    getCollections(),
    getLiveModels(),
  ]);
  const subcategories = await Promise.all(
    categories.map(async (c) => {
      const subs = await getSubcategories(c.slug);
      // Bag landing pages join the sitemap only when indexable (see landingIndexable).
      const total = BAG_SUB_CATEGORIES.has(c.slug) ? await countProducts({ category: c.slug }) : 0;
      const paths = subs.filter((s) => !BAG_SUB_CATEGORIES.has(c.slug) || landingIndexable(s.count, total)).map((s) => `/shop/${c.slug}/${s.slug}`);
      if (!BRAND_SUBCATEGORIES.has(c.slug)) return paths;
      // Each watch brand's New / Pre-Owned page, same rule against the brand's own total.
      const conditions = await Promise.all(
        subs.map(async (s) => (await getBrandConditions(s.slug)).filter((x) => landingIndexable(x.count, s.count)).map((x) => `/shop/${c.slug}/${s.slug}/${x.slug}`))
      );
      // All-brands New / Pre-Owned pages.
      const watchTotal = await countProducts({ category: c.slug });
      const all = await Promise.all(
        CONDITION_SUBS.map(async (x) => (landingIndexable(await countProducts({ category: c.slug, condition: x.condition }), watchTotal) ? [`/shop/${c.slug}/${x.slug}`] : []))
      );
      return [...all.flat(), ...paths, ...conditions.flat()];
    })
  );

  return [
    { path: "/", priority: 1, key: true },
    { path: "/products", priority: 0.9, key: true },
    { path: "/in-stock", priority: 0.9, key: true },
    ...categories.map((c) => ({ path: `/shop/${c.slug}`, priority: 0.9, key: true })),
    ...subcategories.flat().map((path) => ({ path, priority: 0.8 })),
    ...models.map((m) => ({ path: `/models/${m.slug}`, priority: 0.9, key: true })),
    ...products.map((p) => ({
      path: `/products/${p.slug}`,
      priority: 0.8,
      lastModified: p.updatedAt,
      locales: PRODUCT_LOCALES,
      // In-stock pieces and everything in the Google Shopping feed.
      key: p.inStock || GOOGLE_SHOPPING_SKUS.includes(p.sku),
    })),
    { path: "/brands", priority: 0.7 },
    // Watch-only brands are already listed as /shop/watches/<brand>.
    ...brands.map((b) => ({ path: brandPath(b.slug, b.categories), priority: 0.7 })).filter((e) => e.path.startsWith("/brands/")),
    { path: "/collections", priority: 0.6 },
    ...collections.map((c) => ({ path: `/collections/${c.slug}`, priority: 0.6 })),
    { path: "/authenticity", priority: 0.6, key: true },
    { path: "/payment-shipping", priority: 0.6, key: true },
    // German-only shipping page (DDP for Germany, Austria, Switzerland).
    { path: "/versand", priority: 0.6, key: true, locales: ["de"] as const },
    // German buying guides (German only).
    { path: "/ratgeber", priority: 0.5, locales: ["de"] as const },
    ...RATGEBER.map((r) => ({ path: `/ratgeber/${r.slug}`, priority: 0.7, key: true, lastModified: new Date(r.date), locales: ["de"] as const })),
    { path: "/contact", priority: 0.6, key: true },
    { path: "/sell", priority: 0.6 },
    { path: "/about", priority: 0.5, key: true },
    { path: "/privacy", priority: 0.2 },
    { path: "/legal", priority: 0.2 },
    // Journal articles are English-only.
    { path: "/journal", priority: 0.5, locales: [DEFAULT_LOCALE] },
    ...TOPICS.filter((t) => publishedPosts().some((p) => p.cluster === t.id)).map((t) => ({ path: `/journal/topic/${t.id}`, priority: 0.4, locales: [DEFAULT_LOCALE] as const })),
    ...publishedPosts().map((post) => ({ path: `/journal/${post.slug}`, priority: 0.7, lastModified: new Date(post.updated ?? post.date), locales: [DEFAULT_LOCALE] as const })),
  ];
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// lastmod only where the date is real (products, journal): a "now" on every
// page tells crawlers nothing and teaches them to ignore the field.
function urlTag(locale: Locale, { path, priority, lastModified, locales = LOCALES }: Entry): string {
  const links = Object.entries(languageAlternates(path, locales))
    .map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${esc(href)}"/>`)
    .join("");
  const lastmod = lastModified ? `<lastmod>${lastModified.toISOString()}</lastmod>` : "";
  return `<url><loc>${esc(absoluteUrl(locale, path))}</loc>${links}${lastmod}<priority>${priority}</priority></url>`;
}

const urlset = (urls: string[]) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;

/** Every page in one language, each with its hreflang alternates. */
export async function localeSitemap(locale: Locale): Promise<string> {
  return urlset((await entries()).filter((e) => (e.locales ?? LOCALES).includes(locale)).map((e) => urlTag(locale, e)));
}

/** Key pages (home, categories, models, in-stock and Google-feed pieces, trust pages) in English and German. */
export async function prioritySitemap(): Promise<string> {
  const key = (await entries()).filter((e) => e.key);
  return urlset(PRIORITY_LOCALES.flatMap((locale) => key.filter((e) => (e.locales ?? LOCALES).includes(locale)).map((e) => urlTag(locale, e))));
}

/** The index Search Console and robots.txt point at. */
export function sitemapIndex(): string {
  const now = new Date().toISOString();
  const files = [...SITEMAP_FILES.map((f) => `/sitemaps/${f}.xml`), "/sitemap-images.xml"];
  const body = files.map((f) => `<sitemap><loc>${siteUrl()}${f}</loc><lastmod>${now}</lastmod></sitemap>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
}
