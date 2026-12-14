// Extra landing content for main category pages, per language: search title
// and snippet, a fuller intro, a size guide, links and page-specific FAQs
// (FAQ schema). German Birkin/Kelly live in de-landing.ts; silk and charms
// (low-competition searches, see Search Console Dec 2026) are here in English
// and German. Prices are real catalogue ranges (Dec 2026).

import type { Locale } from "@/lib/i18n/config";

import { DE_LANDING, type DeLanding } from "./de-landing";

export type Landing = DeLanding & { sizeHead?: [string, string, string] };

const HEAD: Record<Locale, [string, string, string]> = {
  en: ["Size", "Dimensions", "Best for"],
  de: ["Größe", "Maße", "Ideal für"],
  uz: ["O'lcham", "O'lchamlari", "Nima uchun"],
};

const EN: Record<string, Landing> = {
  "twilly-scarves": {
    metaTitle: "Hermès Twilly Scarves for Sale – Silk Twillies & Pairs, Authentic",
    metaDescription:
      "Authentic Hermès silk Twillies – singles and pairs, new in the Hermès box. Tie them on a Birkin or Kelly handle, in your hair or on the wrist. Free 14-day returns.",
    intro: `The Twilly is Hermès' slimmest silk scarf: a narrow band of silk twill, about 5 cm wide and 80–86 cm long, printed with the same designs as the famous carrés. It is the easiest way into Hermès silk – and one of the most useful accessories the house makes.

Most clients wrap a Twilly around the handle of a Birkin or Kelly. It protects the leather from hand wear and changes the look of the bag in seconds. It works just as well tied in the hair, as a bracelet, around a ponytail or knotted at the neck.

Twillys come as singles or as pairs. A pair lets you dress both handles of a Birkin the same way, or keep one on the bag and wear the other. Each design is made in several colourways and only for a season or two, so favourite prints become hard to find.

Every Twilly we sell is new, checked by our specialists and shipped insured in its Hermès box.`,
    sizesTitle: "Hermès silk sizes at a glance",
    sizes: [
      { size: "Twilly", cm: "approx. 81–86 × 5 cm", fits: "Bag handles, hair, wrist, neck" },
      { size: "Bandeau", cm: "approx. 100 × 5 cm", fits: "Longer wraps, belt, hat band" },
      { size: "Carré 45 (Gavroche)", cm: "45 × 45 cm", fits: "Neckerchief, pocket square, bag" },
      { size: "Carré 90", cm: "90 × 90 cm", fits: "The classic scarf – neck, shoulders, hair" },
    ],
    linksTitle: "More Hermès silk",
    links: [
      { label: "Hermès scarves & shawls", href: "/shop/scarves-shawls" },
      { label: "Hermès bag charms", href: "/shop/bag-charms" },
      { label: "Hermès Birkin bags", href: "/shop/birkin-bags" },
      { label: "How to tie a Twilly", href: "/journal/how-to-tie-a-twilly" },
      { label: "In stock now", href: "/in-stock" },
    ],
    faq: [
      { q: "How much does a Hermès Twilly cost?", a: "With us, single Twillys start at about $350 and pairs at about $625–695, depending on the design. Rare and limited prints cost more." },
      { q: "How do you put a Twilly on a Birkin?", a: "Fold the Twilly in half lengthwise, tuck one end under the base of the handle and wrap it around tightly, slightly overlapping each turn. Tie off at the other end with a small knot or bow. Our guide shows it step by step." },
      { q: "Single or pair?", a: "A Birkin has two handles, so many clients buy a pair to dress both the same way. A Kelly has one handle, so a single Twilly is enough." },
      { q: "Are your Twillys new and authentic?", a: "Yes. Every Twilly is new, unworn and comes in its Hermès box. Each one is checked by our specialists before it ships, and if a piece ever fails an independent check, we refund it in full." },
    ],
  },
  "scarves-shawls": {
    metaTitle: "Hermès Scarves & Shawls for Sale – Carré 90, 45 & Cashmere Shawls",
    metaDescription:
      "Authentic Hermès silk carrés 90 and 45, cashmere and silk shawls 140 – new and pre-owned, hand-rolled edges, in the Hermès box. Insured shipping, free 14-day returns.",
    intro: `Hermès made its first silk scarf in 1937, exactly a hundred years after the house was founded. The carré – French for "square" – has been its signature ever since: silk twill printed with up to forty colours, each edge rolled and stitched by hand.

The Carré 90 (90 × 90 cm) is the classic: big enough to wear around the neck, over the shoulders, as a headscarf or even as a top. The Carré 45 is the small format, perfect as a neckerchief or tied to a bag. In winter, the Châle 140 – a large shawl in a soft blend of cashmere and silk – keeps you warm while carrying the same artwork.

Every design tells a story, from horses and harnesses to jungles, maps and fairy tales, and is drawn by artists who often work on it for months. Most prints are made for one season, so a favourite design rarely comes back.

All our scarves are checked by our specialists and shipped insured, most of them new in their Hermès box.`,
    sizesTitle: "Hermès scarf sizes at a glance",
    sizes: [
      { size: "Carré 45", cm: "45 × 45 cm", fits: "Neckerchief, pocket square, bag" },
      { size: "Carré 70", cm: "70 × 70 cm", fits: "Easy knot at the neck" },
      { size: "Carré 90", cm: "90 × 90 cm", fits: "The classic: neck, shoulders, hair" },
      { size: "Châle 140", cm: "140 × 140 cm", fits: "Large cashmere & silk shawl for cooler days" },
    ],
    linksTitle: "More Hermès silk",
    links: [
      { label: "Hermès Twilly scarves", href: "/shop/twilly-scarves" },
      { label: "Hermès bag charms", href: "/shop/bag-charms" },
      { label: "Hermès scarf sizes explained", href: "/journal/hermes-scarf-sizes" },
      { label: "In stock now", href: "/in-stock" },
    ],
    faq: [
      { q: "How much does a Hermès scarf cost?", a: "With us, a Carré 45 starts at about $425, a Carré 90 at about $745 and rare or limited designs at $1,000 and more. Cashmere and silk shawls 140 start at about $2,165." },
      { q: "What is the difference between a Carré 90 and a shawl 140?", a: "The Carré 90 is pure silk twill, light and crisp. The Châle 140 is much larger and usually a blend of cashmere and silk – softer, warmer and worn like a scarf or wrap." },
      { q: "How can I tell an authentic Hermès scarf?", a: "Look for hand-rolled edges with the roll on the front, a crisp print with many colours, the designer's signature within the design and the Hermès copyright. We check every scarf before it ships." },
      { q: "Do you ship scarves worldwide?", a: "Yes – insured and tracked. To the EU and Switzerland the final price already includes import duties and VAT." },
    ],
  },
  "bag-charms": {
    metaTitle: "Hermès Bag Charms for Sale – Rodeo, Pegase & More, Authentic",
    metaDescription:
      "Authentic Hermès bag charms – Rodeo PM and MM, Pégase, Robeo, GeeGee Savannah and more, new and pre-owned. Checked by specialists, insured shipping, free 14-day returns.",
    intro: `Hermès bag charms turn a classic bag into your own. The best known is the Rodeo: a small horse in soft Milo lambskin, made in contrasting colours for body, mane, tail and saddle cloth. It hangs from the handle of a Birkin, Kelly or any bag you love.

Rodeos come in three sizes – PM (small), MM (medium) and GM (large) – and in many variations: the winged Pégase, the playful Robeo with heart or number, the GriGri with little lucky charms, and limited editions. Beyond the horse, Hermès makes charms like the GeeGee Savannah giraffe, the Kelly Doll and miniature bags.

Because each colour combination is made in small numbers, charms are collected much like the bags themselves.

Every charm we sell is checked by our specialists. New pieces come in their Hermès box; pre-owned pieces are described honestly, with extra photos on request.`,
    sizesTitle: "Rodeo sizes at a glance",
    sizes: [
      { size: "Rodeo PM", cm: "approx. 9 × 8 cm", fits: "Birkin 25 and 30, Kelly 25 and 28" },
      { size: "Rodeo MM", cm: "approx. 12 × 11 cm", fits: "Birkin 30 and 35, larger totes" },
      { size: "Rodeo GM", cm: "approx. 16 × 15 cm", fits: "Big bags, travel bags" },
    ],
    linksTitle: "More from Hermès",
    links: [
      { label: "Hermès Twilly scarves", href: "/shop/twilly-scarves" },
      { label: "Hermès scarves & shawls", href: "/shop/scarves-shawls" },
      { label: "Hermès Birkin bags", href: "/shop/birkin-bags" },
      { label: "In stock now", href: "/in-stock" },
    ],
    faq: [
      { q: "How much does a Hermès Rodeo cost?", a: "With us, pre-owned Rodeos start at about $750; new Rodeo PM charms are about $1,350 to $2,950 depending on the version and colours." },
      { q: "Which Rodeo size should I choose?", a: "The PM suits a Birkin 25 or 30 and a Kelly 25 or 28. The MM is better on a Birkin 35 or a larger tote." },
      { q: "Are customised charms original Hermès?", a: "The charm itself is Hermès, but crystal or other decoration added afterwards is not made by Hermès. We always say clearly when a piece has been customised." },
    ],
  },
};

