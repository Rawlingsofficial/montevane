// German labels and common values for product spec tables (German pages only).
// Proper names (models, references, Hermès colours, date stamps) stay as they are.

const LABELS: Record<string, string> = {
  Model: "Modell",
  Reference: "Referenz",
  Year: "Jahr",
  Condition: "Zustand",
  Gender: "Für",
  Box: "Box",
  Papers: "Papiere",
  "Case Size": "Gehäusegröße",
  "Case Thickness": "Gehäusehöhe",
  "Case Material": "Gehäusematerial",
  "Bezel Material": "Lünette",
  "Bezel Type": "Lünettentyp",
  Crystal: "Glas",
  "Water Resistance": "Wasserdichtigkeit",
  "Dial Color": "Zifferblattfarbe",
  "Dial Markers": "Indizes",
  "Bracelet/Strap": "Band",
  "Clasp Type": "Schließe",
  "Clasp Material": "Material der Schließe",
  Movement: "Werk",
  Functions: "Funktionen",
  Metal: "Metall",
  "Second Metal": "Zweites Metall",
  "Metal Purity": "Feingehalt",
  "Piece Weight": "Gewicht",
  "Total Carat Weight": "Karat gesamt",
  "Center Stone": "Hauptstein",
  "Stone Color": "Farbe der Steine",
  "Stone Types": "Steine",
  "Stone Treatment": "Behandlung",
  "Setting Style": "Fassung",
  "Side Stones": "Seitensteine",
  Size: "Größe",
  "Chain Length": "Kettenlänge",
  Width: "Breite",
  "Made in": "Hergestellt in",
  "Accompanied by": "Lieferumfang",
  "Date stamp": "Datumsstempel",
  Fits: "Passend für",
  Carry: "Tragen",
  Style: "Stil",
  Edition: "Edition",
  Finish: "Oberfläche",
  Stitching: "Nähte",
  Strap: "Riemen",
  Designer: "Design",
  Collection: "Kollektion",
};

const STONE = /^Stone (\d) (Type|Shape|Weight|Color|Clarity|Certificate No\.|Certificate)$/;
const STONE_DE: Record<string, string> = { Type: "Art", Shape: "Schliff", Weight: "Gewicht", Color: "Farbe", Clarity: "Reinheit", Certificate: "Zertifikat", "Certificate No.": "Zertifikat-Nr." };

export function specLabelDe(label: string): string {
  const s = STONE.exec(label);
  if (s) return `Stein ${s[1]}: ${STONE_DE[s[2]]}`;
  return LABELS[label] ?? label;
}

const VALUES: Record<string, string> = {
  New: "Neu",
  "New and never worn": "Neu, ungetragen",
  "NEW or NEVER WORN": "Neu, ungetragen",
  Unworn: "Ungetragen",
  "Pre-owned": "Gebraucht",
  Excellent: "Gebraucht – ausgezeichnet",
  "Very Good": "Gebraucht – sehr gut",
  "Very Good Like New": "Gebraucht – sehr gut, fast wie neu",
  Revive: "Gebraucht – gepflegt",
  Mens: "Herren",
  Womens: "Damen",
  Unisex: "Unisex",
  Automatic: "Automatik",
  Manual: "Handaufzug",
  Quartz: "Quarz",
  Sapphire: "Saphirglas",
  Original: "Original",
  Yes: "Ja",
  No: "Nein",
  None: "Keine",
  "Stainless Steel": "Edelstahl",
  "Yellow Gold": "Gelbgold",
  "Rose Gold": "Roségold",
  "White Gold": "Weißgold",
  Platinum: "Platin",
  Titanium: "Titan",
  Ceramic: "Keramik",
  Leather: "Leder",
  Rubber: "Kautschuk",
  Fluted: "Geriffelt",
  Smooth: "Glatt",
  Index: "Indizes",
  Roman: "Römische Ziffern",
  Arabic: "Arabische Ziffern",
  Diamond: "Diamanten",
  "Fold Over": "Faltschließe",
  Deployment: "Faltschließe",
  "Tang Buckle": "Dornschließe",
  Buckle: "Dornschließe",
  HMS: "Stunden, Minuten, Sekunden",
  "HMS, Date": "Stunden, Minuten, Sekunden, Datum",
  France: "Frankreich",
  Switzerland: "Schweiz",
  Italy: "Italien",
  "Natural Diamond": "Natürlicher Diamant",
  Halo: "Halo",
  Prong: "Krappen",
  Black: "Schwarz",
  Blue: "Blau",
  Green: "Grün",
  White: "Weiß",
  Silver: "Silber",
  Grey: "Grau",
  Brown: "Braun",
  Pink: "Rosa",
  Champagne: "Champagner",
};

export function specValueDe(value: string): string {
  if (VALUES[value]) return VALUES[value];
  return value
    .replace(/(\d+)\.(\d+)/g, (_, a: string, b: string) => `${a},${b.replace(/0+$/, "")}`.replace(/,$/, ""))
    .replace(/\bgrams\b/g, "g")
    .replace(/\bwidth\b/g, "Breite")
    .replace(/\bheight\b/g, "Höhe")
    .replace(/\bdepth\b/g, "Tiefe")
    .replace(/\bhandle drop\b/g, "Henkelhöhe")
    .replace(/\bct\b/g, "Karat");
}
