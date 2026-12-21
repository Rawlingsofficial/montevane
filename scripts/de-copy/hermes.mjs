import { clean, colourDe, designer, listDe, miss, para, spec } from "./lib.mjs";

// ---------- accessories ("Accompanied by") ----------

const ACC = [
  [/^herm[eè]s box \(dented corner\)$/i, "Hermès-Box (Ecke leicht eingedrückt)"],
  [/^herm[eè]s box \(tiny dent\)$/i, "Hermès-Box (kleine Delle)"],
  [/^herm[eè]s box \(pre-?owned\)$/i, "Hermès-Box (gebraucht)"],
  [/^herm[eè]s box \(damaged( lid| box)?\)$/i, "Hermès-Box (beschädigt)"],
  [/^navy silk (clochette )?dust ?bag$/i, "Staubbeutel aus Seide"],
  [/^mac lock$/i, "Schloss (Ersatz)"],
  [/^key dust ?bag$/i, "Staubbeutel für den Schlüssel"],
  [/^tow keys$/i, "zwei Schlüssel"],
  [/^ribbon carebook$/i, "Schleife und Pflegeheft"],
  [/^herm[eè]s box \(no tissue\)$/i, "Hermès-Box (ohne Seidenpapier)"],
  [/^herm[eè]s box$|^box$|^includes box$/i, "Hermès-Box"],
  [/^herm[eè]s dust ?bag$/i, "Hermès-Staubbeutel"],
  [/^mac (dust ?bag|clochette dust ?bag|lock and key dust ?bag)$/i, "Staubbeutel (Ersatz, nicht original)"],
  [/^clochette dust ?bag$/i, "Staubbeutel für die Clochette"],
  [/^loop dust ?bag$/i, "Staubbeutel für die Schlaufe"],
  [/^dust ?bag$/i, "Staubbeutel"],
  [/^felt$/i, "Filzeinlage"],
  [/^clochette$/i, "Clochette"],
  [/^lock$/i, "Schloss"],
  [/^(two )?keys?$/i, "zwei Schlüssel"],
  [/^care ?book(let)?$/i, "Pflegeheft"],
  [/^rain ?(hat|coat|cover)$/i, "Regenschutz"],
  [/^ribbon$/i, "Schleife"],
  [/^citi?es$/i, "CITES-Dokument"],
  [/^retail tag$/i, "Original-Etikett"],
  [/^care ?tag$/i, "Pflegeetikett"],
  [/^receipt$/i, "Kaufbeleg"],
  [/^removable loop$/i, "abnehmbare Schlaufe"],
  [/^shoulder strap$/i, "Schulterriemen"],
];

export function accessories(text) {
  const raw = clean(text);
  if (!raw) return "";
  const items = raw
    .replace(/,? and /gi, ", ")
    .split(/\s*,\s*/)
    .map((x) => x.trim())
    .filter(Boolean);
  const out = [];
  for (const it of items) {
    const hit = ACC.find(([re]) => re.test(it));
    if (hit) {
      if (!out.includes(hit[1])) out.push(hit[1]);
    } else miss("accessory", it);
  }
  return out.length ? `Lieferumfang: ${listDe(out)}.` : "";
}

// ---------- condition ----------

export function conditionDe(p) {
  const grade = (spec(p, "Condition") || "").toLowerCase();
  if (p.condition === "new" || /new|unworn|never worn/.test(grade)) return { short: "Neu, ungetragen", line: "Der Zustand ist neu und ungetragen." };
  const map = [
    [/very good like new|like new/, "Gebraucht – sehr gut, fast wie neu"],
    [/pristine/, "Gebraucht – makellos"],
    [/excellent/, "Gebraucht – ausgezeichnet"],
    [/very good/, "Gebraucht – sehr gut"],
    [/good/, "Gebraucht – gut"],
    [/revive/, "Gebraucht – gepflegt"],
  ];
  const hit = map.find(([re]) => re.test(grade));
  const short = hit ? hit[1] : "Gebraucht";
  return {
    short,
    line: `Zustand: ${short.replace("Gebraucht – ", "gebraucht, ")}. Einen ausführlichen Zustandsbericht mit zusätzlichen Fotos senden wir Ihnen gerne vorab.`,
  };
}

