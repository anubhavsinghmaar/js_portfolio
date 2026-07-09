import type { CaseStudy } from "./types";

// Featured case studies + earlier work. Copy is verbatim from the brief (Section 9.3 / 9.3b).
// Media is supplied later by the owner; components render labelled placeholders until then.

export const work: CaseStudy[] = [
  // ───────────────────────── Featured ─────────────────────────
  {
    slug: "jk-super-podcast",
    client: "JK Super Cement",
    title: "JK Super Podcast",
    category: "Branded property · long + short form",
    role: "Production Head — post-production, edit coordination, short-form execution.",
    period: "2025 — Present",
    headline: { value: "80M+", label: "organic views" },
    award: null,
    overview:
      "A branded podcast that broke out of its category. I led post-production, edit coordination, and the short-form engine that turns full episodes into clips built for the feed — helping the property cross 80 million-plus organic views.",
    whatIDid: [
      "Led post-production and edit coordination across the series.",
      "Built the short-form engine that cuts full episodes into feed-native clips.",
      "Shaped the release workflow that scaled reach across platforms.",
    ],
    results: ["80M+ organic views across the property."],
    tier: "featured",
    order: 1,
  },
  {
    slug: "xpert-sahab",
    client: "JK Super Cement",
    title: "Xpert Sahab",
    category: "Digital IP",
    role: "Production Head — end to end (script → planning → shoot → post).",
    period: "2025 — Present",
    headline: {
      value: "50 Lakh+",
      label: "avg views / episode",
      aria: "fifty lakh plus, about five million plus, average views per episode",
    },
    award: null,
    overview:
      "A digital IP that turns category expertise into content people seek out. I drove it end to end, from scripting and content planning through shoot execution and post-production, with episodes averaging fifty lakh-plus views.",
    whatIDid: [
      "Owned the IP end to end — scripting, content planning, shoot, and post.",
      "Shaped episode formats that turn cement expertise into watchable content.",
      "Ran shoot execution and post for a consistent release cadence.",
    ],
    results: ["50 lakh+ (5M+) average views per episode."],
    tier: "featured",
    order: 2,
  },
  {
    slug: "shade-shastra",
    client: "JK Maxx Paints",
    title: "Shade Shastra",
    category: "Original social IP",
    role: "Content development & execution — script, planning, production, post.",
    period: "2025 — Present",
    headline: null,
    award: null,
    overview:
      "An original social-media IP built for JK Maxx Paints. I led content development and execution across scripting, planning, production, and post.",
    whatIDid: [
      "Developed an original social IP for JK Maxx Paints.",
      "Led scripting and content planning through production and post.",
    ],
    results: [],
    tier: "featured",
    order: 3,
  },
  {
    slug: "jk-maxx-akshay-kumar",
    client: "JK Maxx Paints",
    title: "JK Maxx Paints × Akshay Kumar",
    category: "Brand campaign · celebrity",
    role: "Campaign management & post-production support.",
    period: "2025 — Present",
    headline: null,
    award: null,
    tag: "Akshay Kumar",
    overview:
      "A flagship paints campaign fronted by Akshay Kumar. I supported campaign management and post-production to bring it to screen.",
    whatIDid: [
      "Supported campaign management for a celebrity-fronted brand campaign.",
      "Contributed post-production support through to delivery.",
    ],
    results: [],
    tier: "featured",
    order: 4,
  },
  {
    slug: "jk-super-lucknow-super-giants",
    client: "JK Super Cement",
    title: "JK Super Cement × Lucknow Super Giants",
    category: "Digital film · IPL",
    role: "Contributed to the digital film campaign.",
    period: "2025 — Present",
    headline: null,
    award: "Silver · JioHotstar Re.Imagine Awards",
    tag: "Award",
    overview:
      "A digital film pairing JK Super Cement with the Lucknow Super Giants. The campaign won Silver at the JioHotstar Re.Imagine Awards.",
    whatIDid: [
      "Contributed to a digital film campaign pairing JK Super Cement with the Lucknow Super Giants (IPL).",
    ],
    results: ["Silver — JioHotstar Re.Imagine Awards."],
    tier: "featured",
    order: 5,
  },

  // ───────────────────────── Earlier (proof of range) ─────────────────────────
  {
    slug: "hoppup",
    client: "HoppUp",
    title: "HoppUp",
    category: "Consumer audio / TWS · Marketing Lead",
    role: "Marketing Lead — brand, social, influencer, paid.",
    period: "2022 — 2024",
    headline: { value: "8.3M", label: "accounts reached / 30 days" },
    award: null,
    overview:
      "Led brand marketing for a consumer-audio brand — built and scaled the social properties, ran contests and giveaways, executed paid campaigns, wrote product copy for Flipkart, and directed brand films.",
    whatIDid: [
      "Built and scaled the brand's social properties.",
      "Ran contests, giveaways, and influencer collaborations.",
      "Executed paid campaigns for reach and conversions.",
      "Wrote Flipkart product-description copy.",
      "Directed scripted brand films.",
    ],
    results: ["8.3M accounts reached in 30 days (Instagram, at the time)."],
    tier: "earlier",
    order: 1,
  },
  {
    slug: "number",
    client: "Number",
    title: "Number",
    category: "Gaming audio · influencer & launches",
    role: "Influencer marketing & product launches.",
    period: "Earlier",
    headline: { value: "8.6M+", label: "accounts reached / 90 days" },
    award: null,
    overview:
      "Drove influencer-marketing campaigns and product launches (Super Buds 999, Super Buds Pro GT99, DialFit Pro Max) with content calendars and visually-led content for a gaming audience.",
    whatIDid: [
      "Ran influencer-marketing campaigns for a gaming-audio brand.",
      "Launched products: Super Buds 999, Super Buds Pro GT99, DialFit Pro Max.",
      "Built content calendars and visually-led content.",
    ],
    results: ["8.6M+ accounts reached in 90 days."],
    tier: "earlier",
    order: 2,
  },
  {
    slug: "together",
    client: "Together",
    title: "Together",
    category: "Anonymous app for Indian professionals · 0→1 social",
    role: "0→1 social — built the presence from scratch.",
    period: "Earlier",
    headline: null,
    award: null,
    overview:
      "Built the brand's social presence from scratch on Twitter/X, ran Ask-Me-Anything sessions with tech founders and experts, and ideated and designed reels, corporate-help tutorials, and seed content for the app.",
    whatIDid: [
      "Built the social presence from scratch on Twitter/X.",
      "Ran AMA sessions with tech founders and experts.",
      "Ideated and designed reels, tutorials, and seed content.",
    ],
    results: [],
    tier: "earlier",
    order: 3,
  },
];

export const featuredWork = work
  .filter((w) => w.tier === "featured")
  .sort((a, b) => a.order - b.order);

export const earlierWork = work
  .filter((w) => w.tier === "earlier")
  .sort((a, b) => a.order - b.order);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return work.find((w) => w.slug === slug);
}

/** Ordered slugs for the "next project" loop on case-study pages. */
export const workOrder = [...featuredWork, ...earlierWork].map((w) => w.slug);

export function getNextCaseStudy(slug: string): CaseStudy {
  const i = workOrder.indexOf(slug);
  const nextSlug = workOrder[(i + 1) % workOrder.length];
  return getCaseStudy(nextSlug)!;
}
