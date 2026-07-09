// Shared content types for the portfolio data layer.
// Content is sourced verbatim from the master brief copy deck (Section 9).
// No metric, client, or quote appears here that is not in that deck.

export type Metric = {
  /** Headline metric value, e.g. "80M+" */
  value: string;
  /** Short qualifier, e.g. "organic views" */
  label: string;
  /** Optional clarifying aria text for screen readers (e.g. lakh → millions). */
  aria?: string;
};

export type WorkTier = "featured" | "earlier";

export type CaseStudy = {
  slug: string;
  /** Brand / client the work was made for. */
  client: string;
  /** Project / IP title. */
  title: string;
  /** One-line classification shown as an eyebrow, e.g. "Digital IP · JK Super Cement". */
  category: string;
  /** Her role on the project, verb-led and concrete. */
  role: string | null;
  /** Human-readable period. */
  period: string;
  /** The single headline metric, if there is a real one. */
  headline: Metric | null;
  /** Award line, if any. */
  award: string | null;
  /** 2–3 sentence overview (verbatim from the deck). */
  overview: string;
  /** Verb-led "what I did" points. */
  whatIDid: string[];
  /** Real results only. */
  results: string[];
  tier: WorkTier;
  /** Sort order within its tier. */
  order: number;
  /** Optional tag, e.g. "Award" or "Akshay Kumar". */
  tag?: string;
};

export type StatKind = "counter" | "highlight" | "label";

export type Stat = {
  kind: StatKind;
  /** Final string shown (and the value shown immediately under reduced motion). */
  display: string;
  /** Numeric target for the count-up (counter kind only). */
  to?: number;
  /** Decimal places for the count-up. */
  decimals?: number;
  /** Prefix/suffix wrapped around the animated number. */
  prefix?: string;
  suffix?: string;
  /** Primary label. */
  label: string;
  /** Secondary descriptor. */
  sub?: string;
  /** Optional clarifying aria text. */
  aria?: string;
};

export type CapabilityGroup = {
  title: string;
  /** Ordinal marker for the group (true sequence → ordered markers are legitimate). */
  index: string;
  items: string[];
};

export type ExperienceItem = {
  org: string;
  role: string;
  period: string;
  points: string[];
  current?: boolean;
};