const year = (p) => spec(p, "Year") || (/\b(19|20)\d{2}\b/.exec(p.name)?.[0] ?? "");
const dateStamp = (p) => spec(p, "Date stamp");

// ---------- bags (Birkin / Kelly) ----------

// [match, short name, paragraph, "aus …" phrase (finish = glänzend/matt or "")]
const LEATHER = [
  [/grizzly|suede/i, "Grizzly-Velours & Swift", "Grizzly ist ein weiches Veloursleder mit samtiger Oberfläche, hier kombiniert mit glattem Swift-Kalbsleder."],
  [/porosus/i, "Porosus-Krokodil", "Porosus-Krokodil gilt als das feinste Exotenleder bei Hermès: kleine, gleichmäßige Schuppen und eine sehr begrenzte Verfügbarkeit."],
  [/niloticus/i, "Niloticus-Krokodil", "Niloticus-Krokodil hat etwas größere Schuppen als Porosus und wirkt dadurch kräftiger. Hermès verarbeitet es nur in kleinen Stückzahlen."],
  [/alligator/i, "Alligator", "Alligator (Mississippiensis) hat ein klares, rechteckiges Schuppenmuster. Bei Hermès gibt es ihn matt oder glänzend – beides sehr selten."],
  [/ostrich/i, "Strauß", "Straußenleder erkennt man an den typischen Federkielpunkten. Es ist weich, leicht und trotzdem strapazierfähig."],
  [/varanus|lizard/i, "Eidechse", "Eidechsenleder (Varanus) hat feine, kleine Schuppen und einen leichten Glanz – eine seltene Wahl."],
  [/togo/i, "Togo", "Togo ist ein Kalbsleder mit deutlicher Narbung. Es ist robust, unempfindlich gegen Kratzer und das beliebteste Leder für die Birkin."],
  [/epsom/i, "Epsom", "Epsom ist ein geprägtes Kalbsleder: leicht, formstabil und sehr pflegeleicht. Die Tasche behält damit ihre klare Silhouette."],
  [/swift/i, "Swift", "Swift ist ein glattes, weiches Kalbsleder mit feiner Narbung. Es nimmt Farbe besonders intensiv auf und hat einen sanften Glanz."],
  [/cl[eé]mence/i, "Clémence", "Clémence ist das Leder junger Stiere: weich, schwer und mit großer, flacher Narbung. Die Tasche fällt dadurch etwas lässiger."],
  [/box ?calf|\bbox\b/i, "Box Calf", "Box Calf ist das traditionelle, glatte Glattleder von Hermès mit edlem Glanz. Mit der Zeit entwickelt es eine schöne Patina."],
  [/volupto/i, "Volupto", "Volupto ist ein weiches, geschmeidiges Kalbsleder mit sanftem Griff."],
  [/chamkila|chamkilight|ch[eè]vre|mysore|goat/i, "Chèvre", "Chèvre ist Ziegenleder mit feiner, lebendiger Narbung. Es ist leicht, sehr strapazierfähig und behält seine Farbe lange."],
  [/evercolor/i, "Evercolor", "Evercolor ist ein weiches Kalbsleder mit feiner Narbung und mattem Finish."],
  [/barenia/i, "Barénia", "Barénia ist das Sattlerleder von Hermès und entwickelt mit der Zeit eine schöne Patina."],
  [/toile|canvas/i, "Toile", "Toile ist das robuste Baumwollcanvas von Hermès, hier kombiniert mit Leder."],
  [/tadelakt|sombrero/i, "Tadelakt & Sombrero", "Tadelakt und Sombrero sind glatte, feste Kalbsleder mit klarem Glanz."],
  [/calf|leather/i, "Kalbsleder", "Gefertigt ist die Tasche aus feinem Hermès-Kalbsleder."],
];

