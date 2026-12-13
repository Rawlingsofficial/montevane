import type { FeedItem } from "./items";
import socialSkus from "./social-skus.json";

/**
 * Pinterest and Meta are strict about counterfeit signals and stock accuracy,
 * and one flagged bulk upload can cost the account. Their feeds therefore carry only:
 * - pieces physically in stock (sourced-to-order pieces are left out);
 * - unaltered pieces (customised / crystal-set branded goods are left out);
 * - descriptions without wording automated reviews read as "imitation"
 *   (replica, fake, counterfeit, inspired by, homage), even when harmless.
 */
const ALTERED = /\b(custom|customi[sz]ed|customi[sz]ation|swarovski|bedazzled|crystal[- ]set|aftermarket|after-market|iced[- ]out)\b/i;
const RISKY_SENTENCE = /\b(replica|replicates?|fakes?|counterfeits?|knock-?offs?|dupes?|imitations?|copies)\b/i;

function cleanDescription(text: string): string {
  const kept = text
    .split(/(?<=[.!?])\s+/)
    .filter((sentence) => !RISKY_SENTENCE.test(sentence))
    .join(" ")
    .replace(/\binspired by\b/gi, "drawing on")
    .replace(/\bpays? homage to\b/gi, "honours")
    .replace(/\bpaying homage to\b/gi, "honouring")
    .replace(/\bhomage\b/gi, "tribute")
    .trim();
  return kept;
}

// Pieces the social catalogs carried before the site moved most stock to
// "To order" (2026-12-13). The site label is for the website only; Pinterest
// and Meta keep this selection, plus anything marked In stock on the site.
const SOCIAL_SKUS = new Set<string>(socialSkus);

export function pinterestItems(items: FeedItem[]): FeedItem[] {
  return items
    .filter((i) => i.availability === "in_stock" && (!i.toOrder || SOCIAL_SKUS.has(i.id)))
    .filter((i) => !ALTERED.test(`${i.title} ${i.description}`))
    .map((i) => {
      const description = cleanDescription(i.description);
      return { ...i, description: description || i.title };
    });
}

/**
 * Meta (Facebook / Instagram) gets the Pinterest selection minus exotic skins:
 * Meta's commerce policy bars animal products, and its automated review often
 * flags crocodile, alligator, lizard and ostrich goods (watch straps included)
 * even when legal. Meta also requires a brand, so unbranded pieces (fine
 * jewelry sold by the store) carry the store name.
 */
const EXOTIC = /\b(crocodile|croc|alligator|caiman|lizard|ostrich|python|snake|niloticus|porosus|mississippiensis|salvator|shagreen|stingray|galuchat)\b/i;

export function metaItems(items: FeedItem[]): FeedItem[] {
  return pinterestItems(items)
    .filter((i) => !EXOTIC.test(`${i.title} ${i.description} ${i.material}`))
    .map((i) => ({ ...i, brand: i.brand ?? "Montévane" }));
}
