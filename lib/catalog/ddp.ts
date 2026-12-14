import { SECURE_COURIER_FROM, shippingRates } from "@/lib/catalog/shipping";

// Delivered Duty Paid for Europe (German pages): customs duty and import VAT
// are paid by us at the border and shown up front, invoice-style. Estimates
// from standard EU / Swiss import rates; the final amount is confirmed before
// payment, as everywhere on the site.

/** EU customs duty by category (CN tariff, third-country rate). */
const DUTY: Record<string, number> = {
  "birkin-bags": 3, // 4202.21 handbags, leather
  "kelly-bags": 3,
  "bag-charms": 3, // 4202.31 / 4205 small leather goods
  "bag-organizers": 3,
  "twilly-scarves": 8, // 6214.10 silk scarves
  "scarves-shawls": 8, // 6214.10 / 6214.20
  watches: 4.5, // 9101 / 9102 wrist watches
  jewelry: 2.5, // 7113 precious-metal jewellery
};

export const DDP_COUNTRIES = ["DE", "AT", "CH", "FR", "IT", "ES", "NL", "BE", "LU", "IE"] as const;
export type DdpCountry = (typeof DDP_COUNTRIES)[number];

/** Import VAT (%) per destination. Switzerland is outside the EU: own VAT, duty on weight is negligible. */
const VAT: Record<DdpCountry, number> = { DE: 19, AT: 20, CH: 8.1, FR: 20, IT: 22, ES: 21, NL: 21, BE: 21, LU: 17, IE: 23 };

export type DdpLines = { price: number; shipping: number; duty: number; dutyRate: number; vat: number; vatRate: number; total: number };

export function dutyRate(category: string): number {
  return DUTY[category] ?? 3;
}

/** Shipping in EUR at this piece's own EUR/USD ratio (complimentary over $5,000, secure courier over $100,000). */
export function ddpShippingEur(priceUsd: number, priceEur: number): number {
  if (priceUsd >= SECURE_COURIER_FROM) return 0;
  return Math.round(shippingRates(priceUsd).europe * (priceEur / priceUsd));
}

export function ddpLines(price: number, shipping: number, category: string, country: DdpCountry): DdpLines {
  const dutyPct = country === "CH" ? 0 : dutyRate(category);
  const vatPct = VAT[country];
  const duty = Math.round(((price + shipping) * dutyPct) / 100);
  const vat = Math.round(((price + shipping + duty) * vatPct) / 100);
  return { price, shipping, duty, dutyRate: dutyPct, vat, vatRate: vatPct, total: price + shipping + duty + vat };
}