// [match, nominative (names), dative (after "mit")]
const HARDWARE = [
  [/brushed gold/i, "gebürstete Goldbeschläge", "gebürsteten Goldbeschlägen"],
  [/brushed palladium/i, "gebürstete Palladiumbeschläge", "gebürsteten Palladiumbeschlägen"],
  [/rose gold|rghw/i, "Roségoldbeschläge", "Roségoldbeschlägen"],
  [/permabrass/i, "Permabrass-Beschläge", "Permabrass-Beschlägen"],
  [/ruthenium/i, "Rutheniumbeschläge", "Rutheniumbeschlägen"],
  [/gold hardware|\bghw\b|gold phw/i, "Goldbeschläge", "Goldbeschlägen"],
  [/palladium|\bphw\b/i, "Palladiumbeschläge", "Palladiumbeschlägen"],
];

const EXOTIC = { "Porosus-Krokodil": "Porosus-Krokodilleder", "Niloticus-Krokodil": "Niloticus-Krokodilleder", Alligator: "Alligatorleder", Strauß: "Straußenleder", Eidechse: "Eidechsenleder" };
function leatherAus(name, finish) {
  if (EXOTIC[name]) return `${finish === "glänzend" ? "glänzendem " : finish === "matt" ? "mattem " : ""}${EXOTIC[name]}`;
  if (name === "Chèvre") return "Chèvre-Ziegenleder";
  if (name === "Kalbsleder" || name.includes("&") || name === "Toile") return name;
  return `${name}-Leder`;
}

function bagModel(name) {
  const n = name;
  if (/kelly mini|mini kelly/i.test(n)) return { key: "kelly-mini", label: "Kelly Mini II" };
  if (/kelly pochette/i.test(n)) return { key: "kelly-pochette", label: "Kelly Pochette" };
  if (/kelly d[eé]p[eê]ches/i.test(n)) return { key: "kelly-depeches", label: "Kelly Dépêches" };
  if (/kelly to go/i.test(n)) return { key: "kelly-to-go", label: "Kelly To Go" };
  if (/kelly elan/i.test(n)) return { key: "kelly-elan", label: "Kelly Elan" };
  if (/kelly danse/i.test(n)) return { key: "kelly-danse", label: "Kelly Danse" };
  if (/hac [aà] dos/i.test(n)) return { key: "hac-a-dos", label: "Hac à Dos" };
  if (/kelly/i.test(n)) return { key: "kelly", label: "Kelly" };
  if (/birkin/i.test(n)) return { key: "birkin", label: "Birkin" };
  return null;
}

const SIZE_TEXT = {
  "birkin-20": "Die Birkin 20 ist die kleinste Birkin – ein echtes Sammlerstück, das man vor allem als Sellier-Version findet.",
  "birkin-25": "Die Birkin 25 ist die gefragteste Größe: klein genug für den Abend, groß genug für Handy, Portemonnaie und Schlüssel.",
  "birkin-30": "Die Birkin 30 ist die klassische Größe für jeden Tag – genug Platz für das Nötige, ohne zu groß zu wirken.",
  "birkin-35": "Die Birkin 35 ist die große Alltagsversion und passt auch ein Tablet oder Unterlagen.",
  "birkin-40": "Die Birkin 40 ist die größte gängige Birkin – eine echte Reise- und Arbeitstasche.",
  "kelly-20": "Die Kelly 20 ist eine kleine, elegante Kelly für den Abend.",
  "kelly-25": "Die Kelly 25 ist die beliebteste Kelly-Größe: kompakt, mit Henkel und abnehmbarem Schulterriemen.",
  "kelly-28": "Die Kelly 28 ist die klassische Größe der Kelly – vielseitig, mit Henkel und Schulterriemen.",
  "kelly-32": "Die Kelly 32 bietet viel Platz und lässt sich trotzdem elegant am Henkel tragen.",
  "kelly-mini": "Die Kelly Mini II ist die kleinste Kelly mit Schulterriemen – heute eine der seltensten Hermès-Taschen.",
  "kelly-pochette": "Die Kelly Pochette ist eine kleine Clutch in Kelly-Form, die man am Henkel trägt.",
  "kelly-depeches": "Die Kelly Dépêches ist eine elegante Dokumententasche im Kelly-Stil – für Tablet, Notizbuch und Visitenkarten.",
  "kelly-to-go": "Die Kelly To Go ist eine kleine Brieftasche mit Riemen – ideal für Karten, Handy und Lippenstift.",
  "kelly-elan": "Die Kelly Elan ist eine flache Schultertasche, inspiriert von der Kelly.",
  "kelly-danse": "Die Kelly Danse lässt sich als Schulter-, Gürtel- oder Umhängetasche tragen.",
  "hac-a-dos": "Der Hac à Dos ist der Rucksack von Hermès – mit den typischen Riemen und dem Schloss der Birkin.",
};

