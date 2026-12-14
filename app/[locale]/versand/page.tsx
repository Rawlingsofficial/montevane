import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { PageHero } from "@/components/common/PageHero";
import { PaymentMethods } from "@/components/common/PaymentMethods";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContactChannels } from "@/lib/data/catalog";
import { localePath } from "@/lib/i18n";
import { resolveLocale } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo/metadata";
import { faqLd } from "@/lib/seo/structured-data";

// German-only page: shipping to Germany, Austria and Switzerland with duties
// and import VAT paid up front (DDP). Other languages 404.

export const dynamic = "force-static";

const TITLE = "Versand nach Deutschland, Österreich & Schweiz";
const DESCRIPTION =
  "Versicherter Expressversand nach Deutschland, Österreich und in die Schweiz. Zoll und Einfuhrumsatzsteuer sind im Endpreis enthalten (DDP) – bei der Lieferung zahlen Sie nichts mehr. 14 Tage kostenlose Rückgabe.";

export async function generateMetadata({ params }: PageProps<"/[locale]/versand">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  if (locale !== "de") return {};
  return pageMetadata({ locale, path: "/versand", title: TITLE, description: DESCRIPTION, locales: ["de"] });
}

const RATES = [
  { value: "unter 2.000 $ (ca. 1.800 €)", cost: "55 $ (ca. 50 €)" },
  { value: "2.000 – 5.000 $ (ca. 1.800 – 4.500 €)", cost: "95 $ (ca. 86 €)" },
  { value: "über 5.000 $ (ca. 4.500 €)", cost: "kostenlos" },
  { value: "über 100.000 $", cost: "kostenloser Sicherheitskurier, persönlich abgestimmt" },
];

const VAT = [
  { country: "Deutschland", vat: "19 %", duty: "ja" },
  { country: "Österreich", vat: "20 %", duty: "ja" },
  { country: "Schweiz", vat: "8,1 % (Schweizer MwSt.)", duty: "nein" },
  { country: "Frankreich", vat: "20 %", duty: "ja" },
  { country: "Italien", vat: "22 %", duty: "ja" },
  { country: "Spanien, Niederlande, Belgien", vat: "21 %", duty: "ja" },
  { country: "Luxemburg", vat: "17 %", duty: "ja" },
  { country: "Irland", vat: "23 %", duty: "ja" },
];

const FAQ = [
  {
    q: "Muss ich bei der Lieferung Zoll oder Steuern bezahlen?",
    a: "Nein. Wir liefern verzollt (DDP): Zoll und Einfuhrumsatzsteuer zahlen wir vorab an der Grenze. Sie sind im Endpreis auf der Produktseite bereits enthalten. Bei der Zustellung fallen keine weiteren Kosten an.",
  },
  {
    q: "Wie lange dauert die Lieferung?",
    a: "Stücke mit „Auf Lager“ verlassen uns innerhalb weniger Werktage und sind meist nach 1 bis 3 Werktagen bei Ihnen. Stücke mit „Auf Bestellung“ besorgen wir für Sie und versenden sie innerhalb von 14 Tagen.",
  },
  {
    q: "Ist die Sendung versichert?",
    a: "Ja. Jede Sendung ist bis zur Übergabe voll versichert, mit Sendungsverfolgung und Zustellung gegen Unterschrift.",
  },
  {
    q: "Kann ich zurückgeben?",
    a: "Ja, innerhalb von 14 Tagen nach Lieferung – ungetragen und vollständig. Die Rücksendung ist kostenlos: Wir schicken Ihnen ein vorausbezahltes, versichertes Versandetikett. Die Erstattung geht innerhalb von 7 Tagen nach Eingang und Prüfung auf das Konto, von dem Sie bezahlt haben.",
  },
];

