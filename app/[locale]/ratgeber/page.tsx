import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { localePath } from "@/lib/i18n";
import { resolveLocale } from "@/lib/i18n/server";
import { RATGEBER } from "@/lib/ratgeber";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-static";

const TITLE = "Ratgeber: Hermès Birkin & Kelly kaufen";
const DESCRIPTION = "Unsere Ratgeber zum Kauf von Hermès Birkin und Kelly: Echtheit, Größen, Datumsstempel, Preise, Zoll und Versand – verständlich auf Deutsch.";

export async function generateMetadata({ params }: PageProps<"/[locale]/ratgeber">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  if (locale !== "de") return {};
  return pageMetadata({ locale, path: "/ratgeber", title: TITLE, description: DESCRIPTION, locales: ["de"] });
}

export default async function RatgeberIndex({ params }: PageProps<"/[locale]/ratgeber">) {
  const locale = await resolveLocale(params);
  if (locale !== "de") notFound();
  return (
    <div className="mx-auto max-w-3xl px-6 pt-28 pb-24 lg:pt-32">
      <Breadcrumbs locale={locale} items={[{ name: "Start", path: "/" }, { name: "Ratgeber", path: "/ratgeber" }]} />
      <h1 className="font-heading text-3xl font-light sm:text-4xl">{TITLE}</h1>
      <p className="mt-4 text-base leading-relaxed text-foreground/80">{DESCRIPTION}</p>
      <ul className="mt-10 divide-y divide-border border-y border-border">
        {RATGEBER.map((r) => (
          <li key={r.slug}>
            <Link href={localePath(locale, `/ratgeber/${r.slug}`)} className="block py-6 hover:text-[var(--gold)]">
              <span className="block text-xl">{r.title}</span>
              <span className="mt-2 block text-sm text-foreground/70">{r.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
