import type { Stat } from "./types";

// Section 9.4 — the ONLY numbers allowed on the site.
export const stats: Stat[] = [
  {
    kind: "counter",
    display: "80M+",
    to: 80,
    suffix: "M+",
    label: "JK Super Podcast",
    sub: "organic views",
    aria: "Eighty million plus organic views",
  },
  {
    kind: "counter",
    display: "50L+",
    to: 50,
    suffix: "L+",
    label: "Xpert Sahab",
    sub: "avg views / episode",
    aria: "Fifty lakh plus — about five million plus — average views per episode",
  },
  {
    kind: "counter",
    display: "8.6M+",
    to: 8.6,
    decimals: 1,
    suffix: "M+",
    label: "Number",
    sub: "reach / 90 days",
    aria: "Eight point six million plus accounts reached in ninety days",
  },
  {
    kind: "counter",
    display: "8.3M",
    to: 8.3,
    decimals: 1,
    suffix: "M",
    label: "HoppUp",
    sub: "reach / 30 days",
    aria: "Eight point three million accounts reached in thirty days",
  },
  {
    kind: "highlight",
    display: "Silver",
    label: "JioHotstar Re.Imagine Awards",
    sub: "JK Super Cement × Lucknow Super Giants",
  },
  {
    kind: "label",
    display: "Since 2022",
    label: "building & producing for brands",
  },
];