export default async function VersandPage({ params }: PageProps<"/[locale]/versand">) {
  const locale = await resolveLocale(params);
  if (locale !== "de") notFound();
  const channels = await getContactChannels();
  const h2 = "text-2xl";
  const p = "mt-3 text-base leading-relaxed text-foreground/80";
  const th = "py-2 pr-4 font-normal";
  const td = "py-3 pr-4 align-top";

  return (
    <>
      <PageHero eyebrow="Service" title={TITLE} description="Versichert, verzollt und ohne Überraschungen an der Haustür." image="service" priority />

      <div className="mx-auto max-w-3xl space-y-14 px-6 py-20">
        <section>
          <h2 className={h2}>Das Wichtigste in Kürze</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-foreground/80">
            <li>Endpreis inklusive Zoll und Einfuhrumsatzsteuer – bei der Lieferung zahlen Sie nichts mehr.</li>
            <li>Versicherter Expressversand mit Sendungsverfolgung und Zustellung gegen Unterschrift.</li>
            <li>„Auf Lager“: Versand innerhalb weniger Werktage. „Auf Bestellung“: Versand innerhalb von 14 Tagen.</li>
            <li>Kostenloser Versand ab 5.000 $ (ca. 4.500 €).</li>
            <li>14 Tage Rückgabe, Rücksendung kostenlos.</li>
          </ul>
        </section>

        <section>
          <h2 className={h2}>Was kostet der Versand?</h2>
          <p className={p}>Wir organisieren jede Lieferung selbst. Die Versandkosten richten sich nach dem Wert des Stücks:</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead className="text-xs tracking-[0.1em] text-muted-foreground uppercase">
                <tr className="border-b border-border">
                  <th className={th}>Wert des Stücks</th>
                  <th className={th}>Versand nach Europa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {RATES.map((r) => (
                  <tr key={r.value}>
                    <td className={td}>{r.value}</td>
                    <td className={`${td} text-foreground/80`}>{r.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Euro-Beträge gerundet; maßgeblich ist der Betrag auf der Produktseite.</p>
        </section>

        <section>
          <h2 className={h2}>Zoll und Einfuhrumsatzsteuer: so funktioniert DDP</h2>
          <p className={p}>
            Wir versenden aus den USA. Bei einer Lieferung in die EU oder die Schweiz fallen deshalb Zoll und Einfuhrumsatzsteuer an. Damit Sie keine
            Überraschung an der Haustür erleben, liefern wir verzollt („Delivered Duty Paid“): Wir zahlen beides vorab, und es ist im Endpreis auf jeder
            Produktseite bereits ausgewiesen – wie auf einer Rechnung.
          </p>
          <p className={p}>
            Der Zoll richtet sich nach der Warenart – für Lederhandtaschen etwa 3 %, für Seidentücher 8 %, für Uhren etwa 4,5 % und für Schmuck 2,5 %. Die
            Einfuhrumsatzsteuer berechnet sich auf Preis, Versand und Zoll zusammen und hängt vom Land ab:
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead className="text-xs tracking-[0.1em] text-muted-foreground uppercase">
                <tr className="border-b border-border">
                  <th className={th}>Lieferland</th>
                  <th className={th}>Einfuhrumsatzsteuer</th>
                  <th className={th}>Zoll</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {VAT.map((v) => (
                  <tr key={v.country}>
                    <td className={td}>{v.country}</td>
                    <td className={`${td} text-foreground/80`}>{v.vat}</td>
                    <td className={`${td} text-foreground/80`}>{v.duty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 border border-border bg-[var(--ivory)] p-5 text-sm">
            <p className="text-xs tracking-[0.1em] uppercase">Beispiel: Hermès Birkin 30 Togo nach Deutschland</p>
            <dl className="mt-3 divide-y divide-border/70">
              {[
                ["Preis", "18.550 €"],
                ["Versand (versichert, Express)", "kostenlos"],
                ["Zoll (3 %)", "557 €"],
                ["Einfuhrumsatzsteuer (19 %)", "3.630 €"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-1.5">
                  <dt>{k}</dt>
                  <dd className="tabular-nums">{v}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-4 pt-3 font-medium">
                <dt>Gesamt – alles inklusive</dt>
                <dd className="tabular-nums">22.737 €</dd>
              </div>
            </dl>
          </div>
          <p className={p}>Den genauen Endbetrag bestätigen wir Ihnen immer vor der Zahlung.</p>
        </section>

        <section>
          <h2 className={h2}>Lieferzeit</h2>
          <p className={p}>
            Stücke mit „Auf Lager“ verlassen uns innerhalb weniger Werktage; mit Expressversand sind sie meist nach 1 bis 3 Werktagen bei Ihnen. Stücke mit
            „Auf Bestellung“ besorgen und prüfen wir für Sie und versenden sie innerhalb von 14 Tagen – das voraussichtliche Versanddatum steht auf der
            Produktseite. Sie erhalten eine Sendungsnummer, und die Zustellung erfolgt gegen Unterschrift.
          </p>
        </section>

        <section>
          <h2 className={h2}>Rückgabe</h2>
          <p className={p}>
            Sie können jedes Stück innerhalb von 14 Tagen nach Lieferung zurückgeben, sofern es ungetragen und vollständig ist – mit Etiketten, Zubehör und
            Verpackung. Die Rücksendung ist kostenlos: Wir schicken Ihnen ein vorausbezahltes, versichertes Versandetikett. Nach Eingang und Prüfung erstatten
            wir den Betrag innerhalb von 7 Tagen auf das Konto, von dem die Zahlung kam.
          </p>
        </section>

        <section>
          <h2 className={h2}>Zahlung</h2>
          <p className={p}>
            Sie zahlen erst, nachdem wir Verfügbarkeit, Zustand und Endpreis persönlich mit Ihnen bestätigt haben – per Überweisung, Karte, Zahlungslink oder
            Krypto. Mehr dazu auf{" "}
            <Link href={localePath(locale, "/payment-shipping")} className="underline underline-offset-4">
              Zahlung &amp; Versand
            </Link>
            .
          </p>
          <PaymentMethods label="Wir akzeptieren" crypto className="mt-6" />
        </section>

        <section>
          <h2 className={h2}>Häufige Fragen</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {FAQ.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-base">{f.q}</summary>
                <p className="pb-5 text-base leading-relaxed text-foreground/80">{f.a}</p>
              </details>
            ))}
          </div>
          <JsonLd data={faqLd(FAQ)} />
        </section>

        <section>
          <h2 className={h2}>Fragen zu Ihrer Lieferung?</h2>
          <p className={p}>
            Schreiben Sie uns{channels.whatsapp ? " per WhatsApp" : ""}
            {channels.telegram ? ", Telegram" : ""}
            {channels.email ? (
              <>
                {" "}oder an{" "}
                <a href={`mailto:${channels.email}`} className="underline underline-offset-4">
                  {channels.email}
                </a>
              </>
            ) : null}
            . Wir antworten persönlich, meist innerhalb weniger Stunden.
          </p>
        </section>
      </div>
    </>
  );
}
