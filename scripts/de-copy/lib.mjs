// Shared helpers for the German product copy (scripts/de-copy).
// German style: simple, natural Hochdeutsch (see project notes) — short
// sentences, everyday words, "Sie" for the customer.

export const unknown = new Map();
export function miss(kind, value) {
  const k = `${kind}: ${value}`;
  unknown.set(k, (unknown.get(k) ?? 0) + 1);
}

export const clean = (s) => (s ?? "").replace(/\s+/g, " ").trim();

/** "A, B und C" */
export function listDe(items) {
  const xs = items.filter(Boolean);
  if (xs.length <= 1) return xs[0] ?? "";
  return `${xs.slice(0, -1).join(", ")} und ${xs[xs.length - 1]}`;
}

export const spec = (p, label) => clean(p.specs?.find((s) => s.label === label)?.value ?? "");

export function sentence(s) {
  s = clean(s);
  if (!s) return "";
  return /[.!?…]["“”]?$/.test(s) ? s : `${s}.`;
}

export const para = (...sentences) => sentences.map(sentence).filter(Boolean).join(" ");

// ---------- colours (Hermès colour names stay, plain colours become German) ----------

const COLOUR_DE = {
  black: "Schwarz", noir: "Noir", white: "Weiß", blue: "Blau", green: "Grün", red: "Rot", pink: "Rosa", purple: "Violett",
  grey: "Grau", gray: "Grau", silver: "Silber", brown: "Braun", yellow: "Gelb", orange: "Orange", beige: "Beige",
  champagne: "Champagner", chocolate: "Schokobraun", ivory: "Elfenbein", cream: "Creme", salmon: "Lachs", turquoise: "Türkis",
  "ice blue": "Eisblau", "olive green": "Olivgrün", "light blue": "Hellblau", "navy blue": "Marineblau", "dark grey": "Dunkelgrau",
  "slate grey": "Schiefergrau", "silver grey": "Silbergrau", "charcoal gray": "Anthrazit", lavender: "Lavendel", aubergine: "Aubergine",
  pistachio: "Pistazie", "pistachio green": "Pistaziengrün", "mediterranean blue": "Mittelmeerblau", "azure blue": "Azurblau",
  rose: "Rosé", "rose gold": "Roségold", gold: "Gold", "white gold": "Weißgold", "pink gold": "Roségold", rhodium: "Rhodium",
  "deepsea blue": "Deepsea-Blau", "deepsea black": "Schwarz", "golden brown": "Goldbraun", multicolour: "mehrfarbig", multicolor: "mehrfarbig",
  "blue-mauve": "Blau-Mauve", "sand beige": "Sandbeige", "nickel grey": "Nickelgrau", "smoked blue": "Rauchblau", "smoked burgundy": "Rauch-Burgund",
  burgundy: "Burgund", "dark blue": "Dunkelblau", tan: "Hellbraun",
};

export function colourDe(raw) {
  const s = clean(raw);
  if (!s) return "";
  const k = s.toLowerCase();
  return COLOUR_DE[k] ?? s;
}

/** "6.5400" → "6,54"; "40.5 mm" → "40,5 mm" (German decimal comma). */
export const num = (s) => String(s).replace(/(\d+)\.(\d+)/g, (_, a, b) => `${a},${b.replace(/0+$/, "")}`.replace(/,$/, ""));

/** "designed by Florence Manlik and Daiske Nomura" → "Florence Manlik und Daiske Nomura"; null when it is not a clean name. */
export function designer(text) {
  const m = /designed by (?:artist )?([A-ZÀ-Ý][\w'’.-]+(?: [A-ZÀ-Ý][\w'’.-]+){0,3}(?:,? (?:and|&) [A-ZÀ-Ý][\w'’.-]+(?: [A-ZÀ-Ý][\w'’.-]+){0,3})?)/.exec(text ?? "");
  return m ? m[1].replace(/,? (?:and|&) /, " und ") : null;
}
