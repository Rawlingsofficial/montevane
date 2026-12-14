import { clean, colourDe, listDe, miss, num, para, spec } from "./lib.mjs";
export { num };

// ---------- dial: "Pink Roman Diamond Dial" → { name: "Zifferblatt Rosa mit römischen Ziffern und Diamanten", text: "einem Zifferblatt in Rosa …" } ----------

const FINISH = [
  [/\bgrande tapisserie\b/i, "mit Grande-Tapisserie-Muster"],
  [/\bpetite tapisserie\b/i, "mit Petite-Tapisserie-Muster"],
  [/\bmega tapisserie\b/i, "mit Méga-Tapisserie-Muster"],
  [/\btapisserie\b/i, "mit Tapisserie-Muster"],
  [/\bsunburst\b/i, "mit Sonnenschliff"],
  [/\bguilloche\b/i, "guillochiert"],
  [/\blacquered\b/i, "lackiert"],
  [/\benamel\b/i, "emailliert"],
  [/\bopaline\b/i, "opalin"],
  [/\bombre\b/i, "mit Farbverlauf"],
  [/\bhoneycomb motif\b/i, "mit Wabenmuster"],
  [/\bpalm motif\b/i, "mit Palmenmotiv"],
  [/\bfloral( motif)?\b/i, "mit Blumenmotiv"],
  [/\bwave\b/i, "mit Wellenmuster"],
  [/\bflutted motif\b/i, "mit Riffelmuster"],
  [/\bskull motif\b/i, "mit Totenkopfmotiv"],
  [/\bmotif\b/i, "mit Motiv"],
  [/\bsandblasted\b/i, "sandgestrahlt"],
  [/\bwhitened\b/i, "geweißt"],
  [/\bluminescent\b/i, "nachleuchtend"],
];

const MARKERS = [
  [/\bbaguette index\b/i, "Baguette-Indizes"],
  [/\bbaguette\b/i, "Baguette-Steinen"],
  [/\bindex\b/i, "Indizes"],
  [/\broman( numerals)?( vi( xi)?)?\b/i, "römischen Ziffern"],
  [/\barabic( numerals| language)?\b/i, "arabischen Ziffern"],
];

const STONES = [
  [/\bsapphire\b/i, "Saphiren"],
  [/\bruby\b/i, "Rubinen"],
  [/\bdiamonds?\b/i, "Diamanten"],
];

const SPECIAL = [
  [/\bskeleton\b/i, "skelettiert"],
  [/\bopenworked\b/i, "durchbrochen"],
  [/\btransparent\b/i, "transparent"],
  [/\bpav[eé]\b/i, "pavé"],
];

const MATERIAL_WORDS = [
  [/\bmother[ -]of[ -]pearl\b|\bmop\b/i, "Perlmutt"],
  [/\btahitian\b/i, "Tahiti-"],
  [/\bmeteorite\b/i, "Meteorit"],
  [/\baventurine\b/i, "Aventurin"],
  [/\bonyx\b/i, "Onyx"],
  [/\bjade\b/i, "Jade"],
  [/\bcarnelian\b/i, "Karneol"],
  [/\beisenkiesel\b/i, "Eisenkiesel"],
  [/\bwimbledon slate( grey)?\b/i, "Wimbledon (Schiefergrau mit grünen Akzenten)"],
  [/\bsundust\b/i, "Sundust"],
];