const DE_EXTRA: Record<string, Landing> = {
  "twilly-scarves": {
    metaTitle: "Hermès Twilly kaufen – Seiden-Twillys & Paare, Original",
    metaDescription:
      "Original Hermès Twillys aus Seide, einzeln und als Paar, neu in der Hermès-Box. Für den Henkel von Birkin und Kelly, fürs Haar oder Handgelenk. Endpreis inkl. Zoll & MwSt.",
    intro: `Der Twilly ist das schmalste Seidentuch von Hermès: ein Band aus Seidentwill, etwa 5 cm breit und 80 bis 86 cm lang, bedruckt mit denselben Motiven wie die berühmten Carrés. Er ist der einfachste Einstieg in die Welt der Hermès-Seide – und eines der praktischsten Accessoires des Hauses.

Die meisten Kundinnen wickeln den Twilly um den Henkel ihrer Birkin oder Kelly. So schützt er das Leder vor Abrieb und verändert den Look der Tasche in Sekunden. Genauso schön ist er im Haar, als Armband, um einen Pferdeschwanz oder locker um den Hals geknotet.

Twillys gibt es einzeln oder als Paar. Mit einem Paar gestalten Sie beide Henkel einer Birkin gleich – oder Sie tragen einen an der Tasche und einen im Haar. Jedes Motiv erscheint nur für eine oder zwei Saisons, beliebte Drucke werden deshalb schnell selten.

Jeder Twilly bei uns ist neu, von unseren Spezialisten geprüft und kommt versichert in seiner Hermès-Box.`,
    sizesTitle: "Hermès-Seide: Größen im Überblick",
    sizes: [
      { size: "Twilly", cm: "ca. 81–86 × 5 cm", fits: "Taschenhenkel, Haar, Handgelenk, Hals" },
      { size: "Bandeau", cm: "ca. 100 × 5 cm", fits: "Längere Wicklungen, Gürtel, Hutband" },
      { size: "Carré 45", cm: "45 × 45 cm", fits: "Halstuch, Einstecktuch, Tasche" },
      { size: "Carré 90", cm: "90 × 90 cm", fits: "Das klassische Tuch – Hals, Schultern, Haar" },
    ],
    linksTitle: "Mehr Hermès-Seide",
    links: [
      { label: "Hermès Tücher & Schals", href: "/shop/scarves-shawls" },
      { label: "Hermès Taschenanhänger", href: "/shop/bag-charms" },
      { label: "Hermès Birkin Taschen", href: "/shop/birkin-bags" },
      { label: "Jetzt auf Lager", href: "/in-stock" },
      { label: "Versand nach Deutschland, Österreich & Schweiz", href: "/versand" },
    ],
    faq: [
      { q: "Was kostet ein Hermès Twilly?", a: "Bei uns beginnen einzelne Twillys bei etwa 320 €, Paare liegen bei etwa 570 bis 630 € – je nach Motiv. Seltene und limitierte Drucke kosten mehr. Auf der Produktseite sehen Sie den Endpreis inklusive Zoll und Einfuhrumsatzsteuer." },
      { q: "Wie binde ich einen Twilly an die Birkin?", a: "Falten Sie den Twilly der Länge nach, stecken Sie ein Ende unter den Ansatz des Henkels und wickeln Sie ihn straff herum, jede Windung leicht überlappend. Am anderen Ende mit einem kleinen Knoten oder einer Schleife abschließen." },
      { q: "Einzeln oder als Paar?", a: "Eine Birkin hat zwei Henkel – viele kaufen deshalb ein Paar, um beide gleich zu gestalten. Für die Kelly mit einem Henkel reicht ein einzelner Twilly." },
      { q: "Sind die Twillys neu und echt?", a: "Ja. Jeder Twilly ist neu, ungetragen und kommt in der Hermès-Box. Wir prüfen jedes Stück vor dem Versand; besteht es eine unabhängige Prüfung nicht, erstatten wir den vollen Preis." },
    ],
  },
  "scarves-shawls": {
    metaTitle: "Hermès Tuch & Schal kaufen – Carré 90, 45 & Kaschmir, Original",
    metaDescription:
      "Original Hermès Seidentücher Carré 90 und 45, Schals aus Kaschmir und Seide (140) – neu und gebraucht, handgerollte Kanten, in der Hermès-Box. Endpreis inkl. Zoll & MwSt.",
    intro: `Hermès fertigte sein erstes Seidentuch 1937 – genau hundert Jahre nach der Gründung des Hauses. Das Carré, französisch für „Quadrat“, ist seitdem das Markenzeichen: Seidentwill mit bis zu vierzig Farben bedruckt, jede Kante von Hand gerollt und genäht.

Das Carré 90 (90 × 90 cm) ist der Klassiker: groß genug für Hals, Schultern, als Kopftuch oder sogar als Top. Das Carré 45 ist das kleine Format, perfekt als Halstuch oder an der Tasche. Im Winter hält der Châle 140 – ein großer Schal aus weichem Kaschmir mit Seide – schön warm und trägt dieselben Kunstwerke.

Jedes Motiv erzählt eine Geschichte, von Pferden und Zaumzeug über Dschungel und Landkarten bis zu Märchen. Die Künstler arbeiten oft monatelang daran, und die meisten Drucke gibt es nur für eine Saison.

Alle Tücher bei uns sind von unseren Spezialisten geprüft und werden versichert verschickt, die meisten neu in der Hermès-Box.`,
    sizesTitle: "Hermès-Tücher: Größen im Überblick",
    sizes: [
      { size: "Carré 45", cm: "45 × 45 cm", fits: "Halstuch, Einstecktuch, Tasche" },
      { size: "Carré 70", cm: "70 × 70 cm", fits: "Leicht um den Hals geknotet" },
      { size: "Carré 90", cm: "90 × 90 cm", fits: "Der Klassiker: Hals, Schultern, Haar" },
      { size: "Châle 140", cm: "140 × 140 cm", fits: "Großer Schal aus Kaschmir & Seide für kühle Tage" },
    ],
    linksTitle: "Mehr Hermès-Seide",
    links: [
      { label: "Hermès Twillys", href: "/shop/twilly-scarves" },
      { label: "Hermès Taschenanhänger", href: "/shop/bag-charms" },
      { label: "Jetzt auf Lager", href: "/in-stock" },
      { label: "Versand nach Deutschland, Österreich & Schweiz", href: "/versand" },
    ],
    faq: [
      { q: "Was kostet ein Hermès Tuch?", a: "Bei uns beginnt ein Carré 45 bei etwa 385 €, ein Carré 90 bei etwa 675 €, seltene und limitierte Motive kosten ab etwa 900 €. Schals aus Kaschmir und Seide (140) beginnen bei etwa 1.960 €. Auf der Produktseite sehen Sie den Endpreis inklusive Zoll und Einfuhrumsatzsteuer." },
      { q: "Was ist der Unterschied zwischen Carré 90 und Châle 140?", a: "Das Carré 90 ist aus reinem Seidentwill, leicht und knackig. Der Châle 140 ist viel größer und meist aus Kaschmir mit Seide – weicher, wärmer und wie ein Schal getragen." },
      { q: "Woran erkenne ich ein echtes Hermès-Tuch?", a: "An den handgerollten Kanten (die Rolle liegt auf der Vorderseite), einem klaren Druck mit vielen Farben, der Signatur des Künstlers im Motiv und dem Hermès-Copyright. Wir prüfen jedes Tuch vor dem Versand." },
      { q: "Fallen Zoll oder Steuern an?", a: "Nicht bei der Lieferung. Nach Deutschland, Österreich, in die Schweiz und die übrigen EU-Länder liefern wir verzollt – Zoll und Einfuhrumsatzsteuer sind im Endpreis enthalten." },
    ],
  },
  "bag-charms": {
    metaTitle: "Hermès Taschenanhänger kaufen – Rodeo, Pégase & mehr, Original",
    metaDescription:
      "Original Hermès Taschenanhänger: Rodeo PM und MM, Pégase, Robeo, GeeGee Savannah und mehr – neu und gebraucht, von Spezialisten geprüft. Endpreis inkl. Zoll & MwSt.",
    intro: `Mit einem Hermès-Anhänger wird eine klassische Tasche zu Ihrer ganz persönlichen. Der bekannteste ist der Rodeo: ein kleines Pferd aus weichem Milo-Lammleder, mit Körper, Mähne, Schweif und Decke in kontrastierenden Farben. Er hängt am Henkel einer Birkin, Kelly oder jeder Lieblingstasche.

Den Rodeo gibt es in drei Größen – PM (klein), MM (mittel) und GM (groß) – und in vielen Varianten: den geflügelten Pégase, den verspielten Robeo mit Herz oder Zahl, den GriGri mit kleinen Glücksbringern und limitierte Editionen. Daneben fertigt Hermès Anhänger wie die Giraffe GeeGee Savannah, die Kelly Doll oder Taschen in Miniatur.

Weil jede Farbkombination nur in kleiner Stückzahl entsteht, werden Anhänger ähnlich gesammelt wie die Taschen selbst.

Jeder Anhänger bei uns ist von unseren Spezialisten geprüft. Neue Stücke kommen in der Hermès-Box, gebrauchte beschreiben wir ehrlich – zusätzliche Fotos gibt es auf Anfrage.`,
    sizesTitle: "Rodeo-Größen im Überblick",
    sizes: [
      { size: "Rodeo PM", cm: "ca. 9 × 8 cm", fits: "Birkin 25 und 30, Kelly 25 und 28" },
      { size: "Rodeo MM", cm: "ca. 12 × 11 cm", fits: "Birkin 30 und 35, größere Taschen" },
      { size: "Rodeo GM", cm: "ca. 16 × 15 cm", fits: "Große Taschen, Reisetaschen" },
    ],
    linksTitle: "Mehr von Hermès",
    links: [
      { label: "Hermès Twillys", href: "/shop/twilly-scarves" },
      { label: "Hermès Tücher & Schals", href: "/shop/scarves-shawls" },
      { label: "Hermès Birkin Taschen", href: "/shop/birkin-bags" },
      { label: "Jetzt auf Lager", href: "/in-stock" },
    ],
    faq: [
      { q: "Was kostet ein Hermès Rodeo?", a: "Bei uns beginnen gebrauchte Rodeos bei etwa 680 €, neue Rodeo PM liegen je nach Version und Farben bei etwa 1.220 bis 2.670 €. Auf der Produktseite sehen Sie den Endpreis inklusive Zoll und Einfuhrumsatzsteuer." },
      { q: "Welche Rodeo-Größe passt zu meiner Tasche?", a: "Der PM passt zur Birkin 25 oder 30 und zur Kelly 25 oder 28. Der MM wirkt besser an einer Birkin 35 oder einer größeren Tasche." },
      { q: "Sind verzierte Anhänger original Hermès?", a: "Der Anhänger selbst ist von Hermès, nachträglich angebrachte Kristalle oder Verzierungen stammen aber nicht von Hermès. Wir weisen immer deutlich darauf hin, wenn ein Stück verändert wurde." },
    ],
  },
};

const BY_LOCALE: Partial<Record<Locale, Record<string, Landing>>> = {
  en: EN,
  de: { ...DE_LANDING, ...DE_EXTRA },
};

/** Landing extras for a main category page in this language, if any. */
export function landing(locale: Locale, category: string): (Landing & { sizeHead: [string, string, string] }) | undefined {
  const l = BY_LOCALE[locale]?.[category];
  return l ? { ...l, sizeHead: l.sizeHead ?? HEAD[locale] } : undefined;
}
