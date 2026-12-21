import type { Metadata } from "next";
import Link from "next/link";

import { LEGAL_NAME, STORE_ADDRESS, cityLine } from "@/lib/constants";
import { getContactChannels } from "@/lib/data/catalog";
import { localePath } from "@/lib/i18n";
import { LEGAL } from "@/lib/i18n/dictionaries/legal";
import { resolveLocale } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-static";

export async function generateMetadata({ params }: PageProps<"/[locale]/legal">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const l = LEGAL[locale];
  return pageMetadata({ locale, path: "/legal", title: l.metaTitle, description: l.metaDescription });
}

export default async function LegalPage({ params }: PageProps<"/[locale]/legal">) {
  const locale = await resolveLocale(params);
  const l = LEGAL[locale];
  const channels = await getContactChannels();
  const href = (path: string) => localePath(locale, path);
  const contacts = [
    channels.email && { label: channels.email, href: `mailto:${channels.email}` },
    channels.telegram && { label: `Telegram @${channels.telegram.replace(/^@/, "")}`, href: `https://t.me/${channels.telegram.replace(/^@/, "")}` },
    channels.phone && { label: channels.phone, href: `tel:${channels.phone.replace(/[^\d+]/g, "")}` },
  ].filter((c): c is { label: string; href: string } => Boolean(c));

  const policies = [
    { label: l.policies.authenticity, href: href("/authenticity") },
    { label: l.policies.payment, href: href("/payment-shipping") },
    { label: l.policies.privacy, href: href("/privacy") },
    { label: l.policies.contact, href: href("/contact") },
  ];

  return (
    <div className="mx-auto max-w-3xl px-6 pt-32 pb-20">
      <h1 className="font-heading text-4xl font-light">{l.title}</h1>
      <div className="mt-12 space-y-10 text-base leading-relaxed text-foreground/80">
        <section>
          <h2 className="text-xl text-foreground">{l.companyTitle}</h2>
          <p className="mt-3">{l.companyBody}</p>
          {l.lawNote && <p className="mt-4 text-sm text-foreground/60">{l.lawNote}</p>}
          <address className="mt-4 not-italic">
            <span className="text-foreground">{LEGAL_NAME}</span>
            <br />
            {STORE_ADDRESS.street}
            <br />
            {cityLine(STORE_ADDRESS)}
            <br />
            {locale === "de" ? "USA" : STORE_ADDRESS.countryName}
          </address>
          {contacts.length > 0 && (
            <p className="mt-4">
              {l.contactLabel}:{" "}
              {contacts.map((c, i) => (
                <span key={c.href}>
                  {i > 0 && " · "}
                  <a href={c.href} className="underline underline-offset-4">
                    {c.label}
                  </a>
                </span>
              ))}
            </p>
          )}
        </section>

        {l.disputeTitle && (
          <section>
            <h2 className="text-xl text-foreground">{l.disputeTitle}</h2>
            <p className="mt-3">{l.disputeBody}</p>
          </section>
        )}

        <section>
          <h2 className="text-xl text-foreground">{l.policiesTitle}</h2>
          <ul className="mt-3 space-y-1.5">
            {policies.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="underline underline-offset-4 hover:text-foreground">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
