import type { DdpLabels } from "@/components/products/DdpBreakdown";

// German pages only: the Europe landed-cost box (DDP) on product pages.
export const DDP_DE: DdpLabels = {
  title: "Endpreis nach {country}",
  country: "Lieferland",
  countries: {
    DE: "Deutschland",
    AT: "Österreich",
    CH: "Schweiz",
    FR: "Frankreich",
    IT: "Italien",
    ES: "Spanien",
    NL: "Niederlande",
    BE: "Belgien",
    LU: "Luxemburg",
    IE: "Irland",
  },
  price: "Preis",
  shipping: "Versand (versichert, Express)",
  free: "kostenlos",
  duty: "Zoll ({rate} %)",
  vat: "Einfuhrumsatzsteuer ({rate} %)",
  vatCh: "Schweizer MwSt. ({rate} %)",
  total: "Gesamt – alles inklusive",
  note: "Zoll und Einfuhrumsatzsteuer zahlen wir vorab (DDP). Bei der Lieferung fallen keine weiteren Kosten an. Den genauen Endbetrag bestätigen wir vor der Zahlung.",
};