const MODEL_TEXT = {
  birkin: "Die Birkin entstand 1984 nach einer Begegnung zwischen Jean-Louis Dumas und Jane Birkin. Jede Tasche wird von einer einzigen Kunsthandwerkerin oder einem Kunsthandwerker in Frankreich gefertigt – in etwa 18 Stunden Handarbeit.",
  kelly: "Die Kelly ist die älteste Ikone von Hermès. Ihren Namen bekam sie durch Grace Kelly, die sich 1956 mit ihr vor den Fotografen schützte.",
};

function bagFlags(n) {
  const f = [];
  if (/special order|\bhss\b/i.test(n)) f.push("Diese Tasche ist eine Special Order (HSS): Ein Kunde hat Farben, Futter, Nähte und Beschläge selbst gewählt. Hermès markiert solche Stücke mit einem kleinen Hufeisen-Stempel.");
  if (/sellier/i.test(n)) f.push("Die Sellier-Ausführung hat außen liegende Nähte und scharfe Kanten – dadurch wirkt die Tasche strukturierter und formeller.");
  if (/retourn/i.test(n)) f.push("In der Retourné-Ausführung sind die Nähte innen; die Tasche ist dadurch weicher und lässiger.");
  if (/himalaya/i.test(n)) f.push("Die Himalaya ist die seltenste Birkin überhaupt: Das Krokodilleder ist von Hand in einem Verlauf von Grau zu Weiß gefärbt, wie ein verschneiter Berggipfel.");
  if (/shadow/i.test(n)) f.push("Bei der Shadow-Edition sind Riemen und Schloss nur als Prägung im Leder angedeutet – ganz ohne Metall.");
  if (/in and out/i.test(n)) f.push("Bei der In-and-Out-Version liegen die Seitenteile außen – eine moderne Variante der klassischen Form.");
  if (/cargo/i.test(n)) f.push("Die Cargo-Version hat aufgesetzte Taschen aus Toile und wirkt dadurch sportlich.");
  if (/touch/i.test(n)) f.push("Bei der Touch-Version ist die Klappe aus Exotenleder, der Rest aus Kalbsleder.");
  if (/faubourg/i.test(n)) f.push("Die Faubourg-Edition zeigt in Leder die Fassaden der Rue du Faubourg Saint-Honoré, wo Hermès seinen Stammsitz hat.");
  if (/colormatic/i.test(n)) f.push("Die Colormatic-Edition setzt farbige Akzente an Nähten und Kanten.");
  if (/limited edition|\brock\b|picnic|pampilles/i.test(n)) f.push("Es handelt sich um eine limitierte Edition, die nur in kleiner Stückzahl gefertigt wurde.");
  if (/bi-?colou?r|tri-?colou?r|verso/i.test(n)) f.push("Außen und innen bzw. an Korpus und Details sind verschiedene Farben kombiniert.");
  return f;
}

function sizeOf(name, model) {
  if (model.key === "kelly-mini") return "";
  const m = /(?:^|\s)(\d{2})\s?(?:cm)?(?=\s|$|,)/.exec(name) || /(\d{2})cm/.exec(name);
  return m ? m[1] : "";
}

function colourName(p) {
  const c = clean(p.color).replace(/\s*\(.*?\)\s*/g, "");
  return c
    .split(/\s*(?:\band\b|&|,)\s*/i)
    .filter(Boolean)
    .map((x) => colourDe(x))
    .join(" & ");
}

