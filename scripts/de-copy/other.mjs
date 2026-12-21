import { clean, listDe, miss, num, para, spec } from "./lib.mjs";
import { conditionDe } from "./hermes.mjs";
import { boxPapers, brandPara, dial, material, modelPara, segment, specPara } from "./watches.mjs";

// ---------- watches ----------

export function watch(p) {
  const segs = p.name.split(/\s*,\s*/);
  const head = segs[0];
  const rest = segs.slice(1);
  let nickname = "";
  let dialInfo = null;
  let mat = "";
  let size = "";
  const extra = [];
  const features = [];
  for (const s of rest) {
    const seg = /^["“].*["”]$/.test(s) ? null : segment(s);
    if (/^["“].*["”]$/.test(s)) nickname = s.replace(/^["“]|["”]$/g, "");
    else if (seg) {
      extra.push(seg.text);
      if (seg.kind !== "nick") features.push(seg.text);
    }
    else if (/dial$/i.test(s)) dialInfo = dial(s);
    else if (/^\d+(\.\d+)?\s?mm/i.test(s)) size = num(s.replace(/\s?mm/i, " mm").replace(/\s+\(/, " ("));
    else if (/^\(?\d{4}\)?$/.test(s)) extra.push(s.replace(/[()]/g, ""));
    else if (/limited edition/i.test(s)) extra.push("Limited Edition");
    else if (/(gold|steel|platinum|titanium|ceramic|carbon|oystersteel|rlx|tantalum|bronze|sapphire|leather|rubber)/i.test(s)) mat = material(s);
    else if (/^size \d+/i.test(s)) size = s.replace(/^size/i, "Größe");
    else {
      miss("watch-seg", s);
      extra.push(s);
    }
  }
  // "Rm Limited Edition" style heads
  const headClean = head
    .replace(/^Rm\b/, "RM")
    .replace(/\bGmt\b/g, "GMT")
    .replace(/\bIi\b/g, "II")
    .replace(/\b(18K (?:White|Yellow|Rose|Pink) Gold|Stainless Steel|Titanium|Platinum)\b/gi, (m) => material(m));
  const name = [headClean, nickname && `„${nickname}“`, mat, dialInfo?.name, size, ...extra].filter(Boolean).join(", ");

  const cond = conditionDe(p);
  const y = spec(p, "Year") || /\b(20\d{2})\b/.exec(p.name)?.[1] || "";
  const ref = spec(p, "Reference") || p.facets?.reference || "";
  // Written like a person would say it, not as a list of fields:
  // "Die Rolex Datejust 36 126200 hat ein 36-mm-Gehäuse aus Edelstahl und ein Zifferblatt in Grün mit Indizes. Getragen wird sie am Jubilé-Band."
  const title = `${p.brandName} ${headClean}${nickname ? ` „${nickname}“` : ""}${ref && !headClean.includes(ref) ? ` (Ref. ${ref})` : ""}`;
  const sizeWord = /^\d+(?:[.,]\d+)? mm$/.test(size) ? `${size.replace(" ", "-")}-Gehäuse` : size ? `Gehäuse von ${size}` : "Gehäuse";
  const caseBit = size || mat ? `ein ${sizeWord}${mat ? ` aus ${mat.replace(/ & /g, " und ")}` : ""}` : "";
  const hasParts = caseBit || dialInfo;
  const straps = features.filter((f) => /(band|armband|kautschuk|lederband|strap)$/i.test(f));
  const others = features.filter((f) => !straps.includes(f));
  const intro = para(
    hasParts ? `Die ${title} hat ${listDe([caseBit, dialInfo?.text].filter(Boolean))}` : `Die ${title}`,
    straps.length ? `Getragen wird sie am ${straps[0]}` : "",
    others.length ? `${others.length === 1 ? "Ein besonderes Detail" : "Besondere Details"}: ${listDe(others)}` : "",
    y ? `Die Uhr stammt aus dem Jahr ${y}` : ""
  );
  const family = modelPara(`${p.facets?.model ?? ""} ${head}`);
  const description = [
    intro,
    [brandPara(p.brandSlug, p.brandName), family].filter(Boolean).join(" "),
    specPara(p),
    para(
      p.condition === "new" ? "Die Uhr ist neu und ungetragen" : cond.line,
      boxPapers(p),
      "Vor dem Versand prüfen unsere Uhrenspezialisten Gehäuse, Werk, Seriennummern und Papiere. Wir verschicken versichert und mit Sendungsverfolgung"
    ),
  ]
    .filter(Boolean)
    .join("\n\n");
  const shortBits = [p.condition === "new" ? "Neu, ungetragen" : cond.short, mat, size].filter(Boolean).join(" · ");
  const shortDescription = `${shortBits}. Von unseren Uhrenspezialisten geprüft, mit Echtheitsgarantie und versichert verschickt.`;
  return { name, description, shortDescription };
}

// ---------- jewelry ----------

const SHAPE = {
  round: "Brillantschliff", oval: "Ovalschliff", emerald: "Smaragdschliff", radiant: "Radiantschliff", pear: "Tropfenschliff",
  "pear-shaped": "Tropfenschliff", cushion: "Kissenschliff", heart: "Herzschliff", princess: "Prinzessschliff", marquise: "Marquiseschliff",
  asscher: "Asscherschliff", trapezoid: "Trapezschliff", baguette: "Baguetteschliff",
};
const METAL = [
  [/platinum/i, "Platin"],
  [/14k white gold/i, "14 Karat Weißgold"],
  [/18k white gold/i, "18 Karat Weißgold"],
  [/14k yellow gold/i, "14 Karat Gelbgold"],
  [/18k yellow gold/i, "18 Karat Gelbgold"],
  [/14k rose gold/i, "14 Karat Roségold"],
  [/18k rose gold/i, "18 Karat Roségold"],
  [/white gold/i, "Weißgold"],
  [/yellow gold/i, "Gelbgold"],
  [/rose gold/i, "Roségold"],
];
const TYPE = [
  [/eternity band/i, "Memoire-Ring"],
  [/engagement ring/i, "Verlobungsring"],
  [/tennis necklace/i, "Tennis-Collier"],
  [/tennis bracelet/i, "Tennis-Armband"],
  [/drop earrings/i, "Ohrhänger"],
  [/stud earrings/i, "Ohrstecker"],
  [/earrings/i, "Ohrringe"],
  [/necklace/i, "Collier"],
  [/pendant/i, "Anhänger"],
  [/bracelet/i, "Armband"],
  [/ring/i, "Ring"],
];

export function jewelry(p) {
  const n = p.name;
  const [front, metalSeg = ""] = n.split(/,\s*(?=[^,]*$)/);
  const type = TYPE.find(([re]) => re.test(front));
  const metals = metalSeg.split(/\s*&\s*/).map((m) => METAL.find(([re]) => re.test(m))?.[1] ?? (miss("metal", m), m));
  const shapes = [...front.matchAll(/\b(round|oval|emerald|radiant|pear-shaped|pear|cushion|heart|princess|marquise|asscher|trapezoid|baguette)\b/gi)].map((m) => SHAPE[m[1].toLowerCase()]);
  const style = [/toi et moi/i.test(front) && "Toi et Moi", /halo/i.test(front) && "Halo", /solitaire/i.test(front) && "Solitär", /three stone/i.test(front) && "Drei-Stein"].filter(Boolean);
  const fancy = /fancy (yellow|pink|blue|green)/i.exec(front)?.[1];
  const fancyDe = { yellow: "gelben", pink: "rosa", blue: "blauen", green: "grünen" }[fancy?.toLowerCase()];
  const stoneWord = /sapphire/i.test(front) ? "Saphir" : /emerald (?!cut)/i.test(front) ? "Smaragd" : /ruby/i.test(front) ? "Rubin" : "Diamant";
  const typeDe = type ? type[1] : (miss("jewel-type", n), "Schmuckstück");
  const name = clean(`${style.length ? `${style.join(" ")} ` : ""}${typeDe} mit ${fancyDe ? `${fancyDe} ` : ""}${stoneWord}${shapes.length > 1 || /two|diamonds/i.test(front) ? "en" : ""}${shapes.length ? ` im ${listDe([...new Set(shapes)])}` : ""}, ${metals.join(" & ")}`)
    .replace("Diamanten", "Diamanten")
    .replace(/mit (gelben|rosa|blauen|grünen) Diamant\b/, "mit $1 Diamanten")
    .replace("mit rosa Diamant ", "mit rosa Diamanten ");

  const rows = [];
  const tcw = spec(p, "Total Carat Weight");
  if (tcw) rows.push(`Gesamtgewicht der Steine: ${num(tcw).replace("ct", "Karat")}`);
  for (let i = 1; i <= 4; i++) {
    const w = spec(p, `Stone ${i} Weight`);
    if (!w) continue;
    const shape = SHAPE[spec(p, `Stone ${i} Shape`).toLowerCase()] ?? spec(p, `Stone ${i} Shape`);
    const col = spec(p, `Stone ${i} Color`);
    const cl = spec(p, `Stone ${i} Clarity`);
    const cert = spec(p, `Stone ${i} Certificate`);
    const certNo = spec(p, `Stone ${i} Certificate No.`);
    rows.push(`Stein ${i}: ${num(w).replace("ct", "Karat")}${shape ? `, ${shape}` : ""}${col ? `, Farbe ${col}` : ""}${cl ? `, Reinheit ${cl}` : ""}${cert ? `, Zertifikat ${cert}${certNo ? ` Nr. ${certNo}` : ""}` : ""}`);
  }
  const center = spec(p, "Center Stone");
  if (center && rows.length < 2) rows.push(`Hauptstein: ${center}`);
  const side = spec(p, "Side Stones");
  if (side)
    rows.push(
      `Seitensteine: ${num(side)
        .replace(/\b(round|oval|emerald|radiant|pear|cushion|heart|princess|marquise|asscher|trapezoid|baguette)\b/gi, (m) => SHAPE[m.toLowerCase()])
        .replace(/(\S+) x(\d+)/g, "$2 × $1")
        .replace(/ct\b/g, "Karat")}`
    );
  const treat = spec(p, "Stone Treatment");
  const setting = spec(p, "Setting Style");
  const weight = spec(p, "Piece Weight");
  const size = spec(p, "Size");
  const cond = conditionDe(p);
  const description = [
    para(`${name.replace(/, [^,]*$/, "")} – gefertigt aus ${metals.join(" und ")}`, setting ? `Fassung: ${{ Halo: "Halo", Prong: "Krappen", Bezel: "Zargenfassung", Pave: "Pavé", Channel: "Schienenfassung" }[setting] ?? setting}` : "", size ? `Ringgröße ${num(size)} (US)` : "", weight ? `Gewicht ${num(weight).replace(/ ?grams?/, " g")}` : ""),
    rows.length ? rows.map((r) => `${r}.`).join("\n") : "",
    treat ? `Hinweis: Die Steine sind ${/hpht/i.test(treat) ? "HPHT-behandelt (Hochdruck-Hochtemperatur-Verfahren zur Verbesserung der Farbe)" : `behandelt (${treat})`}.` : "",
    para(cond.line, "Vor dem Versand von unseren Spezialisten geprüft und versichert verschickt"),
  ]
    .filter(Boolean)
    .join("\n\n");
  const shortDescription = `${cond.short}${tcw ? ` · ${num(tcw).replace("ct", "Karat")}` : ""} · ${metals.join(" & ")}. Von unseren Spezialisten geprüft und versichert verschickt.`;
  return { name, description, shortDescription };
}

// ---------- bag organizers / accessories (12 pieces) ----------

export function organizer(p) {
  const n = p.name;
  const short = "Neu, ungetragen. Von uns geprüft und versichert verschickt.";
  if (/baginizer/i.test(n)) {
    const size = /–\s*(\w+)/.exec(n)?.[1] ?? "";
    const sizeDe = { xSmall: "XS", Small: "S", Medium: "M", Large: "L" }[size] ?? size;
    return {
      name: `Baginizer Taschenorganizer, Größe ${sizeDe}`,
      shortDescription: short,
      description: [
        `Der Baginizer ist ein Einsatz für Luxushandtaschen in der Größe ${sizeDe}. Er hält die Tasche von innen in Form, schützt das Futter vor Flecken und sorgt mit Fächern für Ordnung.`,
        "Beim Taschenwechsel heben Sie einfach den ganzen Inhalt mit dem Organizer heraus. Gerade bei Birkin und Kelly, deren Form man lange erhalten möchte, ist das eine sinnvolle Investition.",
        "Neu und ungetragen. Versichert verschickt.",
      ].join("\n\n"),
    };
  }
  if (/bag bestie/i.test(n)) {
    const what = /pillow/i.test(n) ? "Kissen" : /organizer/i.test(n) ? "Organizer" : /explorer cover/i.test(n) ? "Explorer-Hülle" : /charm/i.test(n) ? "Anhänger" : "Accessoire";
    const col = /grey|gray/i.test(n) ? "Grau" : /pink/i.test(n) ? "Rosa" : /black/i.test(n) ? "Schwarz" : /gold and beige/i.test(n) ? "Gold und Beige" : "";
    const mat = /ultrasuede/i.test(n) ? "Ultrasuede" : /sterling silver/i.test(n) ? "Sterlingsilber" : /canvas/i.test(n) ? "Canvas" : "";
    const collab = /lebag paris/i.test(n) ? " x LeBag Paris" : "";
    const text = {
      Kissen: "Das Kissen kommt in die leere Tasche und hält sie in Form, wenn sie nicht getragen wird – so bekommt das Leder keine Knicke.",
      Organizer: "Der Organizer ordnet den Inhalt Ihrer Tasche und schützt das Futter. Beim Taschenwechsel nehmen Sie alles mit einem Griff heraus.",
      "Explorer-Hülle": "Die Explorer-Hülle schützt die Tasche auf Reisen und beim Aufbewahren vor Staub und Kratzern.",
      Anhänger: "Ein kleiner Anhänger, der Ihrer Tasche eine persönliche Note gibt.",
      Accessoire: "Ein praktisches Accessoire für Ihre Luxushandtasche.",
    }[what];
    return {
      name: clean(`Bag Bestie${collab} ${what}${col ? `, ${col}` : ""}${mat ? `, ${mat}` : ""}`),
      shortDescription: short,
      description: [para(`${what} von Bag Bestie${collab}${col ? ` in ${col}` : ""}${mat ? ` aus ${mat}` : ""}`, "Passend für Birkin und Kelly"), text, "Bag Bestie ist eine unabhängige Marke und steht in keiner Verbindung zu Hermès. Neu und ungetragen, versichert verschickt."].join("\n\n"),
    };
  }
  miss("organizer", n);
  return null;
}