export function dial(seg) {
  let s = clean(seg).replace(/\bdial\b/i, "").trim();
  const special = SPECIAL.filter(([re]) => re.test(s)).map(([, de]) => de);
  SPECIAL.forEach(([re]) => (s = s.replace(re, " ")));
  const finish = FINISH.filter(([re]) => re.test(s)).map(([, de]) => de);
  FINISH.forEach(([re]) => (s = s.replace(re, " ")));
  const markers = [];
  for (const [re, de] of MARKERS) if (re.test(s)) { markers.push(de); s = s.replace(re, " "); }
  const stones = [];
  for (const [re, de] of STONES) if (re.test(s)) { stones.push(de); s = s.replace(re, " "); }
  const mats = [];
  for (const [re, de] of MATERIAL_WORDS) if (re.test(s)) { mats.push(de); s = s.replace(re, " "); }
  s = s.replace(/\b(wg-diamonds|white gold & diamonds|crystal sand|exotic|buckley|carousel|gold-toned|gilt|rose-gilt|rose gilt-)\b/gi, (m) => {
    miss("dial-word", m);
    return " ";
  });
  const colour = clean(s) ? colourDe(clean(s)) : "";
  if (clean(s) && colour === clean(s) && !/^[A-ZÄÖÜ]/.test(colour)) miss("dial-colour", s);

  const extras = [...markers, ...stones];
  const withPart = extras.length ? ` mit ${listDe(extras)}` : "";
  const base = [colour, ...mats].filter(Boolean).join(" ");
  const adj = [...special, ...finish.filter((f) => !f.startsWith("mit "))];
  const withFinish = finish.filter((f) => f.startsWith("mit "));
  const finishPart = withFinish.length ? ` ${withFinish.join(" ")}` : "";

  // Name form (no declension): "Zifferblatt Blau, guillochiert, mit Indizes"
  const name = base
    ? clean(`Zifferblatt ${base}${adj.length ? `, ${adj.join(", ")}` : ""}${finishPart}${withPart}`)
    : clean(`${adj.length ? `${adj.map((a) => (a === "pavé" ? "Pavé-" : `${a}es `)).join("").replace(/es (?=\S+es )/g, "es, ")}` : ""}Zifferblatt${finishPart}${withPart}`).replace("Pavé- Zifferblatt", "Pavé-Zifferblatt");
  // Sentence form: "ein Zifferblatt in Blau (guillochiert) mit Indizes"
  const adjDecl = adj.map((a) => (a === "pavé" ? "mit Diamanten ausgefasstes" : `${a}es`));
  const text = clean(`ein ${adjDecl.length ? `${adjDecl.join(", ")} ` : ""}Zifferblatt${base ? ` in ${base}` : ""}${finishPart}${withPart}`);
  return { name, text };
}

// ---------- case / bracelet materials ----------

const MATERIAL = [
  [/\boystersteel\b/i, "Oystersteel"],
  [/\bstainless steel\b|\bsteel\b/i, "Edelstahl"],
  [/\b18k yellow gold\b|\byellow gold\b/i, "18 Karat Gelbgold"],
  [/\b18k (rose|pink|red|everose) gold\b|\b(rose|pink|everose) gold\b|\bfull rose gold\b/i, "18 Karat Roségold"],
  [/\b18k white gold\b|\bwhite gold\b/i, "18 Karat Weißgold"],
  [/\bsedna gold\b/i, "Sedna-Gold"],
  [/\bmoonshine gold\b/i, "Moonshine-Gold"],
  [/\bking gold\b/i, "King Gold"],
  [/\bmagic gold\b/i, "Magic Gold"],
  [/\b18k gold\b|\bgold\b/i, "18 Karat Gold"],
  [/\bplatinum\b/i, "Platin"],
  [/\brlx titanium\b/i, "RLX-Titan"],
  [/\btitanium\b/i, "Titan"],
  [/\btantalum\b/i, "Tantal"],
  [/\bbronze\b/i, "Bronze"],
  [/\bsapphire crystal\b/i, "Saphirglas"],
  [/\bsapphires?\b/i, "Saphire"],
  [/\bceramic\b/i, "Keramik"],
  [/\bntpt carbon\b|\bcarbon tpt\b|\bcarbon\b/i, "Carbon"],
  [/\bquartz tpt\b/i, "Quarz-TPT"],
  [/\brubber\b/i, "Kautschuk"],
  [/\bdiamonds?\b/i, "Diamanten"],
  [/\baluminu?m\b/i, "Aluminium"],
  [/\bleather\b/i, "Leder"],
];

export function material(seg) {
  const s = clean(seg);
  const parts = s.split(/\s*(?:&|\band\b|\/)\s*/i);
  const out = parts.map((p) => {
    const colourFirst = /^(green|blue|black|white|brown|grey|red)\s+(ceramic|rubber|leather)$/i.exec(p);
    if (colourFirst) return `${material(colourFirst[2])} in ${colourDe(colourFirst[1])}`;
    for (const [re, de] of MATERIAL) if (re.test(p)) return de;
    miss("material", p);
    return p;
  });
  return out.join(" & ");
}

// ---------- brands ----------