export function bag(p) {
  const n = p.name;
  const model = bagModel(n);
  if (!model) return null;
  const size = sizeOf(n, model);
  const leather = LEATHER.find(([re]) => re.test(`${p.materials} ${n}`));
  const finish = /\bshiny\b/i.test(n) ? "glänzend" : /\bmatte?\b/i.test(n) ? "matt" : "";
  const hw = HARDWARE.find(([re]) => re.test(n));
  const colour = colourName(p).replace(/\s*\/\s*/g, " & ");
  const prefix = /special order|\bhss\b/i.test(n) ? "Special Order (HSS) " : /limited edition/i.test(n) ? "Limited Edition " : "";
  const variant = [/sellier/i.test(n) && "Sellier", /retourn/i.test(n) && "Retourné", /himalaya/i.test(n) && "Himalaya", /shadow/i.test(n) && "Shadow", /in and out/i.test(n) && "In and Out", /cargo/i.test(n) && "Cargo", /touch/i.test(n) && "Touch", /faubourg/i.test(n) && "Faubourg", /colormatic/i.test(n) && "Colormatic", /\brock\b/i.test(n) && "Rock", /picnic/i.test(n) && "Picnic", /pampilles/i.test(n) && "Pampilles"].filter(Boolean);
  const leatherName = leather ? `${leather[1]}${finish ? ` ${finish}` : ""}` : "";

  const head = clean(`${prefix}${model.label}${variant.length ? ` ${variant.join(" ")}` : ""}${size ? ` ${size}` : ""}`);
  const name = [head, leatherName, colour, hw?.[1]].filter(Boolean).join(", ");
  if (!leather) miss("bag-leather", `${p.sku} ${n} | ${p.materials}`);

  const cond = conditionDe(p);
  const y = year(p);
  const stamp = dateStamp(p);
  const intro = para(
    `Hermès ${head}${colour ? ` in ${leather ? colour.replace(new RegExp(`\\s*${leather[1]}\\s*`, "i"), " ").trim() || colour : colour}` : ""}${leather ? ` aus ${leatherAus(leather[1], finish)}` : ""}${hw ? `, mit ${hw[2]}` : ""}`,
    y ? `Die Tasche stammt aus dem Jahr ${y}${stamp ? ` (Datumsstempel ${stamp.replace(/\s*\(\d{4}\)/, "")})` : ""}` : ""
  );
  const sizeKey = model.key === "kelly-mini" || !["birkin", "kelly"].includes(model.key) ? model.key : `${model.key}-${size}`;
  const story = [MODEL_TEXT[model.key.startsWith("kelly") ? "kelly" : model.key] ?? "", SIZE_TEXT[sizeKey] ?? ""].filter(Boolean).join(" ");
  if (!SIZE_TEXT[sizeKey]) miss("bag-size", sizeKey);
  const details = [...bagFlags(n), leather?.[2] ?? ""].filter(Boolean).join(" ");
  const closing = para(cond.line, accessories(spec(p, "Accompanied by")), "Jede Tasche wird vor dem Versand von unseren Spezialisten auf Echtheit geprüft und versichert verschickt");

  const description = [intro, story, details, closing].filter(Boolean).join("\n\n");
  const short = `${cond.short}${y ? ` · ${y}` : ""}${leatherName ? ` · ${leatherName}` : ""}${hw ? ` · ${hw[1]}` : ""}. Echtheit geprüft, mit unserer Echtheitsgarantie und nach der finalen Prüfung versichert verschickt.`;
  return { name, description, shortDescription: short };
}

// ---------- Twillys ----------

