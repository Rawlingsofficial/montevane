import type { Locale } from "@/lib/i18n/config";

// /legal — who runs the shop (company + US address). Keep it factual: only
// what the owner confirmed.
type Legal = {
  nav: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  companyTitle: string;
  companyBody: string;
  contactLabel: string;
  /** Line above the address, e.g. "Angaben gemäß § 5 DDG" (German Impressum). */
  lawNote?: string;
  disputeTitle?: string;
  disputeBody?: string;
  policiesTitle: string;
  policies: { authenticity: string; payment: string; privacy: string; contact: string };
};

export const LEGAL: Record<Locale, Legal> = {
  en: {
    nav: "Legal",
    metaTitle: "Legal Information — Montevane LLC",
    metaDescription: "Montévane is run by Montevane LLC, 4000 NE 1st Avenue, Miami, FL 33137, USA.",
    title: "Legal Information",
    companyTitle: "Company",
    companyBody: "This website and the Montévane boutique are run by Montevane LLC.",
    contactLabel: "Contact",
    policiesTitle: "Our policies",
    policies: { authenticity: "Authenticity guarantee", payment: "Payment, shipping & returns", privacy: "Privacy policy", contact: "Contact us" },
  },
  de: {
    nav: "Impressum",
    metaTitle: "Impressum — Montevane LLC",
    metaDescription: "Montévane wird von der Montevane LLC betrieben, 4000 NE 1st Avenue, Miami, FL 33137, USA.",
    title: "Impressum",
    companyTitle: "Unternehmen",
    companyBody: "Diese Website und die Boutique Montévane werden von der Montevane LLC betrieben, einer Gesellschaft mit beschränkter Haftung nach dem Recht des US-Bundesstaats Florida.",
    contactLabel: "Kontakt",
    lawNote: "Angaben gemäß § 5 DDG",
    disputeTitle: "Verbraucherstreitbeilegung",
    disputeBody: "Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Wenn etwas nicht passt, schreiben Sie uns einfach – wir finden gemeinsam eine Lösung.",
    policiesTitle: "Unsere Richtlinien",
    policies: { authenticity: "Echtheitsgarantie", payment: "Zahlung, Versand & Rückgabe", privacy: "Datenschutz", contact: "Kontakt" },
  },
  uz: {
    nav: "Huquqiy ma'lumot",
    metaTitle: "Huquqiy ma'lumot — Montevane LLC",
    metaDescription: "Montévane'ni Montevane LLC boshqaradi: 4000 NE 1st Avenue, Miami, FL 33137, AQSh.",
    title: "Huquqiy ma'lumot",
    companyTitle: "Kompaniya",
    companyBody: "Ushbu sayt va Montévane butigini Montevane LLC boshqaradi.",
    contactLabel: "Aloqa",
    policiesTitle: "Qoidalarimiz",
    policies: { authenticity: "Originallik kafolati", payment: "To'lov, yetkazib berish va qaytarish", privacy: "Maxfiylik siyosati", contact: "Biz bilan bog'lanish" },
  },
};