const BRAND = {
  rolex: "Rolex steht seit über hundert Jahren für robuste, präzise Armbanduhren. Jede Uhr wird in Genf gefertigt, das Werk mit dem Chronometer-Zertifikat geprüft. Bei vielen Modellen sind die Wartelisten beim Konzessionär lang – deshalb ist der Markt für neue und gebrauchte Rolex so gefragt.",
  "audemars-piguet": "Audemars Piguet ist eine der ältesten Uhrenmanufakturen der Schweiz und bis heute in Familienbesitz. Die Uhren entstehen in Le Brassus im Vallée de Joux, mit viel Handarbeit bei Finish und Werk.",
  "patek-philippe": "Patek Philippe gilt für viele Sammler als die angesehenste Uhrenmanufaktur der Welt. Die Genfer Marke fertigt in kleinen Stückzahlen, jedes Werk trägt das Patek-Philippe-Siegel für höchste Qualität.",
  "richard-mille": "Richard Mille baut seit 2001 technisch radikale Uhren aus Hightech-Materialien wie Carbon, Titan und Keramik. Die Gehäuse sind leicht, die Werke skelettiert – und die Stückzahlen sehr klein.",
  "fp-journe": "F.P. Journe ist eine unabhängige Genfer Manufaktur. François-Paul Journe entwirft jedes Werk selbst, gefertigt wird in kleinen Serien mit Werken aus Roségold. Unter Sammlern zählen seine Uhren zu den begehrtesten überhaupt.",
  cartier: "Cartier prägt seit über hundert Jahren das Design der Armbanduhr. Formen wie Santos, Tank oder Panthère sind Klassiker, die man sofort erkennt.",
  "vacheron-constantin": "Vacheron Constantin fertigt seit 1755 ohne Unterbrechung Uhren und ist damit die älteste Manufaktur der Welt. Die Genfer Marke steht für feines Finish und klassische Eleganz.",
  "franck-muller": "Franck Muller ist bekannt für die geschwungene Tonneau-Form und große, ausdrucksstarke Ziffern. Die Uhren entstehen in Genthod bei Genf.",
  hublot: "Hublot verbindet seit 1980 edle Materialien mit Kautschuk – die „Art of Fusion“. Die Big Bang machte die Marke weltweit bekannt.",
  breitling: "Breitling baut seit 1884 Instrumente für Piloten und Taucher. Chronographen wie der Navitimer gehören zu den bekanntesten Fliegeruhren der Welt.",
  tudor: "Tudor wurde von Hans Wilsdorf gegründet, dem Gründer von Rolex. Die Marke steht für robuste, sportliche Uhren mit Manufakturwerk zu einem fairen Preis.",
  panerai: "Panerai entwickelte ursprünglich Instrumente für die italienische Marine. Die großen Gehäuse und die gut lesbaren Zifferblätter sind bis heute das Markenzeichen.",
  omega: "Omega ist eine der traditionsreichsten Schweizer Marken. Die Speedmaster war die erste Uhr auf dem Mond, die Seamaster ist eine der bekanntesten Taucheruhren.",
  "jacob-co": "Jacob & Co. aus New York ist bekannt für spektakuläre Komplikationen und reich mit Edelsteinen besetzte Uhren.",
  "grand-seiko": "Grand Seiko ist die Luxuslinie von Seiko. Die Uhren sind bekannt für ihr außergewöhnlich feines Finish und präzise Werke aus eigener Fertigung.",
  "jaeger-lecoultre": "Jaeger-LeCoultre aus dem Vallée de Joux hat über 1.200 eigene Kaliber entwickelt. Die Reverso ist einer der großen Designklassiker.",
  "a-lange-sohne": "A. Lange & Söhne aus Glashütte in Sachsen steht für deutsche Uhrmacherkunst auf höchstem Niveau. Jedes Werk wird zweimal montiert und von Hand graviert.",
  chanel: "Chanel bringt mit Uhren wie der J12 die Handschrift des Pariser Modehauses ans Handgelenk.",
  "girard-perregaux": "Girard-Perregaux aus La Chaux-de-Fonds ist berühmt für die Tourbillon-Uhr mit drei Goldbrücken.",
  iwc: "IWC Schaffhausen ist die einzige große Uhrenmanufaktur der Nordostschweiz – bekannt für Fliegeruhren und die Portugieser.",
  bvlgari: "Bulgari verbindet italienisches Schmuckdesign mit Schweizer Uhrmacherei; die Octo Finissimo hält mehrere Rekorde für flache Uhren.",
  blancpain: "Blancpain ist eine der ältesten Uhrenmarken der Welt. Die Fifty Fathoms gilt als eine der ersten modernen Taucheruhren.",
  "ulysse-nardin": "Ulysse Nardin begann mit Marinechronometern und ist heute für innovative Werke und Materialien bekannt.",
  breguet: "Breguet geht auf Abraham-Louis Breguet zurück, den Erfinder des Tourbillons. Guillochierte Zifferblätter und blaue Zeiger sind typisch für die Marke.",
  chopard: "Chopard aus Genf verbindet Uhrmacherei und Schmuck; die Happy Diamonds und die Alpine Eagle gehören zu den bekanntesten Linien.",
  "gerald-charles": "Gerald Charles wurde von Gérald Genta gegründet, dem Designer von Royal Oak und Nautilus. Die Uhren sind an ihrer markanten Gehäuseform zu erkennen.",
  "roger-dubuis": "Roger Dubuis aus Genf ist bekannt für skelettierte Werke und das Genfer Siegel auf vielen Kalibern.",
  "de-bethune": "De Bethune ist eine kleine, unabhängige Manufaktur mit futuristischem Design und eigenen Erfindungen.",
};

