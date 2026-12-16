import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { PageHero } from "@/components/common/PageHero";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getContactChannels, getProducts } from "@/lib/data/catalog";
import { getDictionary } from "@/lib/i18n";
import { resolveLocale } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo/metadata";

// Every piece marked In stock, grouped — one crawlable page that links them all.
export const revalidate = 21600;

const GROUPS: { key: string; categories: string[] }[] = [
  { key: "bags", categories: ["birkin-bags", "kelly-bags"] },
  { key: "watches", categories: ["watches"] },
  { key: "silk", categories: ["twilly-scarves", "scarves-shawls", "bag-charms"] },
  { key: "other", categories: ["bag-organizers", "jewelry"] },
];

export async function generateMetadata({ params }: PageProps<"/[locale]/in-stock">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale).home;
  return pageMetadata({ locale, path: "/in-stock", title: t.inStockMetaTitle, description: t.inStockMetaDescription });
}

export default async function InStockPage({ params }: PageProps<"/[locale]/in-stock">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const [products, channels] = await Promise.all([getProducts({ inStock: true, listing: { filters: {}, sort: "price_desc" }, limit: 500 }, locale), getContactChannels()]);

  return (
    <>
      <PageHero eyebrow={t.home.inStockEyebrow} title={t.home.inStockTitle} description={t.home.inStockBody} image="service" priority />
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
        <Breadcrumbs locale={locale} items={[{ name: t.nav.home, path: "/" }, { name: t.home.inStockTitle, path: "/in-stock" }]} />
        <p className="max-w-3xl text-base leading-relaxed text-foreground/80">{t.home.inStockIntro}</p>
        {GROUPS.map((g) => {
          const items = products.filter((p) => g.categories.includes(p.categorySlug));
          if (!items.length) return null;
          return (
            <section key={g.key} className="mt-14">
              <h2 className="mb-6 text-2xl">
                {t.home.inStockGroups[g.key]} <span className="text-base text-muted-foreground">({items.length})</span>
              </h2>
              <ProductGrid products={items} channels={channels} locale={locale} />
            </section>
          );
        })}
      </div>
    </>
  );
}
