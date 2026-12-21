// GA4 report for montevane.com via the Analytics Data API. No dependencies.
//
//   node scripts/ga-report.mjs [start] [end] [--all] [--json]
//   start/end: YYYY-MM-DD or GA relative dates (default 28daysAgo → today)
//   --all:  include data-centre bots and our own visits (default: real visitors only)
//   --json: raw JSON instead of tables
//
// Auth: service-account key at ~/.config/montevane/ga-key.json (override with GA_KEY),
// property 564797291 (override with GA_PROPERTY_ID). The key must never enter the repo.
import { readFileSync } from "node:fs";
import { createSign } from "node:crypto";
import { homedir } from "node:os";

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("--")));
const [start = "28daysAgo", end = "today"] = args.filter((a) => !a.startsWith("--"));
const PROPERTY = process.env.GA_PROPERTY_ID || "564797291";
const KEY = JSON.parse(readFileSync(process.env.GA_KEY || `${homedir()}/.config/montevane/ga-key.json`, "utf8"));

// Cloud / crawler data-centre towns seen in our traffic, and our own country.
// Older data predates the in-site bot and staff filters (components/analytics/GoogleAnalytics.tsx).
const DATA_CENTRE_CITIES = ["Boardman", "Ashburn", "Council Bluffs", "Manassas", "Forest City", "Lulea", "Prineville", "The Dalles", "Quincy", "Altoona", "Papillion", "Clarksville", "Eemshaven", "Hamina"];
const OWN_COUNTRIES = ["Cameroon"];

const realOnly = !flags.has("--all");
const notIn = (fieldName, values) => ({ notExpression: { filter: { fieldName, inListFilter: { values } } } });
const REAL = { andGroup: { expressions: [notIn("city", DATA_CENTRE_CITIES), notIn("country", OWN_COUNTRIES)] } };

const b64 = (o) => Buffer.from(typeof o === "string" ? o : JSON.stringify(o)).toString("base64url");
async function token() {
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: KEY.client_email, scope: "https://www.googleapis.com/auth/analytics.readonly",
    aud: KEY.token_uri, iat: now, exp: now + 3600,
  })}`;
  const sig = createSign("RSA-SHA256").update(unsigned).sign(KEY.private_key, "base64url");
  const r = await fetch(KEY.token_uri, {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${sig}` }),
  });
  const j = await r.json();
  if (!j.access_token) throw new Error(`GA token: ${JSON.stringify(j)}`);
  return j.access_token;
}

const M = (...n) => n.map((name) => ({ name }));
const LEADS = ["generate_lead", "contact_click", "begin_inquiry", "join_waitlist", "sign_up", "add_to_wishlist"];
const reports = {
  overview: { metrics: M("activeUsers", "newUsers", "sessions", "engagedSessions", "engagementRate", "averageSessionDuration", "screenPageViews") },
  daily: { dimensions: M("date"), metrics: M("activeUsers", "sessions", "screenPageViews"), orderBys: [{ dimension: { dimensionName: "date" } }] },
  channels: { dimensions: M("sessionDefaultChannelGroup"), metrics: M("sessions", "activeUsers", "engagementRate") },
  sources: { dimensions: M("sessionSource", "sessionMedium"), metrics: M("sessions", "activeUsers", "engagementRate"), limit: 25 },
  social: {
    dimensions: M("sessionSource", "sessionMedium", "sessionCampaignName"), metrics: M("sessions", "activeUsers", "engagementRate"),
    filter: { filter: { fieldName: "sessionDefaultChannelGroup", inListFilter: { values: ["Organic Social", "Paid Social"] } } },
  },
  leads: {
    dimensions: M("eventName", "sessionSource", "pagePath"), metrics: M("eventCount"), limit: 50,
    filter: { filter: { fieldName: "eventName", inListFilter: { values: LEADS } } },
  },
  pages: { dimensions: M("pagePath"), metrics: M("screenPageViews", "activeUsers", "userEngagementDuration"), limit: 30 },
  landing: { dimensions: M("landingPage"), metrics: M("sessions", "engagementRate"), limit: 20 },
  countries: { dimensions: M("country"), metrics: M("activeUsers", "sessions", "engagementRate"), limit: 20 },
  cities: { dimensions: M("city", "country"), metrics: M("activeUsers", "sessions"), limit: 20 },
  devices: { dimensions: M("deviceCategory"), metrics: M("activeUsers", "sessions", "engagementRate") },
  newReturning: { dimensions: M("newVsReturning"), metrics: M("activeUsers", "sessions") },
};

const t = await token();
const out = { property: PROPERTY, range: { start, end }, realOnly };
for (const [name, { filter, ...body }] of Object.entries(reports)) {
  const exprs = [filter, realOnly && REAL].filter(Boolean);
  const dimensionFilter = exprs.length > 1 ? { andGroup: { expressions: exprs } } : exprs[0];
  const r = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${PROPERTY}:runReport`, {
    method: "POST", headers: { authorization: `Bearer ${t}`, "content-type": "application/json" },
    body: JSON.stringify({ dateRanges: [{ startDate: start, endDate: end }], ...body, ...(dimensionFilter && { dimensionFilter }) }),
  });
  const j = await r.json();
  if (j.error) { out[name] = { error: j.error.message }; continue; }
  const dh = (j.dimensionHeaders || []).map((h) => h.name), mh = j.metricHeaders.map((h) => h.name);
  out[name] = (j.rows || []).map((row) => Object.fromEntries([
    ...(row.dimensionValues?.map((v, i) => [dh[i], v.value]) ?? []),
    ...row.metricValues.map((v, i) => [mh[i], +(+v.value).toFixed(3)]),
  ]));
}

if (flags.has("--json")) console.log(JSON.stringify(out, null, 1));
else {
  console.log(`GA4 ${PROPERTY} · ${start} → ${end} · ${realOnly ? "real visitors only (no data centres, no own visits)" : "all traffic"}`);
  for (const [name, rows] of Object.entries(out)) {
    if (!Array.isArray(rows) && !rows?.error) continue;
    console.log(`\n## ${name}`);
    if (rows.error) console.log(`  error: ${rows.error}`);
    else if (!rows.length) console.log("  (none)");
    else console.table(rows);
  }
}