export const brandPara = (slug, brandName) => {
  if (BRAND[slug]) return BRAND[slug];
  miss("brand", slug);
  return `${brandName} gehört zu den angesehenen Uhrenmarken, die wir für unsere Kunden suchen und prüfen.`;
};

// ---------- model families ----------

const MODEL = [
  [/daytona/i, "Die Cosmograph Daytona ist der Chronograph von Rolex und eine der gefragtesten Uhren überhaupt. Die Tachymeterskala auf der Lünette misst Geschwindigkeiten, die drei Hilfszifferblätter zeigen gestoppte Sekunden, Minuten und Stunden."],
  [/lady[- ]?datejust|datejust/i, "Die Datejust ist der Klassiker unter den Rolex-Uhren: elegant genug fürs Büro, robust genug für jeden Tag. Typisch sind das Datum bei 3 Uhr mit der Zykloplupe und die vielen Kombinationen aus Größe, Zifferblatt und Lünette."],
  [/day[- ]?date|president/i, "Die Day-Date zeigt Wochentag und Datum ausgeschrieben an und wird nur in Edelmetall gefertigt. Wegen des President-Bands gilt sie seit Jahrzehnten als Uhr von Staatschefs und Unternehmern."],
  [/gmt[- ]?master/i, "Die GMT-Master II zeigt eine zweite Zeitzone an – ideal für alle, die viel reisen. Die zweifarbige Lünette trennt Tag und Nacht, Kombinationen wie „Pepsi“, „Batman“ oder „Sprite“ haben eigene Spitznamen."],
  [/submariner/i, "Die Submariner ist die Taucheruhr schlechthin: wasserdicht bis 300 Meter, mit einseitig drehbarer Lünette und gut lesbarem Zifferblatt. Seit 1953 hat sich ihr Design kaum verändert."],
  [/sky[- ]?dweller/i, "Die Sky-Dweller ist eine der kompliziertesten Rolex-Uhren: zweite Zeitzone und Jahreskalender, bedient über die drehbare Ring-Command-Lünette."],
  [/yacht[- ]?master ii/i, "Die Yacht-Master II ist für Segelregatten gebaut. Ihre programmierbare Countdown-Funktion zählt die Minuten bis zum Start."],
  [/yacht[- ]?master/i, "Die Yacht-Master verbindet Sportlichkeit mit Edelmetall – eine elegante Segleruhr mit drehbarer Lünette."],
  [/oyster perpetual/i, "Die Oyster Perpetual ist die reinste Form der Rolex: Stunden, Minuten, Sekunden, sonst nichts. Bekannt ist sie heute vor allem für ihre farbigen Zifferblätter."],
  [/explorer/i, "Die Explorer wurde für Expeditionen entwickelt – schlicht, robust und sehr gut ablesbar."],
  [/land[- ]?dweller/i, "Die Land-Dweller ist die neueste Linie von Rolex, mit flachem Gehäuse, integriertem Band und Wabenmuster auf dem Zifferblatt."],
  [/air[- ]?king/i, "Die Air-King erinnert an die Pioniere der Luftfahrt und hat ein markantes Zifferblatt mit großen Minutenziffern."],
  [/sea[- ]?dweller|deepsea/i, "Die Sea-Dweller ist die Profi-Taucheruhr von Rolex mit Heliumventil für Sättigungstaucher."],
  [/pearlmaster/i, "Die Pearlmaster ist die Schmuckuhr von Rolex – nur in Edelmetall und oft mit Edelsteinen besetzt."],
  [/1908|cellini/i, "Die Perpetual 1908 und die Cellini-Linie sind die klassischen Dresswatches von Rolex – flach und elegant."],
  [/royal oak offshore|^offshore/i, "Die Royal Oak Offshore ist die größere, sportlichere Schwester der Royal Oak – mit kräftigem Gehäuse und Chronograph."],
  [/royal oak concept/i, "Die Royal Oak Concept ist das Experimentierfeld von Audemars Piguet, mit avantgardistischem Design und komplexen Werken."],
  [/royal oak/i, "Die Royal Oak von Gérald Genta war 1972 die erste Luxus-Sportuhr aus Stahl. Achteckige Lünette mit sichtbaren Schrauben, integriertes Band und das Tapisserie-Zifferblatt machen sie unverwechselbar."],
  [/code 11/i, "Die Code 11.59 ist die moderne Linie von Audemars Piguet, mit rundem Gehäuse und achteckigem Mittelteil."],
  [/millenary/i, "Die Millenary hat ein ovales Gehäuse und ein dezentrales Zifferblatt, durch das man ins Werk schaut."],
  [/nautilus/i, "Die Nautilus, ebenfalls von Gérald Genta entworfen, ist die gefragteste Uhr von Patek Philippe. Typisch sind das Bullaugen-Gehäuse und das horizontal geprägte Zifferblatt."],
  [/aquanaut/i, "Die Aquanaut ist die jüngere, lässigere Sportuhr von Patek Philippe – mit Tropical-Band und Karomuster auf dem Zifferblatt."],
  [/calatrava/i, "Die Calatrava ist der Inbegriff der klassischen, runden Dresswatch – schlicht, flach und zeitlos."],
  [/grand complications/i, "Die Grand Complications vereinen die höchsten Uhrmacherkünste von Patek Philippe: ewiger Kalender, Minutenrepetition oder Tourbillon."],
  [/complications/i, "Die Complications-Linie bietet nützliche Zusatzfunktionen wie Jahreskalender, Weltzeit oder Chronograph."],
  [/twenty[~ -]?4/i, "Die Twenty~4 ist die Damenuhr von Patek Philippe – gemacht, um sie 24 Stunden am Tag zu tragen."],
  [/gondolo/i, "Die Gondolo steht für die eckigen Art-déco-Formen bei Patek Philippe."],
  [/golden ellipse/i, "Die Golden Ellipse folgt dem Goldenen Schnitt und ist seit 1968 eine Ikone des Uhrendesigns."],
  [/cubitus/i, "Die Cubitus ist die jüngste Sportlinie von Patek Philippe, mit quadratischem Gehäuse."],
  [/\brm\b|rm ?\d/i, "Jede Richard Mille ist eine Mischung aus Rennwagen-Technik und Uhrmacherei: Tonneau-Gehäuse, skelettiertes Werk und eine Leichtigkeit, die man sofort spürt."],
  [/chronom[eè]tre bleu/i, "Der Chronomètre Bleu ist das Einstiegsmodell von F.P. Journe – berühmt für das tiefblaue Zifferblatt und das Gehäuse aus Tantal."],
  [/octa/i, "Die Octa-Linie baut auf einem Automatikkaliber mit langer Gangreserve auf; je nach Modell mit Mondphase, Großdatum oder Kalender."],
  [/tourbillon souverain/i, "Das Tourbillon Souverain verbindet ein Tourbillon mit einem Remontoir d’égalité für gleichmäßige Kraft – eine der großen Komplikationen von F.P. Journe."],
  [/[ée]l[ée]gante/i, "Die Élégante ist eine elektromechanische Uhr, die in den Ruhemodus geht, wenn sie nicht getragen wird – und danach die Zeit selbst wieder einstellt."],
  [/r[ée]sonance/i, "Die Chronomètre à Résonance nutzt zwei Unruhen, die sich gegenseitig stabilisieren – eine der berühmtesten Erfindungen von François-Paul Journe."],
  [/centigraphe/i, "Der Centigraphe misst Zeiten auf die Hundertstelsekunde genau."],
  [/linesport/i, "Die LineSport ist die sportliche Linie von F.P. Journe mit leichtem Aluminiumgehäuse."],
  [/santos/i, "Die Santos de Cartier entstand 1904 für den Flugpionier Alberto Santos-Dumont und gilt als eine der ersten Armbanduhren für Männer. Quadratisches Gehäuse, sichtbare Schrauben und das QuickSwitch-Band machen sie alltagstauglich."],
  [/tank/i, "Die Tank von 1917 ist von der Draufsicht eines Panzers inspiriert und bis heute einer der großen Klassiker von Cartier."],
  [/ballon bleu/i, "Die Ballon Bleu hat ein rundes, gewölbtes Gehäuse und eine von einem blauen Cabochon geschützte Krone."],
  [/pasha/i, "Die Pasha wurde für den Pascha von Marrakesch entworfen; typisch ist die Kronenschutzkappe mit Kette."],
  [/panth[eè]re/i, "Die Panthère hat ein geschmeidiges Gliederband, das wie Schmuck am Handgelenk liegt."],
  [/baignoire/i, "Die Baignoire hat die ovale Form einer Badewanne – eine elegante, kleine Damenuhr."],
  [/crash/i, "Die Crash ist mit ihrer verzerrten Form eine der ungewöhnlichsten und begehrtesten Uhren von Cartier."],
  [/overseas/i, "Die Overseas ist die Sportuhr von Vacheron Constantin, mit Malteserkreuz-Lünette und schnell wechselbaren Bändern."],
  [/patrimony/i, "Die Patrimony ist die schlichte, runde Dresswatch von Vacheron Constantin."],
  [/traditionnelle/i, "Die Traditionnelle zeigt die klassische Uhrmacherei von Vacheron Constantin mit feinen Komplikationen."],
  [/vanguard/i, "Die Vanguard ist die sportliche Linie von Franck Muller mit großer Tonneau-Form."],
  [/curvex|cintr[ée]e/i, "Die Cintrée Curvex ist die klassische, geschwungene Tonneau-Uhr von Franck Muller."],
  [/long island/i, "Die Long Island hat ein rechteckiges Art-déco-Gehäuse."],
  [/big bang/i, "Die Big Bang ist die bekannteste Uhr von Hublot: großes Gehäuse, Kautschukband und mehrteiliger Aufbau."],
  [/classic fusion/i, "Die Classic Fusion ist die schlichtere, elegantere Linie von Hublot."],
  [/navitimer/i, "Der Navitimer ist die berühmte Fliegeruhr von Breitling, mit Rechenschieber auf der Lünette."],
  [/chronomat/i, "Der Chronomat ist der sportliche Chronograph von Breitling mit Rouleaux-Band."],
  [/black bay/i, "Die Black Bay ist die erfolgreichste Linie von Tudor, inspiriert von den Taucheruhren der 1950er Jahre."],
  [/speedmaster/i, "Die Speedmaster „Moonwatch“ war 1969 bei der ersten Mondlandung dabei und ist bis heute der berühmteste Chronograph der Welt."],
  [/seamaster/i, "Die Seamaster ist die Taucheruhr von Omega – robust und wasserdicht."],
  [/luminor/i, "Die Luminor hat den typischen Kronenschutzbügel von Panerai und leuchtende Zifferblätter."],
  [/radiomir/i, "Die Radiomir ist das historische Modell von Panerai mit kissenförmigem Gehäuse und Drahtbandanstößen."],
  [/reverso/i, "Die Reverso hat ein Wendegehäuse, das ursprünglich das Glas beim Polospielen schützen sollte."],
  [/j12/i, "Die J12 von Chanel ist aus hochglänzender Keramik gefertigt."],
];

