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
  trademarksTitle: string;
  trademarksBody: string;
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
    trademarksTitle: "Trademarks",
    trademarksBody:
      "Brand names, model names and logos belong to their owners. We use them only to describe the authentic items we offer.",
    policiesTitle: "Our policies",
    policies: { authenticity: "Authenticity guarantee", payment: "Payment, shipping & returns", privacy: "Privacy policy", contact: "Contact us" },
  },
  de: {
    nav: "Impressum",
    metaTitle: "Impressum — Montevane LLC",
    metaDescription: "Montévane wird von der Montevane LLC betrieben, 4000 NE 1st Avenue, Miami, FL 33137, USA.",
    title: "Impressum",
    companyTitle: "Unternehmen",
    companyBody: "Diese Website und die Boutique Montévane werden von der Montevane LLC betrieben.",
    contactLabel: "Kontakt",
    trademarksTitle: "Marken",
    trademarksBody:
      "Markennamen, Modellnamen und Logos gehören ihren jeweiligen Inhabern. Wir verwenden sie nur, um die echten Stücke zu beschreiben, die wir anbieten.",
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
    trademarksTitle: "Savdo belgilari",
    trademarksBody:
      "Brend nomlari, model nomlari va logotiplar ularning egalariga tegishli. Biz ulardan faqat taklif qilayotgan original buyumlarimizni tasvirlash uchun foydalanamiz.",
    policiesTitle: "Qoidalarimiz",
    policies: { authenticity: "Originallik kafolati", payment: "To'lov, yetkazib berish va qaytarish", privacy: "Maxfiylik siyosati", contact: "Biz bilan bog'lanish" },
  },
};
