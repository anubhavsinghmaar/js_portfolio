import type { WorkItem } from "./types";

// One project library, two doors (blueprint global rule). Every project is
// written once, tagged with a client and with crafts. Copy is remapped from
// the original verified deck; hooks and craft lines are derived strictly from
// verified role descriptions. Embed slots are placeholders until the §10
// link map is supplied. `howItWasMade` left empty renders a labelled
// placeholder (process copy pending from Jahanvi).

export const projects: WorkItem[] = [
  // ─────────────────────────── JK Super Cement ───────────────────────────
  {
    slug: "xpert-sahab",
    title: "Xpert Sahab",
    client: "jk-super-cement",
    period: "2025 — Present",
    kind: "page",
    featured: 1,
    roleChips: ["End-to-end production", "Script development", "Post-production"],
    hook: "Category expertise, turned into content people seek out — 50 lakh+ average views an episode.",
    crafts: {
      "creative-development":
        "Owned format and content planning from the first idea to a shootable episode plan.",
      "script-writing":
        "Developed the scripts that turn cement expertise into watchable episodes.",
      production: "Ran shoot execution for a consistent episode cadence.",
      "post-production": "Managed post and delivery across the series.",
      "content-strategy":
        "Built an IP people seek out — episodes average 50 lakh+ views.",
    },
    snapshot: [
      {
        value: "50L+",
        label: "average views / episode",
        aria: "Fifty lakh plus — about five million plus — average views per episode",
      },
    ],
    brief:
      "A digital IP that turns category expertise into content people seek out. I drove it end to end, from scripting and content planning through shoot execution and post-production, with episodes averaging fifty lakh-plus views.",
    whatIDid: [
      "Owned the IP end to end — scripting, content planning, shoot, and post.",
      "Shaped episode formats that turn cement expertise into watchable content.",
      "Ran shoot execution and post for a consistent release cadence.",
    ],
    theWork: [
      { ratio: "16 / 9", label: "Hero episode — link to be added" },
      { ratio: "16 / 9", label: "Episode — link to be added" },
      { ratio: "16 / 9", label: "Episode — link to be added" },
      { ratio: "16 / 9", label: "Episode — link to be added" },
    ],
    howItWasMade: [],
    results: ["50 lakh+ (5M+) average views per episode."],
    credits: "Client — JK Super Cement · Agency — 18.5 Creative Solutions",
    headline: {
      value: "50L+",
      label: "avg views / episode",
      aria: "fifty lakh plus average views per episode",
    },
  },
  {
    slug: "jk-super-podcast",
    title: "JK Super Podcast",
    client: "jk-super-cement",
    period: "2025 — Present",
    kind: "page",
    roleChips: ["Post-production", "Edit coordination", "Short-form engine"],
    hook: "A branded podcast that broke out of its category — 80M+ organic views.",
    crafts: {
      "post-production":
        "Led post, edit coordination, and the short-form engine behind 80M+ views.",
      "content-strategy":
        "Shaped the release workflow that scaled the property across platforms.",
    },
    snapshot: [
      {
        value: "80M+",
        label: "organic views",
        aria: "Eighty million plus organic views",
      },
    ],
    brief:
      "A branded podcast that broke out of its category. I led post-production, edit coordination, and the short-form engine that turns full episodes into clips built for the feed — helping the property cross 80 million-plus organic views.",
    whatIDid: [
      "Led post-production and edit coordination across the series.",
      "Built the short-form engine that cuts full episodes into feed-native clips.",
      "Shaped the release workflow that scaled reach across platforms.",
    ],
    theWork: [
      { ratio: "16 / 9", label: "Full episode — embed to be added" },
      { ratio: "9 / 16", label: "Reel — embed to be added" },
      { ratio: "9 / 16", label: "Reel — embed to be added" },
      { ratio: "9 / 16", label: "Reel — embed to be added" },
      { ratio: "9 / 16", label: "Reel — embed to be added" },
      { ratio: "16 / 9", label: "Promo — embed to be added" },
    ],
    howItWasMade: [],
    results: ["80M+ organic views across the property."],
    credits: "Client — JK Super Cement · Agency — 18.5 Creative Solutions",
    headline: {
      value: "80M+",
      label: "organic views",
      aria: "eighty million plus organic views",
    },
  },
  {
    slug: "jk-super-lucknow-super-giants",
    title: "JK Super Cement × Lucknow Super Giants",
    client: "jk-super-cement",
    period: "2025 — Present",
    kind: "page",
    roleChips: ["Digital film", "IPL campaign"],
    hook: "A digital film with the Lucknow Super Giants — Silver at the JioHotstar Re.Imagine Awards.",
    crafts: {
      production:
        "Contributed to the digital film that won Silver at the JioHotstar Re.Imagine Awards.",
    },
    snapshot: [{ value: "Silver", label: "JioHotstar Re.Imagine Awards" }],
    brief:
      "A digital film pairing JK Super Cement with the Lucknow Super Giants. The campaign won Silver at the JioHotstar Re.Imagine Awards.",
    whatIDid: [
      "Contributed to a digital film campaign pairing JK Super Cement with the Lucknow Super Giants (IPL).",
    ],
    theWork: [
      { ratio: "16 / 9", label: "The film — embed to be added" },
      { ratio: "16 / 9", label: "Award still — to be added" },
    ],
    howItWasMade: [],
    results: ["Silver — JioHotstar Re.Imagine Awards."],
    credits: "Client — JK Super Cement · Agency — 18.5 Creative Solutions",
    award: "Silver · JioHotstar Re.Imagine Awards",
    headline: null,
  },

  // ─────────────────────────── JK Maxx Paints ───────────────────────────
  {
    slug: "shade-shastra",
    title: "Shade Shastra",
    client: "jk-maxx-paints",
    period: "2025 — Present",
    kind: "page",
    featured: 3,
    roleChips: ["Content development", "Production", "Post"],
    hook: "An original social IP for JK Maxx Paints — scripted, planned, produced, posted.",
    crafts: {
      "creative-development":
        "Developed an original social IP for JK Maxx Paints from scratch.",
      "script-writing":
        "Led scripting across the property's episodes and formats.",
      production: "Ran production across the IP's release slate.",
      "post-production": "Carried every piece through post to publish.",
      "content-strategy":
        "An original property built for the brand's social presence.",
    },
    snapshot: [],
    brief:
      "An original social-media IP built for JK Maxx Paints. I led content development and execution across scripting, planning, production, and post.",
    whatIDid: [
      "Developed an original social IP for JK Maxx Paints.",
      "Led scripting and content planning through production and post.",
    ],
    theWork: [
      { ratio: "9 / 16", label: "Reel — embed to be added" },
      { ratio: "9 / 16", label: "Reel — embed to be added" },
      { ratio: "9 / 16", label: "Reel — embed to be added" },
      { ratio: "16 / 9", label: "Key visual — to be added" },
    ],
    howItWasMade: [],
    results: [],
    credits: "Client — JK Maxx Paints · Agency — 18.5 Creative Solutions",
    headline: null,
  },
  {
    slug: "jk-maxx-akshay-kumar",
    title: "JK Maxx Paints × Akshay Kumar",
    client: "jk-maxx-paints",
    period: "2025 — Present",
    kind: "page",
    roleChips: ["Campaign management", "Post-production support"],
    hook: "A flagship paints campaign fronted by Akshay Kumar, carried through to screen.",
    crafts: {
      "post-production": "Post-production support through to final delivery.",
      "client-coordination-bd":
        "Supported campaign management for a celebrity-fronted brand campaign.",
    },
    snapshot: [],
    brief:
      "A flagship paints campaign fronted by Akshay Kumar. I supported campaign management and post-production to bring it to screen.",
    whatIDid: [
      "Supported campaign management for a celebrity-fronted brand campaign.",
      "Contributed post-production support through to delivery.",
    ],
    theWork: [{ ratio: "16 / 9", label: "The film — embed to be added" }],
    howItWasMade: [],
    results: [],
    credits: "Client — JK Maxx Paints · Agency — 18.5 Creative Solutions",
    headline: null,
  },

  // ─────────────────────────────── Numer ───────────────────────────────
  {
    slug: "numer",
    title: "Numer",
    client: "numer",
    period: "Earlier work",
    kind: "case-study",
    featured: 2,
    roleChips: ["Creator programme", "Product launches", "Content calendars"],
    hook: "A creator programme built on credibility — ~50 tech creators across three launches.",
    crafts: {
      "influencer-marketing":
        "Drove creator campaigns across ~50 tech creators for three product launches.",
      "content-strategy":
        "Built content calendars and visually-led content for a gaming audience.",
      "social-media-brand":
        "Launch content across platforms for the Super Buds and DialFit lines.",
    },
    snapshot: [
      {
        value: "8.6M+",
        label: "accounts reached / 90 days",
        aria: "Eight point six million plus accounts reached in ninety days",
      },
    ],
    brief:
      "Drove influencer-marketing campaigns and product launches (Super Buds 999, Super Buds Pro GT99, DialFit Pro Max) with content calendars and visually-led content for a gaming audience.",
    whatIDid: [
      "Ran influencer-marketing campaigns for a gaming-audio brand.",
      "Launched products: Super Buds 999, Super Buds Pro GT99, DialFit Pro Max.",
      "Built content calendars and visually-led content.",
    ],
    theWork: [],
    howItWasMade: [],
    results: ["8.6M+ accounts reached in 90 days."],
    credits: "Client — Numer",
    headline: {
      value: "8.6M+",
      label: "reach / 90 days",
      aria: "eight point six million plus accounts reached in ninety days",
    },
  },

  // ───────────────────── Hub-only entries (no project page) ─────────────────────
  {
    slug: "hoppup-brand-marketing",
    title: "HoppUp — brand & social",
    client: "hoppup",
    period: "2022 — 2024",
    kind: "hub-only",
    roleChips: ["Marketing Lead", "Influencer collabs", "Launch campaigns"],
    hook: "Built and scaled a consumer-audio brand's social — 8.3M accounts reached in 30 days.",
    crafts: {
      "social-media-brand":
        "Built and scaled the brand's social properties — 8.3M accounts reached in 30 days.",
      "influencer-marketing":
        "Managed creator collaborations to grow visibility and engagement.",
    },
    snapshot: [
      {
        value: "8.3M",
        label: "accounts reached / 30 days",
        aria: "Eight point three million accounts reached in thirty days",
      },
    ],
    brief:
      "Led brand marketing for a consumer-audio brand — built and scaled the social properties, ran contests and giveaways, executed paid campaigns, wrote product copy for Flipkart, and directed brand films.",
    whatIDid: [
      "Built and scaled the brand's social properties.",
      "Ran contests, giveaways, and influencer collaborations.",
      "Executed paid campaigns for reach and conversions.",
      "Wrote Flipkart product-description copy.",
      "Directed scripted brand films.",
    ],
    theWork: [
      { ratio: "16 / 9", label: "Campaign still — to be added" },
      { ratio: "16 / 9", label: "Campaign still — to be added" },
      { ratio: "16 / 9", label: "Campaign still — to be added" },
    ],
    howItWasMade: [],
    results: ["8.3M accounts reached in 30 days (Instagram, at the time)."],
    credits: null,
    headline: {
      value: "8.3M",
      label: "reach / 30 days",
      aria: "eight point three million accounts reached in thirty days",
    },
  },
  {
    slug: "vera-events",
    title: "Vera / CGAPP — events & BD",
    client: "vera-cgapp",
    period: "2024 — 2025",
    kind: "hub-only",
    roleChips: ["Events", "Partnerships", "Business development"],
    hook: "Eco-friendly events and partnership outreach for sustainability-led offerings.",
    crafts: {
      events:
        "Planned and executed eco-friendly events with partner organisations.",
      "client-coordination-bd":
        "Ran client meetings, partnership outreach, and BD for sustainability offerings.",
    },
    snapshot: [],
    brief:
      "Business development, events, and marketing for sustainability-focused products — client meetings, partnership outreach (including with Innovate), and on-ground event execution with partner organisations.",
    whatIDid: [
      "Ran client meetings, partnership outreach, and BD for sustainability-focused products and events.",
      "Planned and executed eco-friendly events with partner organisations.",
      "Contributed to marketing communication for sustainability offerings.",
    ],
    theWork: [
      { ratio: "16 / 9", label: "Event photograph — to be added" },
      { ratio: "16 / 9", label: "Event photograph — to be added" },
      { ratio: "16 / 9", label: "Event photograph — to be added" },
    ],
    howItWasMade: [],
    results: [],
    credits: null,
    headline: null,
  },
  {
    slug: "fashion-tv-internship",
    title: "Fashion TV India — PR & media",
    client: "fashion-tv-india",
    period: "During undergraduate studies",
    kind: "hub-only",
    roleChips: ["PR communication", "Media outreach"],
    hook: "PR communication, media outreach, and influencer coordination for a fashion network.",
    crafts: {
      "influencer-marketing":
        "Coordinated influencers for PR and promotional activity.",
      "social-media-brand":
        "Supported PR communication and media outreach.",
    },
    snapshot: [],
    brief:
      "A PR and media internship supporting communication, media outreach, influencer coordination, and promotional activity.",
    whatIDid: [
      "Supported PR communication, media outreach, influencer coordination, and promotional activity.",
    ],
    theWork: [],
    howItWasMade: [],
    results: [],
    credits: null,
    headline: null,
  },
];

// ── selectors ──

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featured ?? 9) - (b.featured ?? 9));

/** Projects with their own page (project pages + the Numer case study). */
export const pagedProjects = projects.filter((p) => p.kind !== "hub-only");

export function getProject(slug: string): WorkItem | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectsForClient(client: string): WorkItem[] {
  return projects.filter((p) => p.client === client);
}

export function projectsForCraft(craft: string): WorkItem[] {
  return projects.filter((p) => craft in p.crafts);
}

/** Where a project card should link: its page, or its client hub. */
export function projectHref(p: WorkItem): string {
  return p.kind === "hub-only" ? `/work/client/${p.client}/` : `/work/${p.slug}/`;
}

/** Ordered loop for the "next project" link on project pages. */
const pageOrder = pagedProjects.map((p) => p.slug);
export function getNextProject(slug: string): WorkItem {
  const i = pageOrder.indexOf(slug);
  const next = pageOrder[(i + 1) % pageOrder.length];
  return getProject(next)!;
}
