import { feedItems, type FeedItem } from "./items";
import { metaItems, pinterestItems } from "./pinterest";
import { connexityTsv, glamiXml, googleRss, idealoCsv, microsoftTsv } from "./formats";

/**
 * Every marketplace / shopping channel, built from the same product data.
 * Served at /feeds/<name>.<ext> and /feeds/<name>.<ext>.gz (see docs/feeds.md).
 */
export type Channel = {
  name: string;
  ext: "xml" | "csv" | "tsv" | "txt";
  /** Landing-page language: decides link, text and currency (en = USD, de = EUR). */
  locale: "en" | "de";
  render: (items: FeedItem[]) => string;
  /** Who reads it, for docs and the admin. */
  label: string;
  /** Social catalogs: links are tagged as social traffic in GA (others as shopping). */
  social?: boolean;
};

/** UTM tags so GA shows which feed a visit came from (utm_source = channel name). */
function tagged(items: FeedItem[], channel: Channel): FeedItem[] {
  const utm = new URLSearchParams({
    utm_source: channel.name,
    utm_medium: channel.social ? "social" : "product_feed",
    utm_campaign: channel.social ? "catalog" : "shopping_feed",
  });
  return items.map((i) => ({ ...i, link: `${i.link}${i.link.includes("?") ? "&" : "?"}${utm}` }));
}

const rss = (shipping: boolean) => (items: FeedItem[]) => googleRss(items, { shipping });

/**
 * Google Shopping, grown by hand: only these SKUs are listed (new Merchant Center
 * account, Dec 2026). Add SKUs here a few at a time once the account is approved.
 */
export const GOOGLE_SHOPPING_SKUS = [
  "MV-H324", "MV-H352", "MV-H346", // Twilly pairs
  "MV-H365", "MV-H371", "MV-H375", // silk scarves 45 / 90
  "MV-H299", // Pegase Rodeo charm PM
  // 2026-12-12 batch: more new Hermès silk + first new watches (no Rolex)
  "MV-H336", "MV-H342", "MV-H343", // Twillys
  "MV-H368", "MV-H378", // silk scarves 90
  "MV-W1681", "MV-W1682", // Cartier Santos
  "MV-W1793", // Tudor Black Bay
  "MV-W1775", "MV-W1777", // Breitling Navitimer 8, Chronomat
  // 2026-12-20 batch: in-stock Hermès charms and cashmere shawls + two more watches (still no Rolex, Birkin/Kelly or Baginizer)
  "MV-H247", "MV-H252", "MV-H253", // Rodeo charms PM
  "MV-H390", "MV-H391", "MV-H393", // cashmere shawls 140
  "MV-W1806", // Omega Speedmaster "Green Moonshine"
  "MV-W1816", // Panerai Luminor PAM00389
  // 2026-12-20 batch 4: first Rolex — plain in-stock references only (no nicknamed models yet)
  "MV-W0022", // Oyster Perpetual 41 124300 green
  "MV-W0113", // Oyster Perpetual 36 126000 beige
  "MV-W0108", // Datejust 36 126234 black diamond dial
  "MV-W0143", // Datejust 41 126300 green ombre
];

export const CHANNELS: Channel[] = [
  { name: "google-merchant", ext: "xml", locale: "en", render: rss(true), label: "Google Merchant Center" },
  { name: "google-shopping", ext: "xml", locale: "en", render: (items) => googleRss(items.filter((i) => GOOGLE_SHOPPING_SKUS.includes(i.id)), { shipping: true }), label: "Google Merchant Center (new account: hand-picked SKUs only)" },
  { name: "microsoft", ext: "xml", locale: "en", render: rss(true), label: "Microsoft Merchant Center (Bing Shopping)" },
  { name: "microsoft", ext: "txt", locale: "en", render: microsoftTsv, label: "Microsoft Merchant Center, tab-separated" },
  { name: "meta", ext: "xml", locale: "en", render: (items) => googleRss(metaItems(items), { shipping: false }), label: "Meta Commerce Manager (Facebook / Instagram; in-stock, unaltered, no exotic skins)", social: true },
  { name: "pinterest", ext: "xml", locale: "en", render: (items) => googleRss(pinterestItems(items), { shipping: false }), label: "Pinterest Catalogs (in-stock, unaltered pieces only)", social: true },
  { name: "tiktok", ext: "xml", locale: "en", render: rss(false), label: "TikTok Catalog", social: true },
  { name: "lyst", ext: "xml", locale: "en", render: rss(false), label: "Lyst" },
  { name: "connexity", ext: "tsv", locale: "en", render: connexityTsv, label: "Connexity (US comparison shopping)" },
  { name: "kelkoo-de", ext: "xml", locale: "de", render: rss(false), label: "Kelkoo Germany (EUR)" },
  { name: "idealo-de", ext: "csv", locale: "de", render: idealoCsv, label: "idealo.de (EUR)" },
  { name: "glami", ext: "xml", locale: "de", render: glamiXml, label: "GLAMI (EUR)" },
];

const CONTENT_TYPE = { xml: "application/xml; charset=utf-8", csv: "text/csv; charset=utf-8", tsv: "text/tab-separated-values; charset=utf-8", txt: "text/plain; charset=utf-8" };

export const channelFiles = () => CHANNELS.flatMap((c) => [`${c.name}.${c.ext}`, `${c.name}.${c.ext}.gz`]);

export function findChannel(file: string): { channel: Channel; gzip: boolean; contentType: string } | null {
  const gzip = file.endsWith(".gz");
  const base = gzip ? file.slice(0, -3) : file;
  const channel = CHANNELS.find((c) => `${c.name}.${c.ext}` === base);
  return channel ? { channel, gzip, contentType: CONTENT_TYPE[channel.ext] } : null;
}

// Items are loaded once per language and shared by every channel built in the same render.
const cache = new Map<string, Promise<FeedItem[]>>();
export async function buildFeed(channel: Channel): Promise<string> {
  let items = cache.get(channel.locale);
  if (!items) {
    items = feedItems(channel.locale);
    cache.set(channel.locale, items);
    items.finally(() => setTimeout(() => cache.delete(channel.locale), 60_000));
  }
  return channel.render(tagged(await items, channel));
}
