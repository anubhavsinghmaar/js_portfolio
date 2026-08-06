// Numer — the one long case study (blueprint §6). Section topics and the
// execution phase names are hers, verbatim. Where the companion copy doc
// hasn't been supplied, lines are DRAFTED from the blueprint's own topic
// hints + verified facts, and flagged for Jahanvi's rewrite.
// "What I would do differently" is intentionally omitted until she writes it
// (that judgment can't be drafted for her).

import type { Metric } from "./types";

export const numer = {
  // Blueprint snapshot: ~50 creators, multiple devices, brief to execution,
  // [content pieces] (bracketed = still unknown → not shown).
  snapshot: [
    { value: "~50", label: "creators in the programme" },
    { value: "3", label: "devices launched" },
    { value: "End to end", label: "brief → execution" },
  ] as Metric[],

  // DRAFT — the constraint line is pending from Jahanvi.
  brief:
    "Launch a gaming-audio brand's products — Super Buds 999, Super Buds Pro GT99, and the DialFit Pro Max calling watch — through creators whose word carries weight with a tech audience, with content calendars holding the launches together.",

  // DRAFT — expanded from her topic hint: "why tech creators, why credibility over reach."
  insight:
    "For a gaming-audio audience, credibility converts where raw reach can't. Tech creators review products for a living — their recommendation lands as a verdict, not an ad. The programme was built around that: the right creators for each device, not the biggest available names.",

  // Blueprint's five bullet topics: scale, tiering, product mapping,
  // selection criteria, what was avoided. DRAFT lines.
  creatorStrategy: [
    "Scale — a programme of roughly fifty creators, not a handful of big names.",
    "Tiering — creators grouped by audience size and their role in each launch.",
    "Product mapping — every device seeded to the creators whose content fit it.",
    "Selection — credibility with a tech audience over raw follower count.",
    "Avoided — blanket seeding; every placement was a deliberate choice.",
  ],

  // Named partners — handles/spellings and post links to be confirmed
  // (blueprint: "Confirm handle spellings before publishing").
  partners: [
    { name: "Techno Sapien", line: "Post link to be added" },
    { name: "Lazy Tech", line: "Post link to be added" },
  ],
  partnersNote: "Handles to be confirmed · more partners to be added",

  // DRAFT — formats, non-negotiables, creative freedom.
  contentFramework: [
    "Formats — reviews, unboxings, and integrations native to each creator's channel.",
    "Non-negotiables — product facts right, launch windows held.",
    "Creative freedom — the creator's voice led; briefs set guardrails, not scripts.",
  ],

  // Phase names verbatim from the blueprint; one line each (DRAFT).
  execution: [
    { phase: "Planning", line: "Creator list, tiers, and device mapping locked." },
    { phase: "Outreach", line: "Creators contacted, negotiated, and confirmed." },
    { phase: "Seeding and briefing", line: "Devices shipped with briefs that set guardrails." },
    { phase: "Review", line: "Content checked for product accuracy before publish." },
    { phase: "Go live", line: "Posts sequenced across each launch window." },
  ],

  /** 9:16 embed placeholders for the content grid (6–10 when links arrive). */
  contentGrid: 6,

  results: ["8.6M+ accounts reached in 90 days."],
} as const;
