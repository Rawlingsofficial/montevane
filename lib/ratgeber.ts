// German buying guides (/de/ratgeber). German-only; the English journal is
// separate. Paragraphs may contain [text](/path) links (localised to /de).

import type { ProductFilter } from "@/lib/data/catalog";

export type RBlock = string | { list: string[] } | { table: { head: string[]; rows: string[][] } };

export type Ratgeber = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  date: string;
  intro: string[];
  sections: { heading: string; blocks: RBlock[] }[];
  faq: { q: string; a: string }[];
  picks: ProductFilter & { title: string };
  shop: { label: string; path: string }[];
};

export const RATGEBER: Ratgeber[] = [
  {
    slug: "birkin-kaufen",
    title: "Hermès Birkin kaufen: Worauf Sie achten sollten",
    metaTitle: "Hermès Birkin kaufen – worauf achten? Ratgeber 2026",
    description:
      "Echtheit, Zustand, Größe, Leder, Preis und Zoll: Was Sie vor dem Kauf einer Hermès Birkin wissen sollten – verständlich erklärt, mit Checkliste.",
    date: "2026-12-14",
    intro: [
      "Eine Birkin ist für viele der Traum schlechthin – und eine große Investition. Weil Hermès die Tasche in der Boutique kaum anbietet, kaufen die meisten Kundinnen bei spezialisierten Händlern. Das ist sicher, wenn Sie wissen, worauf es ankommt.",
      "In diesem Ratgeber gehen wir Schritt für Schritt durch alles, was vor dem Kauf zählt: Echtheit, Zustand, Größe, Leder, Preis, Zoll und die Wahl des Händlers.",
    ],
    sections: [
      {
        heading: "1. Echtheit: die wichtigste Frage",
        blocks: [
          "Fälschungen sind heute teils sehr gut gemacht. Achten Sie deshalb nicht auf ein einzelnes Merkmal, sondern auf das Gesamtbild:",
          {
            list: [
              "Nähte: Hermès näht im Sattlerstich von Hand. Die Stiche sind gleichmäßig und leicht schräg.",
              "Prägung: „Hermès Paris Made in France“ ist sauber, scharf und gleichmäßig eingeprägt.",
              "Beschläge: schwer, präzise gefertigt, Schloss und Schlüssel passen genau.",
              "Datumsstempel: Er verrät das Herstellungsjahr – mehr dazu in unserem [Ratgeber zum Datumsstempel](/ratgeber/birkin-datumsstempel).",
              "Leder und Geruch: Echtes Hermès-Leder fühlt sich hochwertig an und riecht nach Leder, nicht nach Chemie.",
            ],
          },
          "Ein seriöser Händler prüft jede Tasche vor dem Verkauf und gibt Ihnen eine klare Echtheitsgarantie. Bei uns gilt: Besteht ein Stück eine unabhängige Prüfung nicht, erstatten wir den vollen Preis.",
        ],
      },
      {
        heading: "2. Neu oder gebraucht?",
        blocks: [
          "Neue, ungetragene Birkins haben oft noch die Schutzfolie auf den Beschlägen und kommen mit vollem Zubehör: Box, Staubbeutel, Clochette, Schloss, Schlüssel und Regenschutz. Sie sind teurer, aber Sie sind die erste Besitzerin.",
          "Gebrauchte Birkins sind günstiger, manchmal deutlich. Wichtig ist ein ehrlicher Zustandsbericht: Ecken, Henkel, Innenfutter und Beschläge zeigen am ehesten Gebrauchsspuren. Fragen Sie immer nach zusätzlichen Fotos dieser Stellen.",
        ],
      },
      {
        heading: "3. Die richtige Größe",
        blocks: [
          {
            table: {
              head: ["Größe", "Maße", "Für wen?"],
              rows: [
                ["Birkin 25", "ca. 25 × 20 × 13 cm", "Für Abend und Stadt – heute die gefragteste Größe"],
                ["Birkin 30", "ca. 30 × 24 × 15 cm", "Die klassische Tasche für jeden Tag"],
                ["Birkin 35", "ca. 35 × 28 × 18 cm", "Mit Platz für Tablet und Unterlagen"],
              ],
            },
          },
          "Tipp: Nehmen Sie eine Tasche, die Sie gern tragen, und vergleichen Sie die Maße. So sehen Sie schnell, welche Birkin zu Ihrem Alltag passt.",
        ],
      },
      {
        heading: "4. Leder und Farbe",
        blocks: [
          "Togo ist das beliebteste Birkin-Leder: genarbt, robust und unempfindlich gegen Kratzer. Epsom ist geprägt, leichter und sehr formstabil. Swift ist glatt und weich und nimmt Farbe besonders schön auf, ist aber etwas empfindlicher.",
          "Klassische Farben wie Noir (Schwarz), Gold (ein warmes Camel) und Etoupe (Taupe) passen zu allem und behalten ihren Wert gut. Saisonfarben sind ein schönes Statement, werden aber seltener nachgefragt.",
        ],
      },
      {
        heading: "5. Was kostet eine Birkin?",
        blocks: [
          "Die Preise hängen von Größe, Leder, Farbe und Zustand ab. Bei uns liegen neue Birkins in Togo oder Epsom ab etwa 18.500 €, die meisten zwischen 25.000 und 35.000 €. Gebrauchte Birkins gibt es ab etwa 9.500 €, Special Orders (HSS) ab etwa 15.800 €, Exoten ab etwa 23.000 €.",
          "Vorsicht bei Angeboten deutlich unter diesen Preisen: Eine neue Birkin für wenige Tausend Euro gibt es nicht. Ein ungewöhnlich günstiger Preis ist eines der deutlichsten Warnsignale für eine Fälschung.",
        ],
      },
      {
        heading: "6. Zoll und Steuern beim Kauf aus dem Ausland",
        blocks: [
          "Kaufen Sie eine Birkin außerhalb der EU, fallen bei der Einfuhr Zoll (für Lederhandtaschen etwa 3 %) und Einfuhrumsatzsteuer (in Deutschland 19 %) an. Viele Käufer werden davon an der Haustür überrascht.",
          "Bei uns ist das anders: Wir liefern verzollt (DDP). Zoll und Einfuhrumsatzsteuer sind im Endpreis auf der Produktseite bereits enthalten – wie auf einer Rechnung aufgeschlüsselt. Mehr dazu auf unserer Seite [Versand nach Deutschland, Österreich & Schweiz](/versand).",
        ],
      },
      {
        heading: "7. Den richtigen Händler wählen",
        blocks: [
          {
            list: [
              "Klare Angaben zu Zustand, Jahrgang, Datumsstempel und Zubehör.",
              "Eine schriftliche Echtheitsgarantie mit voller Erstattung.",
              "Ein Rückgaberecht – bei uns 14 Tage, Rücksendung kostenlos.",
              "Versicherter Versand mit Sendungsverfolgung und Unterschrift.",
              "Sichere Zahlung erst nach persönlicher Bestätigung von Stück und Endpreis.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Kann man eine Birkin direkt bei Hermès kaufen?", a: "Theoretisch ja, praktisch kaum. Hermès bietet die Birkin in der Boutique meist nur Kundinnen und Kunden mit langer Kaufhistorie an. Deshalb kaufen viele über spezialisierte Händler." },
      { q: "Ist eine Birkin eine gute Wertanlage?", a: "Klassische Modelle in gefragten Farben und gutem Zustand haben ihren Wert in den letzten Jahren meist gut gehalten. Eine Garantie für Wertsteigerung gibt es aber nicht – kaufen Sie die Tasche vor allem, weil sie Ihnen gefällt." },
      { q: "Woran erkenne ich eine gefälschte Birkin am schnellsten?", a: "Ein zu niedriger Preis ist das deutlichste Warnsignal. Danach prüfen Sie Nähte, Prägung, Beschläge und den Datumsstempel – oder Sie kaufen bei einem Händler, der jede Tasche prüft und eine Echtheitsgarantie gibt." },
    ],
    picks: { title: "Birkins auf Lager", category: "birkin-bags", inStock: true, limit: 4, listing: { filters: {}, sort: "price_desc" } },
    shop: [
      { label: "Alle Hermès Birkin Taschen", path: "/shop/birkin-bags" },
      { label: "Jetzt auf Lager", path: "/in-stock" },
    ],
  },

  {
    slug: "hermes-kelly-groessen",
    title: "Hermès Kelly Größen im Vergleich: Welche passt zu Ihnen?",
    metaTitle: "Hermès Kelly Größen: Mini, 25, 28, 32 im Vergleich",
    description:
      "Kelly Mini II, Pochette, 20, 25, 28 und 32: Maße, was hineinpasst und der Unterschied zwischen Sellier und Retourné – einfach erklärt.",
    date: "2026-12-14",
    intro: [
      "Die Kelly gibt es in mehr Größen als fast jede andere Hermès-Tasche – von der winzigen Kelly Mini II bis zur geräumigen Kelly 32. Dazu kommen zwei Bauweisen, Sellier und Retourné, die die Wirkung der Tasche stark verändern.",
      "Hier finden Sie alle wichtigen Größen auf einen Blick und ein paar einfache Tipps, welche zu Ihnen passt.",
    ],
    sections: [
      {
        heading: "Alle Kelly-Größen auf einen Blick",
        blocks: [
          {
            table: {
              head: ["Modell", "Maße (ca.)", "Was hineinpasst"],
              rows: [
                ["Kelly Mini II", "19 × 12 × 6 cm", "Handy, Karten, Lippenstift"],
                ["Kelly Pochette", "22 × 11 × 5 cm", "Clutch für den Abend"],
                ["Kelly 20", "20 × 15 × 7 cm", "Handy, kleines Portemonnaie"],
                ["Kelly 25", "25 × 19 × 9 cm", "Handy, Portemonnaie, Schlüssel"],
                ["Kelly 28", "28 × 22 × 10 cm", "Alles für den Tag"],
                ["Kelly 32", "32 × 23 × 11 cm", "Dazu Kosmetiktasche, kleines Tablet"],
              ],
            },
          },
          "Alle Größen ab der Kelly 20 haben einen Henkel und einen abnehmbaren Schulterriemen. Die Pochette trägt man am Henkel oder in der Hand.",
        ],
      },
      {
        heading: "Kelly 25 oder 28?",
        blocks: [
          "Das ist die häufigste Frage. Die Kelly 25 ist kompakt, elegant und heute die gefragteste Größe – ideal, wenn Sie wenig dabeihaben und die Tasche auch abends tragen möchten. Die Kelly 28 ist die klassische Größe: Sie passt deutlich mehr hinein und ist trotzdem nicht groß. Wer die Kelly als Alltagstasche nutzen möchte, ist mit der 28 meist glücklicher.",
        ],
      },
      {
        heading: "Sellier oder Retourné?",
        blocks: [
          "Bei der Sellier-Kelly liegen die Nähte außen, die Kanten sind scharf und die Form ist streng. Sie steht von allein und wirkt formell – perfekt zu Kostüm oder Mantel.",
          "Bei der Retourné-Kelly sind die Nähte nach innen gewendet. Die Tasche ist weicher, runder und etwas größer im Innenraum. Sie wirkt lässiger und eignet sich gut für jeden Tag.",
          "Eine Faustregel: Kleine Kellys (Mini, 20, 25) sehen als Sellier besonders schön aus, größere (28, 32) sind als Retourné bequemer im Alltag. Am Ende ist es Geschmackssache.",
        ],
      },
      {
        heading: "Kelly oder Birkin?",
        blocks: [
          "Die Kelly hat einen Henkel und einen Schulterriemen – Sie können sie freihändig tragen. Die Birkin hat zwei Henkel und eine offenere Form, in die man schneller hineingreift. Mehr dazu auf unserer Seite [Hermès Birkin Taschen](/shop/birkin-bags).",
        ],
      },
      {
        heading: "Preise",
        blocks: [
          "Bei uns beginnen Kelly-Modelle bei etwa 11.000 €. Eine Kelly 25 oder 28 in Kalbsleder liegt bei etwa 26.000 bis 30.000 €, die seltene Kelly Mini II bei etwa 25.000 bis 76.000 €. Auf jeder Produktseite sehen Sie den Endpreis für Ihr Land – mit Versand, Zoll und Einfuhrumsatzsteuer.",
        ],
      },
    ],
    faq: [
      { q: "Welche Kelly-Größe ist am beliebtesten?", a: "Heute ist es die Kelly 25: klein genug für den Abend, groß genug für das Nötigste. Die Kelly 28 ist die klassische Größe für jeden Tag." },
      { q: "Passt ein Handy in die Kelly Mini II?", a: "Ja, ein normales Smartphone passt hinein, dazu Karten und ein Lippenstift. Für mehr ist die Mini nicht gedacht." },
      { q: "Ist die Kelly Sellier steifer als die Retourné?", a: "Ja. Durch die außen liegenden Nähte und die scharfen Kanten ist die Sellier strukturierter. Die Retourné ist weicher und gibt etwas nach." },
    ],
    picks: { title: "Kellys im Shop", category: "kelly-bags", limit: 4, listing: { filters: {}, sort: "price_desc" } },
    shop: [
      { label: "Alle Hermès Kelly Taschen", path: "/shop/kelly-bags" },
      { label: "Jetzt auf Lager", path: "/in-stock" },
    ],
  },

  {
    slug: "birkin-datumsstempel",
    title: "Birkin echt oder Fälschung? Den Hermès-Datumsstempel lesen",
    metaTitle: "Hermès Datumsstempel lesen: Jahr-Tabelle 1971–2025",
    description:
      "Wo der Datumsstempel bei Birkin und Kelly sitzt, wie Sie ihn lesen und welcher Buchstabe für welches Jahr steht – mit kompletter Tabelle.",
    date: "2026-12-14",
    intro: [
      "Jede Hermès-Tasche trägt einen kleinen Prägestempel mit einem Buchstaben – den Datumsstempel. Er zeigt das Jahr, in dem die Tasche gefertigt wurde. Für Käuferinnen ist er eine wichtige Hilfe: Passt der Stempel zum angegebenen Jahrgang, zu Farbe und Leder, ist das ein gutes Zeichen.",
      "Wichtig vorab: Der Datumsstempel allein beweist keine Echtheit – Fälscher kopieren auch ihn. Er ist ein Baustein im Gesamtbild, zusammen mit Nähten, Prägung und Beschlägen.",
    ],
    sections: [
      {
        heading: "Wo sitzt der Datumsstempel?",
        blocks: [
          "Bei der Birkin und der Kelly finden Sie den Stempel meist innen, auf der Lasche unter dem Riemen (bei neueren Taschen) oder auf dem Lederstreifen hinter dem Riemen. Er ist klein und blindgeprägt, also ohne Farbe – oft braucht man etwas Licht, um ihn zu sehen.",
          "Neben dem Buchstaben steht oft das Kürzel der Kunsthandwerkerin oder des Kunsthandwerkers. Bei Special Orders (HSS) kommt ein kleines Hufeisen dazu.",
        ],
      },
      {
        heading: "So lesen Sie den Stempel",
        blocks: [
          "Hermès vergibt jedes Jahr einen Buchstaben. Bis 1996 stand er in einem Quadrat (davor in einem Kreis), von 1997 bis 2014 ohne Rahmen. Seit 2015 folgen die Buchstaben nicht mehr dem Alphabet, und der Stempel steht wieder ohne Rahmen. Deshalb müssen Sie bei einem „B“ immer schauen, ob es im Quadrat steht (1972) oder ohne Rahmen (1998 oder 2023 – dann entscheiden Platzierung und Stil der Tasche).",
        ],
      },
      {
        heading: "Die Tabelle: Buchstabe und Jahr",
        blocks: [
          {
            table: {
              head: ["Zeitraum", "Rahmen", "Buchstaben"],
              rows: [
                ["1971 – 1996", "im Quadrat", "A (1971), B (1972) … Z (1996), alphabetisch"],
                ["1997 – 2014", "ohne Rahmen", "A (1997), B (1998), C (1999), D (2000), E (2001), F (2002), G (2003), H (2004), I (2005), J (2006), K (2007), L (2008), M (2009), N (2010), O (2011), P (2012), Q (2013), R (2014)"],
                ["seit 2015", "ohne Rahmen", "T (2015), X (2016), A (2017), C (2018), D (2019), Y (2020), Z (2021), U (2022), B (2023), W (2024), K (2025)"],
              ],
            },
          },
        ],
      },
      {
        heading: "Was der Stempel nicht verrät",
        blocks: [
          "Ein korrekter Stempel macht eine Tasche nicht automatisch echt. Achten Sie zusätzlich darauf, ob das Jahr zu Farbe und Leder passt: Viele Hermès-Farben gab es nur in bestimmten Jahren. Eine Farbe, die erst 2023 eingeführt wurde, kann keinen Stempel von 2015 tragen.",
          "Am sichersten kaufen Sie bei einem Händler, der Datumsstempel und Jahrgang offen angibt und jede Tasche prüft. Bei uns stehen beide auf jeder Produktseite. Mehr zum sicheren Kauf lesen Sie im Ratgeber [Hermès Birkin kaufen](/ratgeber/birkin-kaufen).",
        ],
      },
    ],
    faq: [
      { q: "Welcher Buchstabe steht für 2025?", a: "Taschen aus dem Jahr 2025 tragen ein K ohne Rahmen. 2024 war es W, 2023 B." },
      { q: "Was bedeutet ein Buchstabe im Quadrat?", a: "Ein Buchstabe in einem Quadrat steht für die Jahre 1971 bis 1996, zum Beispiel A im Quadrat für 1971 und Z im Quadrat für 1996." },
      { q: "Beweist der Datumsstempel, dass die Tasche echt ist?", a: "Nein. Er ist ein wichtiger Hinweis, wird aber auch gefälscht. Entscheidend ist das Gesamtbild aus Stempel, Nähten, Prägung, Beschlägen und Leder." },
    ],
    picks: { title: "Neue Birkins im Shop", category: "birkin-bags", condition: "new", limit: 4 },
    shop: [
      { label: "Hermès Birkin Taschen", path: "/shop/birkin-bags" },
      { label: "Hermès Kelly Taschen", path: "/shop/kelly-bags" },
    ],
  },
];

export const getRatgeber = (slug: string) => RATGEBER.find((r) => r.slug === slug);
