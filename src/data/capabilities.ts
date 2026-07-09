import type { CapabilityGroup } from "./types";

// Section 9.5 — the verbatim skills, grouped into three honest buckets.
export const capabilities: CapabilityGroup[] = [
  {
    index: "01",
    title: "Production & Post",
    items: [
      "branded content IPs",
      "pre-production",
      "shoot execution",
      "post-production",
      "edit coordination",
      "short-form execution",
      "script development",
    ],
  },
  {
    index: "02",
    title: "Strategy & Brand",
    items: [
      "content strategy",
      "brand management",
      "campaign execution",
      "market research",
    ],
  },
  {
    index: "03",
    title: "Growth & BD",
    items: [
      "social media strategy",
      "influencer marketing",
      "paid / Meta Ads",
      "business development",
      "client coordination",
      "event execution",
    ],
  },
];
