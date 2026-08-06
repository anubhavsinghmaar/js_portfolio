// Shared content types for the portfolio data layer.
// Content is sourced verbatim from Jahanvi's build blueprint
// (jahanvi_portfolio_layout.md), her resume, and the original verified copy
// deck. No metric, client, or quote appears here that is not in those sources.
// Anything drafted (not her verbatim copy) is marked DRAFT in the data files.

export type Metric = {
  /** Headline figure, e.g. "80M+" */
  value: string;
  /** Short label beneath the figure. */
  label: string;
  /** Optional clarifying aria text (e.g. lakh → millions). */
  aria?: string;
};

export type CraftSlug =
  | "creative-development"
  | "script-writing"
  | "production"
  | "post-production"
  | "content-strategy"
  | "influencer-marketing"
  | "client-coordination-bd"
  | "social-media-brand"
  | "events";

export type ClientSlug =
  | "jk-super-cement"
  | "jk-maxx-paints"
  | "numer"
  | "hoppup"
  | "vera-cgapp"
  | "fashion-tv-india";

export type Craft = {
  slug: CraftSlug;
  /** Display name, wording per the blueprint. */
  name: string;
  /** One line for the craft card, ≤60 chars. */
  line: string;
  /** First-person statement, 60–80 words. DRAFT - for Jahanvi's rewrite. */
  statement: string;
};

export type Client = {
  slug: ClientSlug;
  name: string;
  /** Years worked, e.g. "2025 - Present". */
  years: string;
  /** One line for the hub header, ≤120 chars. */
  line: string;
};

/** A placeholder slot in "The work" block until real embed links arrive. */
export type WorkMedia = {
  ratio: "16 / 9" | "9 / 16" | "1 / 1";
  /** Caption under the embed, ≤12 words. */
  label: string;
};

export type WorkItem = {
  slug: string;
  title: string;
  client: ClientSlug;
  /** Human-readable period shown on cards/heroes. */
  period: string;
  /**
   * page       → full project page at /work/[slug]
   * case-study → the one long Numer page
   * hub-only   → appears on hubs/craft pages only; cards link to the client hub
   */
  kind: "page" | "case-study" | "hub-only";
  /** Up to 3 role chips. */
  roleChips: string[];
  /** One-line hook, ≤120 chars (≤100 on home cards). */
  hook: string;
  /** Craft tags → the one line (≤90 chars) for that craft's page. */
  crafts: Partial<Record<CraftSlug, string>>;
  /** 2–4 verified figures for the snapshot row. */
  snapshot: Metric[];
  /** The brief, 40–60 words. */
  brief: string;
  /** Verb-led bullets. */
  whatIDid: string[];
  /** Placeholder slots for the embeds (links pending). */
  theWork: WorkMedia[];
  /** Process/turnaround/tools bullets; empty → tasteful placeholder. */
  howItWasMade: string[];
  /** Real, verified results only. */
  results: string[];
  /** One credits line, or null. */
  credits: string | null;
  /** Award line, if any. */
  award?: string | null;
  /** Card-level headline metric. */
  headline?: Metric | null;
  /** Order on the home featured stack (1..3); absent = not featured. */
  featured?: number;
};

export type StatKind = "counter" | "highlight";

export type Stat = {
  kind: StatKind;
  /** Final display (and the instant value under reduced motion). */
  display: string;
  to?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  aria?: string;
};

export type Tool = {
  name: string;
  /** One-line role on the card front, ≤60 chars. */
  line: string;
  /** Her verbatim first-person article (blueprint §7). */
  article: string;
};
