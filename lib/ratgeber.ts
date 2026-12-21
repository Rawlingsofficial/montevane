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
  {
    slug: "hermes-twilly-binden",
    title: "Hermès Twilly binden: 6 schöne Ideen für Tasche, Hals und Haar",
    metaTitle: "Hermès Twilly binden – 6 Ideen für Tasche, Hals & Haar",
    description:
      "So binden Sie ein Hermès Twilly um den Henkel, als Halstuch, im Haar oder am Handgelenk. Einfache Anleitungen, Schritt für Schritt.",
    date: "2026-12-21",
    intro: [
      "Ein Twilly ist das kleinste Seidentuch von Hermès: ein schmales Band aus reiner Seide, etwa 86 Zentimeter lang und 5 Zentimeter breit. Es ist schnell gebunden, passt fast überall hin und verändert einen Look mit wenig Aufwand.",
      "Hier zeigen wir sechs Arten, ein Twilly zu tragen – von der Klassik am Taschenhenkel bis zum Haarband. Sie brauchen dafür nur ein paar Minuten und etwas Geduld beim ersten Mal.",
    ],
    sections: [
      {
        heading: "1. Um den Henkel gewickelt – der Klassiker",
        blocks: [
          "So kennt man das Twilly am besten: eng um den Henkel einer Birkin oder Kelly gewickelt. Das sieht schön aus und schützt das Leder vor Handcreme und Abrieb.",
          {
            list: [
              "Ein Ende des Twillys am Henkelansatz einmal verknoten oder unter die erste Windung stecken.",
              "Das Tuch in leicht überlappenden Spiralen um den Henkel wickeln, ohne zu fest zu ziehen.",
              "Am anderen Ende mit einem kleinen Knoten oder einer Schleife abschließen.",
            ],
          },
          "Bei Taschen mit zwei Henkeln, wie der Birkin, nimmt man meist ein [Twilly-Paar](/shop/twilly-scarves) – so sehen beide Seiten gleich aus.",
        ],
      },
      {
        heading: "2. Als Schleife am Henkel",
        blocks: [
          "Wer das Leder lieber sichtbar lässt, bindet das Twilly einfach als Schleife an den Henkel. Die Enden dürfen ruhig etwas länger hängen. Das wirkt leichter und verspielter als die Wicklung und dauert nur Sekunden.",
        ],
      },
      {
        heading: "3. Als kleines Halstuch",
        blocks: [
          "Ein Twilly ist lang genug für einen lockeren Knoten am Hals. Legen Sie es einmal um, binden Sie einen einfachen Knoten seitlich und lassen Sie die Enden fallen. Das passt gut zu einer weißen Bluse oder einem schlichten Pullover.",
        ],
      },
      {
        heading: "4. Im Haar",
        blocks: [
          "Als Haarband binden Sie das Twilly unter den Haaren durch und machen oben eine Schleife oder einen Knoten. Sehr schön ist es auch um einen Pferdeschwanz gewickelt oder in einen Zopf eingeflochten – so ist das Muster immer wieder zu sehen.",
        ],
      },
      {
        heading: "5. Am Handgelenk",
        blocks: [
          "Zwei-, dreimal um das Handgelenk gewickelt und mit einem kleinen Knoten geschlossen, wird das Twilly zum Armband. Das ist eine schöne Idee für den Sommer oder zu einer schlichten Uhr.",
        ],
      },
      {
        heading: "6. Als Gürtel oder am Hut",
        blocks: [
          "Zwei Twillys aneinander geknotet ergeben einen leichten Gürtel für Jeans oder ein Sommerkleid. Und um einen Strohhut gebunden, wird aus dem Twilly ein Hutband.",
        ],
      },
      {
        heading: "Pflege: So bleibt die Seide schön",
        blocks: [
          {
            list: [
              "Nicht in der Maschine waschen. Flecken am besten von einer guten Reinigung entfernen lassen.",
              "Nach dem Tragen locker aufrollen statt knicken – so entstehen keine Falten.",
              "Nicht zu lange in der prallen Sonne lassen, damit die Farben frisch bleiben.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Wie groß ist ein Hermès Twilly?", a: "Ein Twilly ist etwa 86 Zentimeter lang und 5 Zentimeter breit und besteht aus reiner Seide." },
      { q: "Braucht man für eine Birkin ein oder zwei Twillys?", a: "Für eine Birkin nimmt man meist zwei, eins pro Henkel. Bei der Kelly mit nur einem Henkel reicht ein Twilly." },
      { q: "Schadet ein Twilly dem Henkel?", a: "Nein, im Gegenteil: Es schützt das Leder vor Handcreme und Abrieb. Wickeln Sie es nur nicht zu fest, damit der Henkel seine Form behält." },
    ],
    picks: { title: "Twillys auf Lager", category: "twilly-scarves", inStock: true, limit: 4 },
    shop: [
      { label: "Alle Hermès Twillys", path: "/shop/twilly-scarves" },
      { label: "Jetzt auf Lager", path: "/in-stock" },
    ],
  },

  {
    slug: "hermes-carre-tragen",
    title: "Hermès Carré tragen: So binden Sie das Seidentuch",
    metaTitle: "Hermès Carré 90 tragen & binden – einfache Ideen",
    description:
      "Carré 45, 90 oder Kaschmirschal 140: welche Größe wofür, und fünf einfache Arten, ein Hermès Seidentuch zu binden.",
    date: "2026-12-21",
    intro: [
      "Das Carré ist das berühmteste Tuch von Hermès. Das erste kam 1937 heraus, und bis heute entstehen jedes Jahr neue Motive. Jedes Carré ist aus Seidentwill, die Kanten werden von Hand gerollt und genäht.",
      "Viele Carrés landen nach dem Kauf in der Schublade, weil man nicht genau weiß, wie man sie trägt. Dabei geht es ganz einfach. Hier finden Sie die wichtigsten Größen und fünf Ideen für jeden Tag.",
    ],
    sections: [
      {
        heading: "Welche Größe wofür?",
        blocks: [
          {
            table: {
              head: ["Größe", "Maße", "Gut für"],
              rows: [
                ["Carré 45", "45 × 45 cm", "Hals, Handgelenk, Tasche, Haar"],
                ["Carré 70", "70 × 70 cm", "Hals, als kleines Dreieckstuch"],
                ["Carré 90", "90 × 90 cm", "Der Klassiker: Hals, Schultern, Gürtel, Top"],
                ["Schal 140", "140 × 140 cm", "Aus Kaschmir und Seide, warm, als Umschlagtuch"],
              ],
            },
          },
          "Wer nur ein Tuch haben möchte, ist mit dem [Carré 90](/shop/scarves-shawls) am besten bedient – es lässt sich auf die meisten Arten binden.",
        ],
      },
      {
        heading: "1. Klassisch als Dreieck",
        blocks: [
          "Das Tuch diagonal zu einem Dreieck falten, über die Schultern legen und die Enden vorne locker verknoten oder einfach hängen lassen. Das ist die einfachste Art und wirkt immer elegant.",
        ],
      },
      {
        heading: "2. Als schmaler Schal",
        blocks: [
          "Das Carré zum Dreieck falten und dann von der Spitze her zu einem breiten Band falten. Einmal um den Hals legen und seitlich verknoten. So bleibt das Motiv gut sichtbar, und das Tuch rutscht nicht.",
        ],
      },
      {
        heading: "3. Als Gürtel",
        blocks: [
          "Zu einem schmalen Band gefaltet, wird das Carré 90 zum Gürtel. Durch die Schlaufen der Jeans ziehen und seitlich verknoten – ein schöner Farbtupfer zu einem schlichten Outfit.",
        ],
      },
      {
        heading: "4. An der Tasche",
        blocks: [
          "Ein Carré 45 sieht auch an der Tasche schön aus. Einfach zum Band falten und als Schleife an den Henkel binden. Für den Henkel selbst eignet sich ein [Twilly](/ratgeber/hermes-twilly-binden) besser.",
        ],
      },
      {
        heading: "5. Als Turban oder Haarband",
        blocks: [
          "Zum Band gefaltet und im Nacken verknotet, wird das Carré zum Haarband. Für den Sommer kann man es auch als Turban binden – ideal am Strand oder an windigen Tagen.",
        ],
      },
      {
        heading: "Für den Winter: der Kaschmirschal 140",
        blocks: [
          "Der große Schal 140 aus Kaschmir und Seide ist weich, leicht und trotzdem warm. Man trägt ihn als Dreieck über dem Mantel oder einfach locker um die Schultern. Er ist eines der schönsten Geschenke, die Hermès macht.",
        ],
      },
    ],
    faq: [
      { q: "Wie erkenne ich ein echtes Hermès Carré?", a: "Achten Sie auf die von Hand gerollten Kanten, die nach außen zeigen, auf ein klares, sauberes Druckbild und auf den Hermès-Schriftzug im Motiv. Am sichersten kaufen Sie bei einem Händler, der jedes Tuch prüft." },
      { q: "Kann man ein Hermès Carré waschen?", a: "Besser nicht selbst. Lassen Sie das Tuch bei Bedarf von einer guten Reinigung säubern, die Erfahrung mit Seide hat." },
      { q: "Was ist der Unterschied zwischen Carré und Schal 140?", a: "Das Carré ist aus reiner Seide, der Schal 140 meist aus Kaschmir und Seide. Er ist größer, wärmer und wird eher wie ein Umschlagtuch getragen." },
    ],
    picks: { title: "Tücher und Schals auf Lager", category: "scarves-shawls", inStock: true, limit: 4 },
    shop: [
      { label: "Alle Hermès Tücher und Schals", path: "/shop/scarves-shawls" },
      { label: "Jetzt auf Lager", path: "/in-stock" },
    ],
  },

  {
    slug: "hermes-rodeo-charm",
    title: "Hermès Rodeo Charm: Größen, Farben und wie man ihn trägt",
    metaTitle: "Hermès Rodeo Charm – Größen PM, MM, GM & Tipps",
    description:
      "Der Rodeo ist der bekannteste Taschenanhänger von Hermès. Welche Größe zu welcher Tasche passt, woran man das Original erkennt und wie man ihn befestigt.",
    date: "2026-12-21",
    intro: [
      "Das kleine Lederpferd ist längst ein eigenes Sammlerstück. Der Rodeo wird aus weichem Milo-Lammleder gefertigt, und jedes Modell kombiniert mehrere Farben – an Körper, Mähne und kleinem Sattel.",
      "Weil Hermès den Rodeo in den Boutiquen nur in kleinen Stückzahlen anbietet, ist er oft schwer zu bekommen. Hier erfahren Sie, welche Größe zu Ihrer Tasche passt und worauf Sie achten sollten.",
    ],
    sections: [
      {
        heading: "Die drei Größen",
        blocks: [
          {
            list: [
              "PM (petit modèle): die kleinste Größe. Passt gut zu Birkin 25, Kelly 25 und kleineren Taschen.",
              "MM (moyen modèle): die mittlere Größe, schön an einer Birkin 30 oder Kelly 28.",
              "GM (grand modèle): die große Version, eher für große Taschen oder als Dekostück.",
            ],
          },
          "Im Zweifel ist der PM die vielseitigste Wahl. Er wirkt an fast jeder Tasche stimmig und lenkt nicht zu sehr ab.",
        ],
      },
      {
        heading: "Besondere Modelle",
        blocks: [
          "Neben dem klassischen Rodeo gibt es Sondermodelle, zum Beispiel den Pégase mit Flügeln aus Leder. Jede Saison bringt außerdem neue Farbkombinationen. Gerade die seltenen Farben sind bei Sammlerinnen sehr gefragt.",
        ],
      },
      {
        heading: "So befestigen Sie den Rodeo",
        blocks: [
          "Der Rodeo hat eine Lederschlaufe. Legen Sie die Schlaufe um den Henkel, ziehen Sie das Pferd hindurch und rücken Sie es zurecht. An der Birkin sitzt er meist am Henkel auf der Seite, die man beim Tragen sieht.",
          "Ein kleiner Tipp: Kombinieren Sie den Rodeo mit einem [Twilly](/ratgeber/hermes-twilly-binden) in einer passenden Farbe – so wirkt die Tasche ganz persönlich.",
        ],
      },
      {
        heading: "Woran Sie ein Original erkennen",
        blocks: [
          {
            list: [
              "Sauber genähte Kanten und weiches, gleichmäßiges Lammleder.",
              "Eine klare Hermès-Prägung an der vorgesehenen Stelle.",
              "Die Original-Box und das passende Etikett.",
            ],
          },
          "Wie bei jeder Hermès-Ware gilt: Ein ungewöhnlich niedriger Preis ist das deutlichste Warnzeichen. Wir prüfen jeden Anhänger vor dem Versand von Hand.",
        ],
      },
    ],
    faq: [
      { q: "Welche Rodeo-Größe passt zur Birkin 25?", a: "Am besten der PM. Er ist klein genug, um die Tasche nicht zu überladen." },
      { q: "Aus welchem Leder ist der Rodeo?", a: "Der Rodeo ist aus Milo-Lammleder. Es ist weich und fein, sollte aber vor Wasser und Kratzern geschützt werden." },
      { q: "Ist ein Rodeo ein gutes Geschenk?", a: "Ja, sehr. Er ist eines der beliebtesten Hermès-Geschenke, gerade für Menschen, die schon eine Hermès-Tasche besitzen." },
    ],
    picks: { title: "Rodeo Charms auf Lager", category: "bag-charms", inStock: true, limit: 4 },
    shop: [
      { label: "Alle Hermès Bag Charms", path: "/shop/bag-charms" },
      { label: "Jetzt auf Lager", path: "/in-stock" },
    ],
  },

  {
    slug: "rolex-datejust-oder-oyster-perpetual",
    title: "Rolex Datejust oder Oyster Perpetual: Welche passt zu Ihnen?",
    metaTitle: "Rolex Datejust oder Oyster Perpetual? Der Vergleich",
    description:
      "Datum oder nicht, glatte oder geriffelte Lünette, 36 oder 41 mm: Die Unterschiede zwischen Datejust und Oyster Perpetual einfach erklärt.",
    date: "2026-12-21",
    intro: [
      "Datejust und Oyster Perpetual sind die zwei Rolex-Modelle, mit denen viele ihre erste Rolex kaufen. Beide sind robust, zeitlos und für jeden Tag gemacht. Und doch sind sie ziemlich verschieden.",
      "In diesem Vergleich sehen Sie auf einen Blick, was die beiden unterscheidet – und welche Uhr besser zu Ihnen passt.",
    ],
    sections: [
      {
        heading: "Der Vergleich auf einen Blick",
        blocks: [
          {
            table: {
              head: ["", "Oyster Perpetual", "Datejust"],
              rows: [
                ["Datum", "Nein", "Ja, bei 3 Uhr mit Lupe"],
                ["Lünette", "Glatt", "Glatt oder geriffelt"],
                ["Größen", "28, 31, 34, 36, 41 mm", "28, 31, 36, 41 mm"],
                ["Armband", "Oyster", "Oyster oder Jubilé"],
                ["Wirkung", "Schlicht, sportlich, farbig", "Klassisch, elegant"],
                ["Wasserdicht", "100 m", "100 m"],
              ],
            },
          },
        ],
      },
      {
        heading: "Oyster Perpetual: die reine Rolex",
        blocks: [
          "Die Oyster Perpetual ist die schlichteste Rolex. Kein Datum, keine Lupe, eine glatte Lünette – nur Zeit. Gerade das macht sie so beliebt. Dazu kommen kräftige Zifferblattfarben wie Grün, Türkis oder Pistazie, die der Uhr viel Charakter geben.",
          "Sie ist ideal, wenn Sie eine klare, sportliche Uhr suchen, die zu Jeans genauso passt wie zum Anzug.",
        ],
      },
      {
        heading: "Datejust: der Klassiker mit Datum",
        blocks: [
          "Die Datejust gibt es seit 1945. Typisch sind das Datum bei 3 Uhr unter der Zykloplupe und die vielen Kombinationen: glatte oder geriffelte Lünette aus Weißgold, Oyster- oder Jubilé-Band, Zifferblätter mit Indizes, römischen Ziffern oder Diamanten.",
          "Sie ist die richtige Wahl, wenn Sie das Datum im Alltag nutzen und eine etwas elegantere Uhr möchten.",
        ],
      },
      {
        heading: "36 oder 41 Millimeter?",
        blocks: [
          "Bei beiden Modellen sind 36 und 41 Millimeter die gefragtesten Größen. Die 36 mm ist die klassische Größe und passt an fast jedes Handgelenk. Die 41 mm wirkt moderner und präsenter, vor allem an einem kräftigeren Handgelenk.",
          "Ein einfacher Test: Ragen die Bandansätze über Ihr Handgelenk hinaus, ist die Uhr zu groß.",
        ],
      },
      {
        heading: "Unser Fazit",
        blocks: [
          "Wenn Sie es schlicht und farbig mögen, nehmen Sie die Oyster Perpetual. Wenn Sie ein Datum möchten und eine Uhr, die zu jedem Anlass passt, die Datejust. Beide behalten ihren Wert gut und begleiten Sie viele Jahre.",
          "Alle unsere Rolex-Uhren werden vor dem Versand von Uhrenspezialisten geprüft – [hier finden Sie alle Modelle](/shop/watches/rolex).",
        ],
      },
    ],
    faq: [
      { q: "Ist die Oyster Perpetual günstiger als die Datejust?", a: "Ja, in der Regel ist die Oyster Perpetual das günstigere Modell. Bei der Datejust steigt der Preis mit Weißgold-Lünette, Jubilé-Band oder Diamant-Zifferblatt." },
      { q: "Kann man die Datejust und die Oyster Perpetual jeden Tag tragen?", a: "Ja. Beide sind bis 100 Meter wasserdicht und robust genug für den Alltag." },
      { q: "Welche Größe ist für Damen beliebt?", a: "Viele Damen wählen 31 oder 36 mm. Die 36 mm wird heute von Damen und Herren gleichermaßen getragen." },
    ],
    picks: { title: "Rolex auf Lager", brand: "rolex", nameMatches: ["Datejust", "Oyster Perpetual"], inStock: true, limit: 4 },
    shop: [
      { label: "Alle Rolex-Uhren", path: "/shop/watches/rolex" },
      { label: "Jetzt auf Lager", path: "/in-stock" },
    ],
  },

  {
    slug: "valentinstag-geschenke",
    title: "Valentinstag-Geschenke von Hermès und Rolex: Ideen, die bleiben",
    metaTitle: "Valentinstag Geschenk Luxus: Hermès & Rolex Ideen",
    description:
      "Twilly, Rodeo, Carré, Kelly Pochette oder eine Rolex: Geschenkideen zum Valentinstag, die lange Freude machen – mit Tipps, was zu wem passt.",
    date: "2026-12-21",
    intro: [
      "Blumen verblühen, ein schönes Stück von Hermès oder eine Uhr begleitet einen über Jahre. Zum Valentinstag lohnt es sich deshalb, über ein Geschenk nachzudenken, das bleibt.",
      "Hier finden Sie unsere Ideen – vom kleinen Seidentuch bis zur Tasche oder Uhr – und ein paar einfache Tipps, wie Sie das Richtige finden.",
    ],
    sections: [
      {
        heading: "Kleine Geschenke mit großer Wirkung",
        blocks: [
          {
            list: [
              "Ein [Twilly](/shop/twilly-scarves): das schmale Seidentuch für Tasche, Hals oder Haar. Ein schönes erstes Hermès-Geschenk.",
              "Ein [Rodeo Charm](/shop/bag-charms): das kleine Lederpferd für die Tasche. Gerade für jemanden, der schon eine Hermès-Tasche hat.",
              "Ein [Carré 90](/shop/scarves-shawls): das klassische Seidentuch, das man ein Leben lang trägt.",
            ],
          },
          "Wenn Sie unsicher sind, wie man ein Twilly trägt, hilft unser [Ratgeber zum Twilly binden](/ratgeber/hermes-twilly-binden) – den können Sie gleich mitschicken.",
        ],
      },
      {
        heading: "Für einen ganz besonderen Valentinstag",
        blocks: [
          "Eine Kelly Pochette oder eine Birkin ist ein Geschenk für einen besonderen Moment. Achten Sie auf Größe und Farbe: Neutrale Töne wie Schwarz, Gold oder Etoupe passen zu fast allem. Welche Größe sinnvoll ist, erklären wir in den Ratgebern zur [Birkin](/ratgeber/birkin-kaufen) und zur [Kelly](/ratgeber/hermes-kelly-groessen).",
          "Eine Rolex ist ebenfalls ein Geschenk fürs Leben. Für Damen sind die Datejust 31 und die Oyster Perpetual in 34 oder 36 mm sehr beliebt – mehr dazu in unserem Vergleich [Datejust oder Oyster Perpetual](/ratgeber/rolex-datejust-oder-oyster-perpetual).",
        ],
      },
      {
        heading: "So finden Sie das richtige Geschenk",
        blocks: [
          {
            list: [
              "Achten Sie auf das, was sie oder er schon trägt: Gold- oder Silbertöne, kräftige oder ruhige Farben.",
              "Lieber ein kleineres Stück in der Lieblingsfarbe als ein großes, das nicht passt.",
              "Bestellen Sie rechtzeitig: Wir verschicken versichert nach Deutschland, Österreich und in die Schweiz. Rechnen Sie mit einigen Tagen für Versand und Zoll.",
              "Bewahren Sie Box und Rechnung auf – bei uns gilt ein Rückgaberecht von 14 Tagen.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Was ist ein gutes erstes Hermès-Geschenk?", a: "Ein Twilly oder ein Rodeo Charm. Beide sind typisch Hermès, vielseitig und eine schöne Einführung in die Welt der Marke." },
      { q: "Kommt das Geschenk rechtzeitig zum Valentinstag an?", a: "Wenn Sie Anfang Februar bestellen, in der Regel ja. Schreiben Sie uns kurz, dann bestätigen wir Ihnen den Liefertermin vor dem Kauf." },
      { q: "Kann man ein Geschenk zurückgeben?", a: "Ja. Neue, ungetragene Stücke können Sie innerhalb von 14 Tagen kostenlos zurücksenden." },
    ],
    picks: { title: "Geschenkideen auf Lager", category: "twilly-scarves", inStock: true, limit: 4 },
    shop: [
      { label: "Jetzt auf Lager", path: "/in-stock" },
      { label: "Hermès Twillys", path: "/shop/twilly-scarves" },
      { label: "Hermès Bag Charms", path: "/shop/bag-charms" },
    ],
  },

  {
    slug: "birkin-oder-kelly",
    title: "Birkin oder Kelly: Welche Hermès-Tasche passt zu Ihnen?",
    metaTitle: "Birkin oder Kelly? Der Vergleich der Hermès-Ikonen",
    description:
      "Henkel oder Schulterriemen, lässig oder formell, 25 oder 30: Die Unterschiede zwischen Birkin und Kelly einfach erklärt – mit Tipps für die erste Hermès-Tasche.",
    date: "2026-12-21",
    intro: [
      "Birkin und Kelly sind die zwei bekanntesten Taschen von Hermès. Beide werden von Hand in Frankreich gefertigt, beide sind schwer zu bekommen – und doch tragen sie sich ganz unterschiedlich.",
      "Hier sehen Sie, was die beiden unterscheidet und welche besser zu Ihrem Alltag passt.",
    ],
    sections: [
      {
        heading: "Die Unterschiede auf einen Blick",
        blocks: [
          {
            table: {
              head: ["", "Birkin", "Kelly"],
              rows: [
                ["Henkel", "Zwei Henkel", "Ein Henkel"],
                ["Schulterriemen", "Nein", "Ja, abnehmbar"],
                ["Wirkung", "Lässiger, offener", "Strukturierter, eleganter"],
                ["Beliebte Größen", "25, 30", "25, 28"],
                ["Getragen", "In der Hand oder in der Armbeuge", "In der Hand, über der Schulter oder quer"],
              ],
            },
          },
        ],
      },
      {
        heading: "Die Birkin: viel Platz, lässiger Stil",
        blocks: [
          "Die Birkin entstand 1984 und ist geräumiger als die Kelly. Man trägt sie in der Hand oder in der Armbeuge, oft mit offener Klappe. Sie passt gut, wenn Sie viel dabeihaben und einen eher entspannten Stil mögen.",
        ],
      },
      {
        heading: "Die Kelly: elegant und vielseitig",
        blocks: [
          "Die Kelly ist älter und wirkt formeller. Dank des Schulterriemens haben Sie die Hände frei – ein großer Vorteil im Alltag. Wer viel unterwegs ist oder die Tasche auch abends tragen möchte, ist mit der Kelly oft besser bedient.",
        ],
      },
      {
        heading: "Welche ist die richtige erste Hermès-Tasche?",
        blocks: [
          "Wenn Sie eine Tasche für jeden Tag suchen und gern Hände frei haben, nehmen Sie die Kelly 25 oder 28. Wenn Sie mehr Platz brauchen und eine lässigere Tasche möchten, die Birkin 25 oder 30. In neutralen Farben wie Schwarz, Gold oder Etoupe machen Sie mit beiden nichts falsch.",
          "Mehr zu Größen und Leder finden Sie in unseren Ratgebern [Birkin kaufen](/ratgeber/birkin-kaufen) und [Kelly Größen](/ratgeber/hermes-kelly-groessen).",
        ],
      },
    ],
    faq: [
      { q: "Ist die Birkin oder die Kelly wertvoller?", a: "Das hängt von Größe, Leder und Farbe ab. Beide halten ihren Wert gut. Besonders gefragt sind kleine Größen und klassische Farben." },
      { q: "Kann man eine Birkin über der Schulter tragen?", a: "Nicht wirklich, sie hat keinen Schulterriemen. Wer die Tasche umhängen möchte, wählt die Kelly." },
      { q: "Welche Größe ist am beliebtesten?", a: "Bei beiden Modellen die 25. Sie ist kompakt, aber groß genug für das Nötigste." },
    ],
    picks: { title: "Birkin und Kelly auf Lager", category: "birkin-bags", inStock: true, limit: 4 },
    shop: [
      { label: "Hermès Birkin", path: "/shop/birkin-bags" },
      { label: "Hermès Kelly", path: "/shop/kelly-bags" },
    ],
  },

];

export const getRatgeber = (slug: string) => RATGEBER.find((r) => r.slug === slug);
