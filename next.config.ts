import type { NextConfig } from "next";

// URLs from before the Hermès & rare-watches repositioning. Permanent, so
// search engines carry the old pages' ranking over to the new ones.
const MOVED: [string, string][] = [
  ["/shop/bags", "/shop/birkin-bags"],
  ["/models/hermes-birkin", "/shop/birkin-bags"],
  ["/models/hermes-kelly", "/shop/kelly-bags"],
  ["/models/chanel-classic-flap", "/brands/hermes"],
  ["/models/lady-dior", "/brands/hermes"],
  ["/models/louis-vuitton-neverfull", "/brands/hermes"],
  ["/models/louis-vuitton-speedy", "/brands/hermes"],
  ["/models/goyard-tote", "/brands/hermes"],
  // Demo products from the first version of the site (still known to Google).
  ["/products/hermes-birkin-25-togo", "/shop/birkin-bags"],
  ["/products/lv-neverfull-mm-monogram", "/brands/hermes"],
  ["/products/chanel-classic-flap-black", "/brands/hermes"],
  ["/products/dior-lady-dior-medium", "/brands/hermes"],
  // Product imported with a wrong brand prefix in its address.
  ["/products/audemars-piguet-kelly-pochette-swift-rose-sakura-phw", "/products/hermes-kelly-pochette-swift-rose-sakura-phw"],
  // Early placeholder journal posts, replaced by the buying guides.
  ["/journal/how-to-authenticate-a-luxury-handbag", "/journal/how-to-authenticate-hermes"],
  ["/journal/inside-the-atelier", "/journal/hermes-birkin-buying-guide"],
  ["/journal/brief-history-of-the-quilt", "/journal"],
  ["/journal/spring-editorial-pastels-and-patent", "/journal"],
  ["/journal/the-rise-of-the-micro-bag", "/journal"],
  ["/journal/caring-for-your-investment-piece", "/journal"],
  ...["louis-vuitton", "loewe", "gucci", "prada", "saint-laurent", "dior", "celine", "burberry", "givenchy", "chloe", "goyard"].map(
    (b): [string, string] => [`/brands/${b}`, "/brands/hermes"]
  ),
];

const nextConfig: NextConfig = {
  experimental: {
    // Every storefront page queries Postgres; fewer pages at once per build
    // worker keeps the connection pool from timing out.
    staticGenerationMaxConcurrency: 4,
  },
  images: {
    // Uploaded product photos are served by the app itself from /media/*.
    localPatterns: [{ pathname: "/media/**" }, { pathname: "/images/**" }],
    // Every resize is billed, so keep the menu of widths short: no 4K/2K
    // variants (product photos aren't that large) and no tiny icon sizes.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [48, 96, 256, 384],
    // Product photo keys never change (a new upload gets a new key), and the
    // logos only change with a redeploy: keep resized copies for a month.
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      // montevane.com is the main domain; the old one forwards page for page,
      // except search-engine verification files, which must load on the domain itself.
      {
        source: "/:path((?!yandex_[0-9a-f]+\\.html$|BingSiteAuth\\.xml$|google[0-9a-f]+\\.html$).*)",
        has: [{ type: "host" as const, value: "(?:www\\.)?luxurybagsandwatches\\.com" }],
        destination: "https://www.montevane.com/:path",
        permanent: true,
      },
      // German-only pages: the English and Uzbek addresses (reached from the
      // language switcher or guessed) go to the German page instead of a 404.
      { source: "/:locale(uz)?/versand", destination: "/de/versand", permanent: true },
      { source: "/:locale(uz)?/ratgeber/:path*", destination: "/de/ratgeber/:path*", permanent: true },
      { source: "/:locale(uz)?/ratgeber", destination: "/de/ratgeber", permanent: true },
      // Common guesses for the contact page.
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/impressum", destination: "/de/legal", permanent: true },
      { source: "/:locale(de|uz)/impressum", destination: "/de/legal", permanent: true },
      { source: "/:locale(de|uz)/contact-us", destination: "/:locale/contact", permanent: true },
      ...MOVED.flatMap(([from, to]) => [
        { source: from, destination: to, permanent: true },
        { source: `/:locale(de|uz)${from}`, destination: `/:locale${to}`, permanent: true },
      ]),
    ];
  },
};

export default nextConfig;
