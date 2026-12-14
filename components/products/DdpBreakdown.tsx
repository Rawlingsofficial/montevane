"use client";

import { useEffect, useState } from "react";

import { DDP_COUNTRIES, ddpLines, type DdpCountry } from "@/lib/catalog/ddp";

export type DdpLabels = {
  title: string; // "Endpreis nach {country}"
  country: string;
  countries: Record<DdpCountry, string>;
  price: string;
  shipping: string;
  free: string;
  duty: string; // "Zoll ({rate} %)"
  vat: string; // "Einfuhrumsatzsteuer ({rate} %)"
  vatCh: string; // "Schweizer MwSt. ({rate} %)"
  total: string;
  note: string;
};

const STORAGE_KEY = "mv-ddp-country";
const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? "");

/** Invoice-style landed cost for Europe: price, shipping, duty and import VAT, all paid up front (DDP). */
export function DdpBreakdown({ price, shipping, category, labels }: { price: number; shipping: number; category: string; labels: DdpLabels }) {
  const [country, setCountry] = useState<DdpCountry>("DE");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as DdpCountry | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restore the visitor's saved country after hydration
    if (saved && DDP_COUNTRIES.includes(saved)) setCountry(saved);
  }, []);

  const pick = (value: DdpCountry) => {
    setCountry(value);
    window.localStorage.setItem(STORAGE_KEY, value);
  };

  const l = ddpLines(price, shipping, category, country);
  const eur = (n: number) => new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  const pct = (n: number) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 }).format(n);
  const row = "flex items-baseline justify-between gap-4 py-1.5";

  return (
    <div className="mt-5 max-w-lg border border-border bg-[var(--ivory)] p-4 text-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs tracking-[0.1em] uppercase">{fill(labels.title, { country: labels.countries[country] })}</p>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="sr-only">{labels.country}</span>
          <select
            value={country}
            onChange={(e) => pick(e.target.value as DdpCountry)}
            aria-label={labels.country}
            className="border border-border bg-white px-2 py-1 text-xs text-foreground"
          >
            {DDP_COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {labels.countries[c]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <dl className="mt-3 divide-y divide-border/70">
        <div className={row}>
          <dt>{labels.price}</dt>
          <dd className="tabular-nums">{eur(l.price)}</dd>
        </div>
        <div className={row}>
          <dt>{labels.shipping}</dt>
          <dd className="tabular-nums">{l.shipping === 0 ? labels.free : eur(l.shipping)}</dd>
        </div>
        {l.dutyRate > 0 && (
          <div className={row}>
            <dt>{fill(labels.duty, { rate: pct(l.dutyRate) })}</dt>
            <dd className="tabular-nums">{eur(l.duty)}</dd>
          </div>
        )}
        <div className={row}>
          <dt>{fill(country === "CH" ? labels.vatCh : labels.vat, { rate: pct(l.vatRate) })}</dt>
          <dd className="tabular-nums">{eur(l.vat)}</dd>
        </div>
        <div className={`${row} pt-3 font-medium`}>
          <dt>{labels.total}</dt>
          <dd className="tabular-nums text-base">{eur(l.total)}</dd>
        </div>
      </dl>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{labels.note}</p>
    </div>
  );
}
