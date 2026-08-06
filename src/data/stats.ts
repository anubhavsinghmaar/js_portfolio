import type { Stat } from "./types";

// Blueprint §1 block 2 — the proof bar. Four blocks, in her order, big figure
// above and one short label below. Only her numbers.

export const proofBar: Stat[] = [
  {
    kind: "counter",
    display: "80M+",
    to: 80,
    suffix: "M+",
    label: "organic views on a property I produce",
    aria: "Eighty million plus organic views on a property I produce",
  },
  {
    kind: "counter",
    display: "280+",
    to: 280,
    suffix: "+",
    label: "short-form assets delivered across 40 episodes",
    aria: "Forty episodes, two hundred eighty plus short-form assets delivered",
  },
  {
    kind: "counter",
    display: "50L+",
    to: 50,
    suffix: "L+",
    label: "average views on an IP I run",
    aria: "Fifty lakh plus — about five million plus — average views on an IP I run",
  },
  {
    kind: "highlight",
    display: "Silver",
    label: "JioHotstar Re.Imagine Awards",
  },
];