export function modelPara(text) {
  for (const [re, de] of MODEL) if (re.test(text)) return de;
  return "";
}

// ---------- spec sentences (full spec sheets) ----------

const MOVEMENT = { automatic: "einem Automatikwerk", manual: "einem Handaufzugswerk", quartz: "einem Quarzwerk" };

export function specPara(p) {
  const out = [];
  const mv = spec(p, "Movement").toLowerCase() || clean(p.facets?.movement_type).toLowerCase();
  if (MOVEMENT[mv]) out.push(`Angetrieben wird die Uhr von ${MOVEMENT[mv]}`);
  const fn = spec(p, "Functions");
  if (/date/i.test(fn)) out.push("Sie zeigt Stunden, Minuten, Sekunden und das Datum");
  else if (/hms/i.test(fn)) out.push("Sie zeigt Stunden, Minuten und Sekunden");
  const crystal = spec(p, "Crystal");
  if (/sapphire/i.test(crystal)) out.push("Das Glas ist aus kratzfestem Saphir");
  const wr = spec(p, "Water Resistance");
  if (wr) out.push(`Wasserdicht bis ${wr.replace(/\s*m$/i, " m")}`);
  const bezel = spec(p, "Bezel Material");
  const bezelType = spec(p, "Bezel Type");
  if (bezel || bezelType) {
    const t = { Fluted: "geriffelte", Smooth: "glatte", Tachymeter: "Tachymeter-", Diamond: "diamantbesetzte", Rotating: "drehbare", "Unidirectional Rotating": "einseitig drehbare", "Bidirectional Rotating": "beidseitig drehbare" }[bezelType];
    const m = bezel ? material(bezel) : "";
    if (t && m) out.push(`Die ${t}${t.endsWith("-") ? "" : " "}Lünette ist aus ${m}`.replace("- ", "-").replace("Tachymeter-Lünette", "Tachymeter-Lünette"));
    else if (m) out.push(`Die Lünette ist aus ${m}`);
  }
  const strap = spec(p, "Bracelet/Strap");
  const clasp = spec(p, "Clasp Type");
  if (strap) {
    const s = { Leather: "einem Lederband", Rubber: "einem Kautschukband", Oyster: "dem Oyster-Band", Jubilee: "dem Jubilé-Band", President: "dem President-Band", Oysterflex: "dem Oysterflex-Band", Bracelet: "einem Metallband", Integrated: "einem integrierten Band", Alligator: "einem Alligatorlederband", Fabric: "einem Textilband" }[strap];
    const metalStrap = !s && /(steel|gold|titanium|platinum|ceramic)/i.test(strap) ? `einem Metallband aus ${material(strap)}` : "";
    if (s || metalStrap) out.push(`Getragen wird sie an ${s || metalStrap}${clasp ? `${/fold/i.test(clasp) ? " mit Faltschließe" : /buckle|tang/i.test(clasp) ? " mit Dornschließe" : /deploy/i.test(clasp) ? " mit Faltschließe" : ""}` : ""}`);
    if (!s && !metalStrap) miss("strap", strap);
  }
  return para(...out);
}

