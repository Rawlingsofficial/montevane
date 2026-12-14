// German product copy for every published product, written into i18n.de
// (name, description, shortDescription). Search titles / descriptions /
// focus keywords already set by hand are kept; so are hand-written names and
// descriptions unless --overwrite is given.
//
//   node --env-file=.env.local scripts/de-copy/run.mjs --sample 3        # preview per category
//   node --env-file=.env.local scripts/de-copy/run.mjs --sku MV-H124     # preview one product
//   node --env-file=.env.local scripts/de-copy/run.mjs --write           # backup + write all
import fs from "node:fs";
import pg from "pg";

import { bag, charm, scarf, twilly } from "./hermes.mjs";
import { unknown } from "./lib.mjs";
import { jewelry, organizer, watch } from "./other.mjs";

const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const val = (f) => (args.includes(f) ? args[args.indexOf(f) + 1] : null);

function generate(p) {
  switch (p.category_slug) {
    case "watches":
      return watch(p);
    case "jewelry":
      return jewelry(p);
    case "birkin-bags":
    case "kelly-bags":
      return bag(p);
    case "twilly-scarves":
      return twilly(p);
    case "scarves-shawls":
      return scarf(p);
    case "bag-charms":
      return charm(p);
    case "bag-organizers":
      return organizer(p);
    default:
      return null;
  }
}

const c = new pg.Client({ connectionString: process.env.DATABASE_URL });
await c.connect();
const { rows } = await c.query(`
  select p.id, p.sku, p.name, p.category_slug, p.brand_slug, b.name as brand_name, p.condition, p.color, p.materials, p.dimensions,
         p.facets, p.specs, p.description, p.i18n, p.availability_status
  from products p left join brands b on b.slug = p.brand_slug
  where p.status = 'published'`);
const products = rows.map((r) => ({ ...r, brandSlug: r.brand_slug, brandName: r.brand_name ?? r.brand_slug }));

const out = [];
for (const p of products) {
  const g = generate(p);
  if (!g) {
    out.push({ p, g: null });
    continue;
  }
  out.push({ p, g });
}

const sku = val("--sku");
const sample = val("--sample");
if (sku) {
  for (const { p, g } of out.filter((x) => sku.split(",").includes(x.p.sku))) console.log(`\n### ${p.sku} | ${p.name}\nNAME: ${g?.name}\nSHORT: ${g?.shortDescription}\n\n${g?.description}\n`);
} else if (sample) {
  const byCat = {};
  for (const x of out) (byCat[x.p.category_slug] ??= []).push(x);
  for (const [cat, xs] of Object.entries(byCat)) {
    const pick = xs.sort(() => Math.random() - 0.5).slice(0, Number(sample));
    for (const { p, g } of pick) console.log(`\n### [${cat}] ${p.sku} | ${p.name}\nNAME: ${g?.name}\nSHORT: ${g?.shortDescription}\n\n${g?.description}\n`);
  }
}

const failed = out.filter((x) => !x.g);
console.log(`\nGenerated ${out.length - failed.length} / ${out.length}. Failed: ${failed.map((x) => x.p.sku).join(", ") || "none"}`);
const unk = [...unknown.entries()].sort((a, b) => b[1] - a[1]);
console.log(`Unmapped terms (${unk.length}):`, unk.slice(0, 80).map(([k, v]) => `${k} (${v})`).join(" | "));

if (flag("--write")) {
  const stamp = new Date().toISOString().slice(0, 10);
  const file = `${process.env.HOME}/Documents/montevane-backups/i18n-${stamp}-${Date.now()}.json`;
  fs.writeFileSync(file, JSON.stringify(products.map((p) => ({ id: p.id, sku: p.sku, i18n: p.i18n }))));
  console.log("Backup:", file);
  // --overwrite-generated: replace texts this script wrote before, keep anything that was set by hand
  // before the first run (read from the earliest backup).
  const overwrite = flag("--overwrite");
  const handMade = new Map();
  const first = val("--keep-from");
  if (first) for (const r of JSON.parse(fs.readFileSync(first, "utf8"))) handMade.set(r.id, r.i18n?.de ?? {});
  // Batched: one UPDATE per 200 products (a round trip each), not one per product.
  const rowsDe = [];
  for (const { p, g } of out) {
    if (!g) continue;
    const de = { ...(p.i18n?.de ?? {}) };
    if (de.hand && !overwrite) continue; // hand-written (scripts/de-copy/hand-52.mjs): never regenerated
    const hand = handMade.get(p.id) ?? {};
    const regen = flag("--overwrite-generated");
    if (overwrite || !de.name || (regen && !hand.name)) de.name = g.name;
    if (overwrite || !de.description || (regen && !hand.description)) de.description = g.description;
    if (overwrite || !de.shortDescription || (regen && !hand.shortDescription)) de.shortDescription = g.shortDescription;
    rowsDe.push({ id: p.id, de });
  }
  await c.query("begin");
  for (let i = 0; i < rowsDe.length; i += 200) {
    await c.query(
      `update products p set i18n = jsonb_set(p.i18n, '{de}', x.de, true)
       from jsonb_to_recordset($1::jsonb) as x(id uuid, de jsonb) where p.id = x.id`,
      [JSON.stringify(rowsDe.slice(i, i + 200))]
    );
  }
  await c.query("commit");
  console.log("Written:", rowsDe.length);
}
await c.end();
