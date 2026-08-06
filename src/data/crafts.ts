import type { Craft } from "./types";

// Blueprint §2 — the nine crafts, in her order. `line` ≤60 chars for the
// craft cards. `statement` (60–80 words, first person) — DRAFT: composed
// strictly from verified facts, awaiting Jahanvi's own rewrite.

export const crafts: Craft[] = [
  {
    slug: "creative-development",
    name: "Creative Development and Pre-Production",
    line: "Formats, treatments, and plans before the shoot",
    statement:
      "Every IP I run starts long before the shoot. On Xpert Sahab and Shade Shastra I own the format from the first idea — treatments, content planning, and the pre-production that turns a brief into a shootable plan. The aim is always the same: a format strong enough to hold across episodes, planned tightly enough to survive a production schedule.",
  },
  {
    slug: "script-writing",
    name: "Script Writing",
    line: "Scripts and voice for recurring IPs",
    statement:
      "I develop scripts for recurring branded formats — episodes of Xpert Sahab, Shade Shastra's social scripts, and the short-form writing that carries a property between releases. Recurring IPs live or die on voice, so my job is keeping it consistent: the same cadence, episode after episode, without the format going stale.",
  },
  {
    slug: "production",
    name: "Production",
    line: "Shoot execution across IPs and campaigns",
    statement:
      "I drive shoot execution for the IPs I run — Xpert Sahab end to end, Shade Shastra across its production — and contributed to campaign films including the JK Super Cement × Lucknow Super Giants film that won Silver at the JioHotstar Re.Imagine Awards. Production is where the plan meets the day; my job is making sure the plan survives it.",
  },
  {
    slug: "post-production",
    name: "Post-Production and Edit Direction",
    line: "Edit coordination, cuts, and delivery",
    statement:
      "I manage post-production and edit coordination across everything I produce: the JK Super Podcast and the short-form engine that has helped it cross 80 million organic views, the edit pipelines for Xpert Sahab and Shade Shastra, and post support on the JK Maxx Paints campaign featuring Akshay Kumar. The cut is where a property earns its numbers.",
  },
  {
    slug: "content-strategy",
    name: "Content Strategy and IP Development",
    line: "Original properties built for the feed",
    statement:
      "The properties I work on are built, not borrowed — original IPs developed for brands that needed content people would actually seek out. Xpert Sahab turns JK Super Cement's expertise into a series averaging 50 lakh+ views an episode; Shade Shastra gives JK Maxx Paints an original social property. Before that, I built and scaled brand properties at HoppUp.",
  },
  {
    slug: "influencer-marketing",
    name: "Influencer Marketing",
    line: "Creator programmes and collaborations",
    statement:
      "At Numer I drove influencer campaigns and product launches — Super Buds 999, Super Buds Pro GT99, DialFit Pro Max — working with tech creators for a gaming-audio audience. At HoppUp I managed creator collaborations to grow visibility and engagement. The lesson from both: reach comes from matching the right product to the right creator, not from volume.",
  },
  {
    slug: "client-coordination-bd",
    name: "Client Coordination and Business Development",
    line: "Client discussions and new-business angles",
    statement:
      "I support client discussions and business development at 18.5 Creative Solutions — spotting brand opportunities, building outreach angles, and coordinating with prospective clients. Before that, at Vera / CGAPP, I ran client meetings, partnership outreach, and business development for sustainability-focused products and events.",
  },
  {
    slug: "social-media-brand",
    name: "Social Media and Brand Marketing",
    line: "Building and scaling brand social properties",
    statement:
      "Before production, I spent years building brands on the feed. At HoppUp I led brand marketing across social, influencer collaborations, and launch campaigns — building and scaling the social properties through content planning, campaign execution, and performance-led optimisation. That grounding in distribution is why the content I produce now travels.",
  },
  {
    slug: "events",
    name: "Events",
    line: "Eco-friendly events with partner organisations",
    statement:
      "At Vera / CGAPP I planned and executed eco-friendly events with partner organisations — coordinating stakeholders, clients, and on-ground execution from planning through delivery, alongside the partnership development that made each event possible.",
  },
];

export function getCraft(slug: string): Craft | undefined {
  return crafts.find((c) => c.slug === slug);
}
