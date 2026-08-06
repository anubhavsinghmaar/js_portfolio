import type { Client } from "./types";

// Blueprint §2 - the client hubs, in her order. "Freelance if it returns" is
// dropped per asset-checklist item 10 (the resume also leaves the client
// unnamed). Lines ≤120 chars.

export const clients: Client[] = [
  {
    slug: "jk-super-cement",
    name: "JK Super Cement",
    years: "2025 to present",
    line: "Branded IPs and campaigns: the JK Super Podcast, Xpert Sahab, and an award-winning IPL film.",
  },
  {
    slug: "jk-maxx-paints",
    name: "JK Maxx Paints",
    years: "2025 to present",
    line: "An original social IP and a celebrity campaign fronted by Akshay Kumar.",
  },
  {
    slug: "numer",
    name: "Numer",
    years: "Earlier work",
    line: "Influencer campaigns and product launches for a gaming-audio brand. 8.6M+ reached in 90 days.",
  },
  {
    slug: "hoppup",
    name: "HoppUp",
    years: "2022 to 2024",
    line: "Marketing Lead for brand, social, influencer, and launch campaigns in consumer audio.",
  },
  {
    slug: "vera-cgapp",
    name: "Vera / CGAPP",
    years: "2024 to 2025",
    line: "Business development, marketing, and eco-friendly events for sustainability-led offerings.",
  },
  {
    slug: "fashion-tv-india",
    name: "Fashion TV India",
    years: "During undergraduate studies",
    line: "PR and media internship: communication, outreach, and influencer coordination.",
  },
];

export function getClient(slug: string): Client | undefined {
  return clients.find((c) => c.slug === slug);
}