const designOf = (n) => /[“"]([^”"]+)[”"]/.exec(n)?.[1] ?? "";

function twillyColours(n, design) {
  let s = n.replace(/[“"][^”"]+[”"]/, "").replace(/^twilly\s+/i, "");
  s = s.replace(/\b(multi|silk|cotton|fringe|twilly|pair|set of two|scarf|set of 2)\b/gi, " ");
  if (!design) s = s.replace(/^\s*les mains\s*/i, "");
  return clean(s).replace(/\band\b/gi, "und").replace(/\s*,\s*/g, ", ").replace(/,\s*und/g, " und");
}

export function twilly(p) {
  const n = p.name;
  const design = designOf(n);
  const pair = /pair|set of two|set of 2/i.test(n);
  const cotton = /cotton/i.test(n);
  const fringe = /fringe/i.test(n);
  const colours = clean(twillyColours(n, design).replace(design, ""));
  const by = designer(p.description);
  const name = clean(`Twilly${pair ? "-Paar" : ""}${design ? ` „${design}“` : ""}${colours ? `, ${colours}` : ""}, ${cotton ? "Baumwolle" : "Seide"}${fringe ? ", mit Fransen" : ""}`);
  const cond = conditionDe(p);
  const description = [
    para(
      `${pair ? "Ein Paar Hermès Twillys" : "Ein Hermès Twilly"}${design ? ` mit dem Motiv „${design}“` : ""}${colours ? ` in ${colours}` : ""}`,
      by ? `Entworfen wurde das Motiv von ${by}` : "",
      `Gefertigt aus ${cotton ? "Baumwolle" : "reinem Seidentwill"} in Frankreich${p.dimensions ? `, Maße ${p.dimensions.replace("×", "x")}` : ""}`
    ),
    "Der Twilly ist ein schmales Seidenband und eines der vielseitigsten Accessoires von Hermès. Um die Henkel einer Birkin oder Kelly gewickelt, schützt er das Leder und setzt einen Farbakzent. Genauso schön ist er im Haar, als Armband oder lässig um den Hals geknotet." +
      (pair ? " Als Paar können Sie beide Henkel gleich gestalten." : ""),
    para(cond.line, accessories(spec(p, "Accompanied by")), "Vor dem Versand auf Echtheit geprüft und versichert verschickt"),
  ].join("\n\n");
  const short = `${cond.short} · ${cotton ? "Baumwolle" : "Seide"}. Echtheit geprüft, mit unserer Echtheitsgarantie und nach der finalen Prüfung versichert verschickt.`;
  return { name, description, shortDescription: short };
}

// ---------- scarves & shawls ----------

const SCARF_TYPES = [
  [/\b115\b/i, "Tuch 115", "Das Format 115 ist ein großes, weiches Tuch, das man als Schal trägt."],
  [/shawl scarf|embroidered silk shawl/i, "Châle", "Der Châle ist ein großes Tuch, das man als Schal oder über den Schultern trägt."],
  [/shawl 140|140/i, "Châle 140", "Der Châle 140 ist das große Format: ein weiches Tuch von 140 × 140 cm, das man als Schal oder über den Schultern trägt."],
  [/\b90\b/i, "Carré 90", "Das Carré 90 ist das berühmteste Tuch von Hermès: 90 × 90 cm Seidentwill, von Hand gesäumt, mit Motiven, die oft über Monate entworfen werden."],
  [/\b70\b/i, "Carré 70", "Das Carré 70 ist etwas kleiner als das klassische 90er und lässt sich leicht um den Hals knoten."],
  [/\b45\b/i, "Carré 45", "Das Carré 45 ist das kleine Format – perfekt um den Hals, am Handgelenk oder an der Tasche."],
  [/\b80\b/i, "Tuch 80", "Ein Tuch im Format 80 – vielseitig zu tragen."],
  [/muffler/i, "Muffler", "Der Muffler ist ein langer, schmaler Schal, der warm hält und elegant aussieht."],
  [/losange/i, "Losange", "Das Losange ist ein rautenförmiges Tuch, das sich besonders leicht um den Hals legen lässt."],
  [/triangle/i, "Dreieckstuch", "Das Dreieckstuch lässt sich einfach um die Schultern legen."],
  [/bandeau/i, "Bandeau", "Der Bandeau ist ein schmales, langes Seidenband für Haar, Hals oder Tasche."],
];

export function scarf(p) {
  const n = p.name;
  const t = SCARF_TYPES.find(([re]) => re.test(n));
  const cashmere = /cashmere/i.test(`${n} ${p.materials}`);
  const silk = /silk/i.test(`${n} ${p.materials}`);
  const fabric = cashmere && silk ? "Kaschmir und Seide" : cashmere ? "Kaschmir" : "Seide";
  const limited = /limited edition|exceptional/i.test(n);
  const beaded = /beaded/i.test(n);
  const embroidered = /embroidered/i.test(n);
  const fringed = /fring/i.test(n);
  let design = n
    .replace(/limited edition|exceptional|super silk|silk|cashmere|scarf|shawl|beaded|embroidered|fringed|muffler|recto-verso|losange|triangle|double face|hermesshawl|\b(140|90|70|45|80)\b|\bpm\b/gi, " ")
    .replace(/\band\b/gi, "und")
    .replace(/\bwith\b/gi, "mit");
  design = clean(design).replace(/^und\s+|\s+(und|mit)$/g, "");
  const typeName = t ? t[1] : "Tuch";
  if (!t) miss("scarf-type", n);
  const name = clean(`${limited ? "Limited Edition " : ""}${typeName}${design ? ` „${design}“` : ""}, ${fabric}${beaded ? ", mit Perlenstickerei" : ""}${embroidered ? ", bestickt" : ""}${fringed ? ", mit Fransen" : ""}`);
  const by = designer(p.description);
  const cond = conditionDe(p);
  const description = [
    para(`Hermès ${typeName}${design ? ` mit dem Motiv „${design}“` : ""} aus ${fabric}`, by ? `Entworfen von ${by}` : "", limited ? "Eine limitierte Edition, die nur in kleiner Stückzahl gefertigt wurde" : ""),
    t ? t[2] : "Ein Hermès-Tuch ist ein zeitloses Accessoire, das zu fast allem passt.",
    beaded || embroidered ? "Die aufwendige Verzierung wird in vielen Stunden von Hand ausgeführt – ein echtes Sammlerstück." : "",
    para(cond.line, accessories(spec(p, "Accompanied by")), "Vor dem Versand auf Echtheit geprüft und versichert verschickt"),
  ]
    .filter(Boolean)
    .join("\n\n");
  const short = `${cond.short} · ${fabric}. Echtheit geprüft, mit unserer Echtheitsgarantie und nach der finalen Prüfung versichert verschickt.`;
  return { name, description, shortDescription: short };
}

// ---------- bag charms ----------

const CHARM = [
  [/robeo coeur/i, "Rodeo Robeo Coeur", "Der Rodeo Robeo Coeur ist eine verspielte Variante des Rodeo mit Herzmotiv."],
  [/robeo 24/i, "Rodeo Robeo 24", "Der Rodeo Robeo 24 ist eine Sonderedition des beliebten Pferdeanhängers."],
  [/robeo plush|plush/i, "Rodeo Robeo Plush", "Der Rodeo Plush ist die weiche, plüschige Version des Pferdeanhängers."],
  [/grigri rodeo pegase|pegase/i, "Rodeo Pégase", "Der Rodeo Pégase ist das geflügelte Pferd unter den Hermès-Anhängern – mit Flügeln aus Leder."],
  [/grigri rodeo/i, "GriGri Rodeo", "Der GriGri Rodeo ist eine Variante des Rodeo mit kleinen Glücksbringern an der Mähne."],
  [/rooroo/i, "Rooroo", "Der Rooroo ist ein Känguru-Anhänger aus Lammleder – eines der verspieltesten Hermès-Motive."],
  [/rodeo/i, "Rodeo", "Der Rodeo ist der bekannteste Taschenanhänger von Hermès: ein kleines Pferd aus Lammleder, das man an Birkin oder Kelly hängt."],
  [/geegee savannah/i, "GeeGee Savannah", "Der GeeGee Savannah ist ein Giraffenanhänger aus Lammleder – verspielt und selten."],
  [/kelly festival/i, "Kelly Festival", "Der Kelly Festival ist eine Miniatur der Kelly als Taschenanhänger."],
  [/bolide shark/i, "Bolide Shark", "Der Bolide Shark ist eine kleine Bolide-Tasche in Haiform – ein humorvolles Sammlerstück."],
  [/micro mini (kelly )?twilly|twilly (kelly )?bag charm|micro mini kelly/i, "Micro Mini Kelly Twilly", "Der Micro Mini Kelly ist eine winzige Kelly als Anhänger, getragen an einem Twilly."],
  [/quelle idole/i, "Quelle Idole Kelly Doll", "Die Kelly Doll aus der Serie „Quelle Idole“ ist eine Kelly mit Gesicht, Armen und Beinen – ein humorvolles Sammlerstück."],
  [/lettres au carr/i, "H Lettres au Carré", "Der Anhänger zeigt einen Buchstaben im Stil der Hermès-Lettres-au-Carré."],
  [/camail/i, "Camail", "Der Camail ist ein Schlüssel- und Taschenanhänger in Form einer kleinen Kapuze."],
  [/seahorse/i, "Seepferdchen", "Das Seepferdchen ist ein verspielter Lederanhänger aus der Hermès-Kollektion."],
  [/oran/i, "Oran", "Die Oran-Anhänger zeigen das berühmte H der Oran-Sandale in Miniatur."],
  [/olga/i, "Olga", "Der Olga-Anhänger ist ein klassischer Hermès-Breloque."],
  [/paddock/i, "Paddock", "Die Paddock-Anhänger sind dem Reitsport gewidmet."],
];

export function charm(p) {
  const n = p.name;
  const c = CHARM.find(([re]) => re.test(n));
  if (!c) miss("charm", n);
  const size = /\b(PM|MM|GM)\b/.exec(n)?.[1] ?? "";
  const custom = /custom|swarovski|bedazzled/i.test(n);
  const set = /set of (\d+)/i.exec(n)?.[1];
  const LEATHERS = [
    [/milo lambskin|lambskin/i, "Milo-Lammleder"],
    [/swift/i, "Swift"],
    [/epsom/i, "Epsom"],
    [/ch[eè]vre/i, "Chèvre"],
    [/tadelakt/i, "Tadelakt"],
    [/butler/i, "Butler"],
    [/niloticus/i, "Niloticus"],
    [/salvator|lizard/i, "Eidechse"],
  ];
  const leathers = LEATHERS.filter(([re]) => re.test(n)).map(([, de]) => de);
  const firstLeather = n.search(/milo lambskin|lambskin|swift|epsom|ch[eè]vre|tadelakt|naturel sable butler|butler|niloticus|shiny|ombre salvator|salvator|lizard/i);
  let colours = firstLeather > 0 && !custom && !set ? n.slice(0, firstLeather) : "";
  if (c) colours = colours.replace(c[0], " ");
  colours = colours.replace(/\b(bag charm|charm|bolide shark|rodeo|robeo|pm|mm|gm)\b/gi, " ").replace(/\b(19|20)\d{2}\b/g, "");
  const parts = colours.split(/\s*,\s*|\s+and\s+/i).map((x) => clean(x.replace(/^and\s+/i, ""))).filter(Boolean).map((x) => colourDe(x));
  colours = listDe(parts);
  const y = year(p);
  const hw = HARDWARE.find(([re]) => re.test(n));
  const label = c ? c[1] : "Taschenanhänger";
  const name = clean(
    `${set ? `${set}er-Set ` : ""}${custom ? "Custom " : ""}${label}${size ? ` ${size}` : ""}${custom ? " mit Swarovski-Kristallen" : ""}${leathers.length ? `, ${leathers.join(" & ")}` : ""}${colours ? `, ${colours}` : ""}${hw ? `, ${hw[1]}` : ""}${y ? `, ${y}` : ""}`
  );
  const cond = conditionDe(p);
  const description = [
    para(`${set ? `Ein Set aus ${set} Hermès-Anhängern: ` : "Hermès "}${label}${size ? ` in Größe ${size}` : ""}${leathers.length ? ` aus ${listDe(leathers)}` : ""}${colours ? ` in ${colours}` : ""}${hw ? `, mit ${hw[2]}` : ""}`, y ? `Jahrgang ${y}` : ""),
    c ? c[2] : "Ein Hermès-Taschenanhänger setzt an Birkin oder Kelly einen persönlichen Akzent.",
    custom ? "Wichtig: Dieser Anhänger wurde nachträglich von Hand mit Swarovski-Kristallen besetzt. Der Anhänger selbst ist ein Original von Hermès, die Kristallverzierung stammt nicht von Hermès." : "",
    size ? "PM ist die kleine Größe, MM die mittlere und GM die große." : "",
    para(cond.line, accessories(spec(p, "Accompanied by")), "Vor dem Versand auf Echtheit geprüft und versichert verschickt"),
  ]
    .filter(Boolean)
    .join("\n\n");
  const short = `${cond.short}${y ? ` · ${y}` : ""}${leathers.length ? ` · ${leathers.join(" & ")}` : ""}. Echtheit geprüft, mit unserer Echtheitsgarantie und nach der finalen Prüfung versichert verschickt.`;
  return { name, description, shortDescription: short };
}
