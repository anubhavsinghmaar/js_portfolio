import type { ExperienceItem } from "./types";

// Section 8 (#6) / Section 4 — a true reverse-chronological sequence.
export const experience: ExperienceItem[] = [
  {
    org: "18.5 Creative Solutions",
    role: "Production Head",
    period: "Jul 2025 — Present",
    current: true,
    points: [
      "Lead branded-content IPs and digital campaigns for JK Super Cement and JK Maxx Paints, from first script to final cut.",
      "Run post and short-form for the JK Super Podcast (80M+ organic views) and drive the Xpert Sahab IP (50 lakh+ avg views).",
    ],
  },
  {
    org: "Vera / CGAPP",
    role: "Business Development, Events & Marketing",
    period: "May 2024 — Jul 2025",
    points: [
      "Ran client meetings, partnership outreach, and BD for sustainability-focused products and events.",
      "Planned and executed eco-friendly events with partner organisations, coordinating stakeholders and clients.",
    ],
  },
  {
    org: "HoppUp",
    role: "Marketing Lead",
    period: "Aug 2022 — Apr 2024",
    points: [
      "Led brand marketing across social, influencer collaborations, launch campaigns, and audience growth.",
      "Grew the Instagram to 8.3M accounts reached in 30 days; directed brand films; wrote Flipkart product copy.",
    ],
  },
  {
    org: "Fashion TV India",
    role: "PR & Media Intern",
    // TODO: real internship dates
    period: "—",
    points: [
      "Supported PR communication, media outreach, influencer coordination, and promotional activity.",
    ],
  },
];
