import Link from "next/link";

import { ProductCard } from "@/components/products/ProductCard";
import { countProducts, getProducts } from "@/lib/data/catalog";
import { fmt, getDictionary, localePath, type Locale } from "@/lib/i18n";

/** Home: eight pieces marked In stock (bags, watches, silk interleaved) and a link to all of them. */
export async function InStockNow({ locale }: { locale: Locale }) {
  const [bags, watches, silk, total] = await Promise.all([
    Promise.all(["birkin-bags", "kelly-bags"].map((category) => getProducts({ inStock: true, category, listing: { filters: {}, sort: "price_desc" }, limit: 3 }, locale))).then(
      ([b, k]) => [b[0], k[0], b[1], b[2]].filter((x) => x !== undefined)
    ),
    getProducts({ inStock: true, category: "watches", listing: { filters: {}, sort: "price_desc" }, limit: 3 }, locale),
    getProducts({ inStock: true, category: "twilly-scarves", limit: 1 }, locale),
    countProducts({ inStock: true }),
  ]);
  const products = [bags[0], watches[0], bags[1], watches[1], bags[2], silk[0], bags[3], watches[2]].filter((x) => x !== undefined);
  if (products.length === 0) return null;
  const t = getDictionary(locale).home;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <div className="mb-8 flex items-end justify-between gap-6 lg:mb-12">
        <div>
          <p className="text-xs font-medium tracking-[0.25em] text-[var(--gold)] uppercase">{t.inStockEyebrow}</p>
          <h2 className="mt-3 text-3xl lg:text-4xl">{t.inStockTitle}</h2>
          <p className="mt-3 max-w-xl text-sm text-foreground/70">{t.inStockBody}</p>
        </div>
        <Link
          href={localePath(locale, "/in-stock")}
          className="hidden shrink-0 text-xs font-medium tracking-[0.15em] text-foreground/70 uppercase hover:text-[var(--gold)] sm:block"
        >
          {fmt(t.inStockAll, { n: total })} →
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} locale={locale} />
        ))}
      </div>
      <Link
        href={localePath(locale, "/in-stock")}
        className="mt-10 inline-block border border-foreground px-6 py-3 text-xs font-medium tracking-[0.15em] uppercase transition-colors hover:bg-foreground hover:text-white sm:hidden"
      >
        {fmt(t.inStockAll, { n: total })}
      </Link>
    </section>
  );
}
