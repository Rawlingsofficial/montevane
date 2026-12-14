// German landing copy for the two main Hermès bag pages (/de/shop/birkin-bags,
// /de/shop/kelly-bags): search title and snippet built from what German
// visitors search ("birkin kaufen", "birkin tasche", "hermes kelly bag"),
// a fuller intro, a size guide, page-specific FAQs (with FAQ schema) and
// internal links. Prices are real ranges from the catalogue (EUR, Dec 2026).

export type DeLanding = {
  metaTitle: string;
  metaDescription: string;
  intro: string;
  sizesTitle: string;
  sizes: { size: string; cm: string; fits: string }[];
  linksTitle: string;
  links: { label: string; href: string; en?: boolean }[];
  faq: { q: string; a: string }[];
};

export const DE_LANDING: Record<string, DeLanding> = {
  "birkin-bags": {
    metaTitle: "Hermès Birkin Bag kaufen – Birkin 25, 30 & 35, Original",
    metaDescription:
      "Original Hermès Birkin Taschen kaufen: Birkin 25, 30 und 35 in Togo, Epsom und Exoten, neu und gebraucht. Endpreis inkl. Zoll & MwSt., versicherter Versand nach Deutschland.",
    intro: `Die Birkin ist die bekannteste Handtasche der Welt. Sie entstand 1984, als Hermès-Chef Jean-Louis Dumas auf einem Flug neben der Schauspielerin Jane Birkin saß und mit ihr eine Tasche skizzierte, die groß, elegant und praktisch zugleich sein sollte. Bis heute wird jede Birkin von einer einzigen Kunsthandwerkerin oder einem Kunsthandwerker in Frankreich gefertigt – rund 18 Stunden Handarbeit pro Tasche.

In der Hermès-Boutique kann man eine Birkin nicht einfach kaufen. Wer eine möchte, braucht meist eine lange Kaufhistorie und viel Geduld – oft vergehen Jahre bis zu einem Angebot. Bei uns finden Sie neue und gebrauchte Birkins sofort: klassische Größen in Togo und Epsom, seltene Farben, Special Orders (HSS) und Exoten wie Krokodil und Strauß.

Welche Größe? Die Birkin 25 ist die gefragteste: kompakt und elegant. Die 30 ist die klassische Alltagsgröße, die 35 bietet Platz für Tablet und Unterlagen. Beim Leder ist Togo der Allrounder – robust und unempfindlich. Epsom ist formstabil und leicht, Swift weich und glänzend.

So funktioniert der Kauf bei uns: Taschen mit „Auf Lager“ gehen innerhalb weniger Werktage raus, Taschen mit „Auf Bestellung“ besorgen wir für Sie innerhalb von 14 Tagen. Jede Tasche wird vor dem Versand geprüft – Leder, Nähte, Beschläge und Datumsstempel. Nach Deutschland, Österreich und in die Schweiz liefern wir versichert, mit Zoll und Einfuhrumsatzsteuer bereits im Endpreis.`,
    sizesTitle: "Birkin-Größen im Überblick",
    sizes: [
      { size: "Birkin 20 (Sellier)", cm: "ca. 20 × 16 × 10 cm", fits: "Handy, Karten, Lippenstift – ein Sammlerstück für den Abend" },
      { size: "Birkin 25", cm: "ca. 25 × 20 × 13 cm", fits: "Handy, Portemonnaie, Schlüssel – die gefragteste Größe" },
      { size: "Birkin 30", cm: "ca. 30 × 24 × 15 cm", fits: "Alles für den Tag, dazu eine kleine Flasche Wasser" },
      { size: "Birkin 35", cm: "ca. 35 × 28 × 18 cm", fits: "Tablet, Unterlagen, Sonnenbrille – die große Alltagstasche" },
      { size: "Birkin 40", cm: "ca. 40 × 30 × 21 cm", fits: "Laptop und Wechselkleidung – Reise- und Arbeitstasche" },
    ],
    linksTitle: "Mehr zur Birkin",
    links: [
      { label: "Birkin auf Lager – sofort lieferbar", href: "/shop/birkin-bags?availability=in_stock" },
      { label: "Neue, ungetragene Birkins", href: "/shop/birkin-bags/new-unused" },
      { label: "Gebrauchte Birkins", href: "/shop/birkin-bags/pre-owned" },
      { label: "Special Order (HSS)", href: "/shop/birkin-bags/hss" },
      { label: "Birkins aus Exotenleder", href: "/shop/birkin-bags/exotic-leather" },
      { label: "Hermès Kelly Taschen", href: "/shop/kelly-bags" },
      { label: "Versand nach Deutschland, Österreich & Schweiz", href: "/versand" },
      { label: "Ratgeber: Birkin kaufen – worauf achten?", href: "/ratgeber/birkin-kaufen" },
      { label: "Ratgeber: Datumsstempel lesen", href: "/ratgeber/birkin-datumsstempel" },
      { label: "Birkin oder Kelly? (Englisch)", href: "/journal/birkin-vs-kelly", en: true },
    ],
    faq: [
      {
        q: "Was kostet eine Hermès Birkin?",
        a: "Das hängt von Größe, Leder und Zustand ab. Bei uns beginnen neue Birkins in Togo oder Epsom bei etwa 18.500 €, die meisten liegen zwischen 25.000 und 35.000 €. Gebrauchte Birkins gibt es ab etwa 9.500 €, Special Orders (HSS) ab etwa 15.800 €. Exoten wie Krokodil oder Strauß beginnen bei etwa 23.000 €, eine Himalaya liegt deutlich über 130.000 €. Auf jeder Produktseite sehen Sie den Endpreis für Ihr Land – inklusive Versand, Zoll und Einfuhrumsatzsteuer.",
      },
      {
        q: "Warum ist die Birkin so schwer zu bekommen?",
        a: "Hermès fertigt jede Birkin von Hand und nur in kleinen Stückzahlen. In der Boutique wird sie in der Regel nur Kundinnen und Kunden mit langer Kaufhistorie angeboten – eine Warteliste im klassischen Sinn gibt es nicht. Deshalb kaufen viele Sammlerinnen über spezialisierte Händler wie uns, wo es die Tasche ohne Wartezeit gibt.",
      },
      {
        q: "Welche Birkin-Größe passt zu mir?",
        a: "Für den Abend und die Stadt ist die Birkin 25 ideal – sie ist heute die beliebteste Größe. Die Birkin 30 ist die klassische Tasche für jeden Tag, die 35 eignet sich, wenn Sie Tablet oder Unterlagen mitnehmen. Als Faustregel: Wer schon eine Tasche hat, die gut passt, vergleicht einfach die Maße in unserer Größentabelle.",
      },
      {
        q: "Wie erkenne ich eine echte Birkin?",
        a: "Wichtige Merkmale sind gleichmäßige Sattlernähte, sauber geprägte Hermès-Schriftzüge, schwere, präzise Beschläge und der Datumsstempel, der das Herstellungsjahr verrät. Wir prüfen jede Tasche vor dem Versand und geben Datumsstempel und Jahrgang auf der Produktseite an. Sollte ein Stück eine unabhängige Prüfung nicht bestehen, erstatten wir den vollen Preis.",
      },
      {
        q: "Fallen beim Kauf Zoll oder Einfuhrumsatzsteuer an?",
        a: "Nein, nicht bei der Lieferung. Für Deutschland, Österreich, die Schweiz und die übrigen EU-Länder liefern wir verzollt (DDP): Zoll und Einfuhrumsatzsteuer zahlen wir vorab, und sie sind im Endpreis auf der Produktseite bereits enthalten. Bei der Zustellung fallen keine weiteren Kosten an.",
      },
      {
        q: "Wie lange dauert die Lieferung nach Deutschland?",
        a: "Taschen mit „Auf Lager“ verlassen uns innerhalb weniger Werktage und sind dann meist in 1 bis 3 Werktagen bei Ihnen. Taschen mit „Auf Bestellung“ versenden wir innerhalb von 14 Tagen. Der Versand ist versichert, mit Sendungsverfolgung und Zustellung gegen Unterschrift.",
      },
    ],
  },

  "kelly-bags": {
    metaTitle: "Hermès Kelly Bag kaufen – Kelly 25, 28 & Mini II, Original",
    metaDescription:
      "Original Hermès Kelly Taschen kaufen: Kelly 25, 28, Mini II und Pochette, Sellier und Retourné, neu und gebraucht. Endpreis inkl. Zoll & MwSt., versicherter Versand nach Deutschland.",
    intro: `Die Kelly ist die älteste Ikone von Hermès. Als „Sac à dépêches“ gab es sie schon in den 1930er Jahren – berühmt wurde sie 1956, als Grace Kelly, frisch Fürstin von Monaco, die Tasche vor ihren Bauch hielt, um ihre Schwangerschaft vor den Fotografen zu verbergen. Seitdem trägt sie ihren Namen.

Im Unterschied zur Birkin hat die Kelly nur einen Henkel und dazu einen abnehmbaren Schulterriemen. Sie wirkt dadurch etwas formeller und lässt sich in der Hand, in der Armbeuge oder über der Schulter tragen.

Sellier oder Retourné? Bei der Sellier-Kelly liegen die Nähte außen, die Kanten sind scharf und die Form ist streng – elegant und formell. Bei der Retourné-Kelly sind die Nähte nach innen gewendet; sie ist weicher, runder und etwas lässiger. Beide Versionen gibt es in vielen Größen, von der winzigen Kelly Mini II bis zur Kelly 32.

So funktioniert der Kauf bei uns: Taschen mit „Auf Lager“ gehen innerhalb weniger Werktage raus, Taschen mit „Auf Bestellung“ besorgen wir für Sie innerhalb von 14 Tagen. Jede Tasche wird vor dem Versand geprüft. Nach Deutschland, Österreich und in die Schweiz liefern wir versichert, mit Zoll und Einfuhrumsatzsteuer bereits im Endpreis.`,
    sizesTitle: "Kelly-Größen im Überblick",
    sizes: [
      { size: "Kelly Mini II", cm: "ca. 19 × 12 × 6 cm", fits: "Handy und Karten – mit Schulterriemen, sehr selten" },
      { size: "Kelly Pochette", cm: "ca. 22 × 11 × 5 cm", fits: "Clutch für den Abend, am Henkel getragen" },
      { size: "Kelly 20", cm: "ca. 20 × 15 × 7 cm", fits: "Handy, Karten, Lippenstift – klein und elegant" },
      { size: "Kelly 25", cm: "ca. 25 × 19 × 9 cm", fits: "Handy, Portemonnaie, Schlüssel – die beliebteste Größe" },
      { size: "Kelly 28", cm: "ca. 28 × 22 × 10 cm", fits: "Alles für den Tag – die klassische Kelly" },
      { size: "Kelly 32", cm: "ca. 32 × 23 × 11 cm", fits: "Viel Platz, trotzdem elegant am Henkel" },
    ],
    linksTitle: "Mehr zur Kelly",
    links: [
      { label: "Kelly auf Lager – sofort lieferbar", href: "/shop/kelly-bags?availability=in_stock" },
      { label: "Hermès Kelly Mini II", href: "/shop/kelly-bags/kelly-mini" },
      { label: "Neue, ungetragene Kellys", href: "/shop/kelly-bags/new-unused" },
      { label: "Limitierte Editionen", href: "/shop/kelly-bags/limited-edition" },
      { label: "Hermès Birkin Taschen", href: "/shop/birkin-bags" },
      { label: "Versand nach Deutschland, Österreich & Schweiz", href: "/versand" },
      { label: "Ratgeber: Kelly-Größen im Vergleich", href: "/ratgeber/hermes-kelly-groessen" },
      { label: "Birkin oder Kelly? (Englisch)", href: "/journal/birkin-vs-kelly", en: true },
      { label: "Ratgeber: Datumsstempel lesen", href: "/ratgeber/birkin-datumsstempel" },
    ],
    faq: [
      {
        q: "Was kostet eine Hermès Kelly?",
        a: "Bei uns beginnen Kelly-Modelle bei etwa 11.000 €. Eine Kelly 25 oder 28 in Kalbsleder liegt bei etwa 26.000 bis 30.000 €, die seltene Kelly Mini II bei etwa 25.000 bis 76.000 €. Kellys aus Exotenleder beginnen bei etwa 32.000 €. Auf jeder Produktseite sehen Sie den Endpreis für Ihr Land – inklusive Versand, Zoll und Einfuhrumsatzsteuer.",
      },
      {
        q: "Sellier oder Retourné – was ist der Unterschied?",
        a: "Bei der Sellier-Kelly sind die Nähte außen, die Kanten scharf und die Form sehr strukturiert – sie wirkt formell und steht von allein. Bei der Retourné-Kelly sind die Nähte innen, die Tasche ist weicher und runder und eignet sich gut für jeden Tag. Welche schöner ist, ist Geschmackssache.",
      },
      {
        q: "Kelly oder Birkin – welche passt besser?",
        a: "Die Kelly hat einen Henkel und einen Schulterriemen; sie ist etwas formeller und lässt sich freihändig tragen. Die Birkin hat zwei Henkel und eine offenere Form, in die man schneller hineingreift. Wer viel unterwegs ist und die Hände frei haben möchte, greift oft zur Kelly.",
      },
      {
        q: "Wie erkenne ich eine echte Kelly?",
        a: "Achten Sie auf gleichmäßige Sattlernähte, eine saubere Hermès-Prägung, präzise Beschläge und den Datumsstempel. Wir prüfen jede Tasche vor dem Versand und geben den Jahrgang auf der Produktseite an. Besteht ein Stück eine unabhängige Prüfung nicht, erstatten wir den vollen Preis.",
      },
      {
        q: "Fallen beim Kauf Zoll oder Einfuhrumsatzsteuer an?",
        a: "Nein, nicht bei der Lieferung. Für Deutschland, Österreich, die Schweiz und die übrigen EU-Länder liefern wir verzollt (DDP): Zoll und Einfuhrumsatzsteuer sind im Endpreis auf der Produktseite bereits enthalten.",
      },
      {
        q: "Wie lange dauert die Lieferung nach Deutschland?",
        a: "Taschen mit „Auf Lager“ verlassen uns innerhalb weniger Werktage und sind meist in 1 bis 3 Werktagen bei Ihnen. Taschen mit „Auf Bestellung“ versenden wir innerhalb von 14 Tagen – versichert, mit Sendungsverfolgung und Zustellung gegen Unterschrift.",
      },
    ],
  },
};
