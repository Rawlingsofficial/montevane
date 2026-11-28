import type { Locale } from "@/lib/i18n/config";

// /legal — who runs the shop (company + US address) and that we are an
// independent reseller. Keep it factual: only what the owner confirmed.
type Legal = {
  nav: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  companyTitle: string;
  companyBody: string;
  contactLabel: string;
  independentTitle: string;
  independentBody: string;
  trademarksTitle: string;
  trademarksBody: string;
  policiesTitle: string;
  policies: { authenticity: string; payment: string; privacy: string; contact: string };
  /** One line under the footer copyright. */
  footerNote: string;
};

export const LEGAL: Record<Locale, Legal> = {
  en: {
    nav: "Legal",
    metaTitle: "Legal Information — Montevane LLC | Montévane",
    metaDescription: "Montévane is run by Montevane LLC, 4000 NE 1st Avenue, Miami, FL 33137, USA. An independent reseller, not affiliated with Hermès, Rolex or any other brand we sell.",
    title: "Legal Information",
    companyTitle: "Company",
    companyBody: "This website and the Montévane boutique are run by Montevane LLC.",
    contactLabel: "Contact",
    independentTitle: "Independent reseller",
    independentBody:
      "Montevane LLC is an independent reseller. We are not affiliated with, authorised by or endorsed by Hermès, Rolex, Patek Philippe, Audemars Piguet, Cartier or any other brand we sell. Every piece is authentic and is checked by us before it is sold.",
    trademarksTitle: "Trademarks",
    trademarksBody:
      "Brand names, model names and logos belong to their owners. We use them only to describe the authentic items we offer.",
    policiesTitle: "Our policies",
    policies: { authenticity: "Authenticity guarantee", payment: "Payment, shipping & returns", privacy: "Privacy policy", contact: "Contact us" },
    footerNote: "Montevane LLC is an independent reseller, not affiliated with Hermès, Rolex or any other brand we sell.",
  },
  de: {
    nav: "Impressum",
    metaTitle: "Impressum — Montevane LLC | Montévane",
    metaDescription: "Montévane wird von der Montevane LLC betrieben, 4000 NE 1st Avenue, Miami, FL 33137, USA. Ein unabhängiger Händler, nicht verbunden mit Hermès, Rolex oder anderen Marken.",
    title: "Impressum",
    companyTitle: "Unternehmen",
    companyBody: "Diese Website und die Boutique Montévane werden von der Montevane LLC betrieben.",
    contactLabel: "Kontakt",
    independentTitle: "Unabhängiger Händler",
    independentBody:
      "Die Montevane LLC ist ein unabhängiger Händler. Wir sind nicht mit Hermès, Rolex, Patek Philippe, Audemars Piguet, Cartier oder einer anderen Marke verbunden, die wir verkaufen, und auch nicht von ihnen autorisiert. Jedes Stück ist echt und wird von uns geprüft, bevor wir es verkaufen.",
    trademarksTitle: "Marken",
    trademarksBody:
      "Markennamen, Modellnamen und Logos gehören ihren jeweiligen Inhabern. Wir verwenden sie nur, um die echten Stücke zu beschreiben, die wir anbieten.",
    policiesTitle: "Unsere Richtlinien",
    policies: { authenticity: "Echtheitsgarantie", payment: "Zahlung, Versand & Rückgabe", privacy: "Datenschutz", contact: "Kontakt" },
    footerNote: "Die Montevane LLC ist ein unabhängiger Händler und nicht mit Hermès, Rolex oder anderen Marken verbunden, die wir verkaufen.",
  },
  uz: {
    nav: "Huquqiy ma'lumot",
    metaTitle: "Huquqiy ma'lumot — Montevane LLC | Montévane",
    metaDescription: "Montévane'ni Montevane LLC boshqaradi: 4000 NE 1st Avenue, Miami, FL 33137, AQSh. Mustaqil sotuvchi, Hermès, Rolex yoki boshqa brendlar bilan bog'liq emas.",
    title: "Huquqiy ma'lumot",
    companyTitle: "Kompaniya",
    companyBody: "Ushbu sayt va Montévane butigini Montevane LLC boshqaradi.",
    contactLabel: "Aloqa",
    independentTitle: "Mustaqil sotuvchi",
    independentBody:
      "Montevane LLC mustaqil sotuvchi. Biz Hermès, Rolex, Patek Philippe, Audemars Piguet, Cartier yoki biz sotadigan boshqa hech bir brend bilan bog'liq emasmiz va ular tomonidan vakolat berilmagan. Har bir buyum original va sotilishidan oldin biz tomonimizdan tekshiriladi.",
    trademarksTitle: "Savdo belgilari",
    trademarksBody:
      "Brend nomlari, model nomlari va logotiplar ularning egalariga tegishli. Biz ulardan faqat taklif qilayotgan original buyumlarimizni tasvirlash uchun foydalanamiz.",
    policiesTitle: "Qoidalarimiz",
    policies: { authenticity: "Originallik kafolati", payment: "To'lov, yetkazib berish va qaytarish", privacy: "Maxfiylik siyosati", contact: "Biz bilan bog'lanish" },
    footerNote: "Montevane LLC mustaqil sotuvchi bo'lib, Hermès, Rolex yoki biz sotadigan boshqa brendlar bilan bog'liq emas.",
  },
};
