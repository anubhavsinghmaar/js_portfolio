// Section 9.6 — brands & clients. Logos are TODO assets; styled names render until then.
export type Brand = { name: string; note?: string };

export const brands: Brand[] = [
  { name: "JK Super Cement" },
  { name: "JK Maxx Paints" },
  { name: "Lucknow Super Giants" },
  { name: "JioHotstar", note: "Award" },
  { name: "HoppUp" },
  { name: "Number" },
  { name: "Together" },
  { name: "Fashion TV India" },
  { name: "Flipkart" },
  { name: "Innovate" },
];

// Section 9.7 — tools, restrained.
export const tools: string[] = [
  "Meta Business Suite",
  "Hootsuite",
  "Sprout Social",
  "Adobe Photoshop",
  "Canva",
];

// TODO: post-production / editing tools she uses (Premiere Pro / After Effects / DaVinci / CapCut)
export const toolsTodo = "Editing suite — to be confirmed";
