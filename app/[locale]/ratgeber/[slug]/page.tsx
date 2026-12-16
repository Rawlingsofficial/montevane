import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RichText } from "@/components/journal/RichText";
import { ProductCard } from "@/components/products/ProductCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { ListingFaq } from "@/components/shop/ListingFaq";
import { SITE_NAME } from "@/lib/constants";
import { getProducts } from "@/lib/data/catalog";
import { localePath } from "@/lib/i18n";
import { resolveLocale } from "@/lib/i18n/server";
import { RATGEBER, getRatgeber, type RBlock } from "@/lib/ratgeber";
import { absoluteUrl, pageMetadata } from "@/lib/seo/metadata";

// German buying guides — German only (other languages 404).
export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return RATGEBER.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/ratgeber/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const r = getRatgeber((await params).slug);
  if (locale !== "de" || !r) return {};
  return pageMetadata({ locale, path: `/ratgeber/${r.slug}`, title: r.metaTitle, description: r.description, locales: ["de"], type: "article" });
}

function Block({ block }: { block: RBlock }) {
  if (typeof block === "string")
    return (
      <p className="mt-4 text-base leading-relaxed text-foreground/80">
        <RichText text={block} locale="de" />
      </p>
    );
  if ("list" in block)
    return (
      <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-foreground/80">
        {block.list.map((item) => (
          <li key={item}>
            <RichText text={item} locale="de" />
          </li>
        ))}
      </ul>
    );
  return (
    <div className="mt-5 overflow-x-auto">
      <table className="w-full min-w-[30rem] text-left text-sm">
        <thead className="text-xs tracking-[0.1em] text-muted-foreground uppercase">
          <tr className="border-b border-border">
            {block.table.head.map((h) => (
              <th key={h} className="py-2 pr-4 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {block.table.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i} className={`py-3 pr-4 align-top ${i === 0 ? "font-medium whitespace-nowrap" : "text-foreground/80"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function RatgeberPage({ params }: PageProps<"/[locale]/ratgeber/[slug]">) {
  const locale = await resolveLocale(params);
  const r = getRatgeber((await params).slug);
  if (locale !== "de" || !r) notFound();
  const { title: picksTitle, ...filter } = r.picks;
  const products = await getProducts(filter, locale);
  const url = absoluteUrl(locale, `/ratgeber/${r.slug}`);

  return (
    <article className="mx-auto max-w-3xl px-6 pt-28 pb-24 lg:pt-32">
      <Breadcrumbs
        locale={locale}
        items={[
          { name: "Start", path: "/" },
          { name: "Ratgeber", path: "/ratgeber" },
          { name: r.title, path: `/ratgeber/${r.slug}` },
        ]}
      />
      <p className="text-xs tracking-[0.25em] text-[var(--gold)] uppercase">Ratgeber</p>
      <h1 className="mt-3 font-heading text-3xl font-light sm:text-4xl">{r.title}</h1>
      {r.intro.map((p) => (
        <p key={p.slice(0, 30)} className="mt-5 text-lg leading-relaxed text-foreground/80">
          <RichText text={p} locale="de" />
        </p>
      ))}

      {r.sections.map((s) => (
        <section key={s.heading} className="mt-12">
          <h2 className="text-2xl">{s.heading}</h2>
          {s.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </section>
      ))}

      {products.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl">{picksTitle}</h2>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} locale={locale} />
            ))}
          </div>
        </section>
      )}

      <ListingFaq title="Häufige Fragen" items={r.faq} />

      <nav className="mt-12 flex flex-wrap gap-3" aria-label="Weiter im Shop">
        {r.shop.map((s) => (
          <Link key={s.path} href={localePath(locale, s.path)} className="border border-border px-4 py-2 text-xs tracking-[0.1em] uppercase hover:border-foreground">
            {s.label}
          </Link>
        ))}
        <Link href={localePath(locale, "/ratgeber")} className="border border-border px-4 py-2 text-xs tracking-[0.1em] uppercase hover:border-foreground">
          Alle Ratgeber
        </Link>
      </nav>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: r.title,
          description: r.description,
          inLanguage: "de",
          datePublished: r.date,
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: SITE_NAME },
          publisher: { "@type": "Organization", name: SITE_NAME },
        }}
      />
    </article>
  );
}
