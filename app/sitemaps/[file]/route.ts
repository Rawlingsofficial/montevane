import { localeSitemap, prioritySitemap, SITEMAP_FILES, SITEMAP_LOCALES } from "@/lib/seo/sitemap";
import type { Locale } from "@/lib/i18n/config";

// /sitemaps/priority.xml plus one sitemap per language (/sitemaps/en.xml, …), listed in /sitemap.xml.
// Built ahead and served from cache; rebuilt hourly for new products.
export const dynamic = "force-static";
export const revalidate = 43200;
export const dynamicParams = false;

export function generateStaticParams() {
  return SITEMAP_FILES.map((f) => ({ file: `${f}.xml` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const name = (await params).file.replace(/\.xml$/, "");
  const headers = { "Content-Type": "application/xml; charset=utf-8" };
  if (name === "priority") return new Response(await prioritySitemap(), { headers });
  const locale = name as Locale;
  if (!SITEMAP_LOCALES.includes(locale)) return new Response("Not found", { status: 404 });
  return new Response(await localeSitemap(locale), { headers });
}