export function boxPapers(p) {
  const box = spec(p, "Box");
  const papers = spec(p, "Papers");
  const yes = (v) => /original|yes|included/i.test(v);
  if (yes(box) && yes(papers)) return "Lieferumfang: Originalbox und Papiere.";
  if (yes(box)) return "Lieferumfang: Originalbox.";
  if (yes(papers)) return "Lieferumfang: Originalpapiere.";
  return "";
}

// ---------- extra name segments (bracelet, bezel, complications, editions) ----------

const SEG = [
  [/^diamond presidential bracelet$/i, "President-Band mit Diamanten", "band"],
  [/^diamond bracelet$/i, "Band mit Diamanten", "band"],
  [/^alligator bracelet$/i, "Alligatorlederband", "band"],
  [/^yellow bracelet$/i, "gelbes Band", "band"],
  [/^jubill?ie bracelet$/i, "Jubilé-Band", "band"],
  [/^flat jubilee( bracelet)?$/i, "flaches Jubilé-Band", "band"],
  [/^jubilee( bracelet)?$/i, "Jubilé-Band", "band"],
  [/^oysterflex( bracelet)?$/i, "Oysterflex-Band", "band"],
  [/^oyster( bracelet)?$/i, "Oyster-Band", "band"],
  [/^president(ial|al)?( bracelet)?$/i, "President-Band", "band"],
  [/^pearlmaster bracelet$/i, "Pearlmaster-Band", "band"],
  [/^baguette diamond bezel$/i, "Lünette mit Baguette-Diamanten", "bezel"],
  [/^diamond bezel$/i, "Diamantlünette", "bezel"],
  [/^diamond baguette bezel$/i, "Lünette mit Baguette-Diamanten", "bezel"],
  [/^tsavorite bezel$/i, "Lünette mit Tsavoriten", "bezel"],
  [/^ascher cut bezel$/i, "Lünette mit Steinen im Asscherschliff", "bezel"],
  [/^diamond baguette case$/i, "Gehäuse mit Baguette-Diamanten", "bezel"],
  [/^ruby bezel$/i, "Rubinlünette", "bezel"],
  [/^rainbow( bezel)?$/i, "Rainbow-Lünette", "bezel"],
  [/^diamond set$/i, "diamantbesetzt", "fn"],
  [/^perpetual calendar chronograph$/i, "Chronograph mit ewigem Kalender", "fn"],
  [/^perpetual calendar$/i, "ewiger Kalender", "fn"],
  [/^annual calendar$/i, "Jahreskalender", "fn"],
  [/^flyback chronograph$/i, "Flyback-Chronograph", "fn"],
  [/^tourbillon chronograph$/i, "Tourbillon-Chronograph", "fn"],
  [/^chronograph$/i, "Chronograph", "fn"],
  [/^flying tourbillon gmt$/i, "fliegendes Tourbillon mit GMT", "fn"],
  [/^flying tourbillon$/i, "fliegendes Tourbillon", "fn"],
  [/^tourbillon$/i, "Tourbillon", "fn"],
  [/^world ?time$/i, "Weltzeit", "fn"],
  [/^(dual time( zone)?|travel time( complication)?)$/i, "zweite Zeitzone", "fn"],
  [/^spring drive gmt$/i, "Spring Drive GMT", "fn"],
  [/^gmt$/i, "GMT", "fn"],
  [/^moon ?phase$/i, "Mondphase", "fn"],
  [/^celestial moon age$/i, "Mondalter-Anzeige", "fn"],
  [/^double balance wheel$/i, "Doppelunruh", "fn"],
  [/^(extra[- ]?thin|extra flat|ultra thin)$/i, "extraflach", "fn"],
  [/^selfwinding$/i, "Automatik", "fn"],
  [/^diver$/i, "Taucheruhr", "fn"],
  [/^open case ?back$/i, "Glasboden", "fn"],
  [/^openworked$/i, "durchbrochen", "fn"],
  [/^mercedes hands$/i, "Mercedes-Zeiger", "fn"],
  [/^diamond vi and ix$/i, "Diamanten bei VI und IX", "fn"],
  [/^diamond vi$/i, "Diamant bei VI", "fn"],
  [/^tiffany stamp$/i, "Tiffany-Signatur auf dem Zifferblatt", "fn"],
  [/^quartz tpt$/i, "Quarz-TPT", "fn"],
  [/^50th anniversary$/i, "50-Jahre-Jubiläum", "ed"],
  [/^limited (?:to|edition of) (\d+) ?(?:pcs)?$/i, "limitiert auf $1 Stück", "ed"],
  [/^limited edition$/i, "Limited Edition", "ed"],
  [/^small seconds$/i, "kleine Sekunde", "fn"],
  [/^grande date$/i, "Großdatum", "fn"],
  [/^dual time power reserve$/i, "zweite Zeitzone und Gangreserve", "fn"],
  [/^power reserve$/i, "Gangreserve", "fn"],
  [/^double display$/i, "doppelte Anzeige", "fn"],
  [/^aluminu?m$/i, "Aluminium", "fn"],
  [/^stainless eel$/i, "Edelstahl", "fn"],
  [/^vintage$/i, "Vintage", "ed"],
];

/** Translate a non-dial, non-material name segment; quotes become „…“. */
export function segment(raw) {
  let s = clean(raw);
  let quoted = "";
  const q = /["“]([^"”]+)["”]\s*(.*)$/.exec(s);
  if (q) {
    quoted = `„${q[1]}“`;
    s = clean(q[2]);
    if (!s) return { text: quoted, kind: "nick" };
  }
  for (const [re, de, kind] of SEG) {
    if (re.test(s)) return { text: clean(`${quoted} ${s.replace(re, de)}`), kind };
  }
  if (quoted) {
    const inner = segment(s);
    if (!inner) {
      miss("watch-seg", s);
      return { text: clean(`${quoted} ${s}`), kind: "fn" };
    }
    return { text: clean(`${quoted}${inner.kind === "fn" && /^[A-ZÄÖÜ]/.test(inner.text) ? "-" : " "}${inner.text}`), kind: inner.kind };
  }
  return null;
}
