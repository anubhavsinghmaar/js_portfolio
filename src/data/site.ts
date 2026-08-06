// Central site configuration: identity, contact, nav, and metadata.

export const site = {
  name: "Jahanvi Sharma",
  firstName: "Jahanvi",
  role: "Production Head",
  company: "18.5 Creative Solutions",
  roleLine: "Production Head — 18.5 Creative Solutions",

  email: "jahanvis.work@gmail.com",
  emailHref: "mailto:jahanvis.work@gmail.com",

  phone: "+91 98719 21668",
  phoneHref: "tel:+919871921668",

  linkedin:
    "https://www.linkedin.com/in/jahanvi-sharma-071845241/" as string | null,

  location: "Delhi NCR, India",

  cvPath: "/Jahanvi-Sharma-CV.pdf",

  education: {
    degree: "BA, Journalism and Mass Communication",
    school: "Guru Gobind Singh Indraprastha University",
    period: "2019–2022",
    note: "CGPA 9.0/10",
  },

  /** Blueprint §8 block 4 — verbatim. */
  languages: "Works in Hindi and English.",

  meta: {
    title: "Jahanvi Sharma — Production Head & Branded Content Producer",
    description:
      "Jahanvi Sharma is a Production Head and branded-content producer who turns brand ideas into IPs people actually watch — from first script to final cut for JK Super Cement, JK Maxx Paints, and more.",
    // TODO: set to the Netlify production URL (or custom domain) when known.
    url: "https://anubhavsinghmaar.github.io/js_portfolio",
    ogImage: "/og.jpg",
  },

  /** Blueprint global: page order in navigation. Name (top-left) links home. */
  nav: [
    { label: "Work", href: "/work/" },
    { label: "Tools", href: "/tools/" },
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
  ],

  hero: {
    // Blueprint §1: name as H1; one positioning line ≤90 chars; role chip.
    headline: "Jahanvi Sharma",
    line: "Brand stories, built to be watched.",
    chip: "Production Head, 18.5 Creative Solutions",
    ctas: [
      { label: "See the work", href: "/work/" },
      { label: "Contact", href: "/contact/" },
    ],
  },

  // Section 9.2 of the original deck — verbatim, split into 3 paragraphs
  // (blueprint §8 asks for 3 short paragraphs).
  bio: [
    "I'm a creative producer and content lead who turns brand ideas into stories worth watching.",
    "As Production Head at 18.5 Creative Solutions, I run branded content and digital IPs end to end — from the first script to the final cut — for brands like JK Super Cement and JK Maxx Paints.",
    "Before production, I spent years building and scaling brands across social, influencer, and performance marketing. I care about the craft, the numbers, and the way an audience feels when the video ends.",
  ],

  /** Blueprint §1 block 6 — about strip, 3 lines. */
  aboutStrip: [
    "I'm a creative producer and content lead who turns brand ideas into stories worth watching.",
    "Production Head at 18.5 Creative Solutions.",
    "Delhi NCR · works in Hindi and English.",
  ],

  /** Blueprint §8 block 3 — verbatim chips. */
  whatIWorkOn: [
    "Branded content IPs",
    "Podcasts",
    "Campaign films",
    "Creator programmes",
  ],

  /** Resume SKILLS line — verbatim chips (blueprint §8 block 5). */
  skills: [
    "Creative Production",
    "Branded Content IPs",
    "Campaign Execution",
    "Content Strategy",
    "Script Development",
    "Pre-production",
    "Post-production",
    "Social Media Strategy",
    "Influencer Marketing",
    "Brand Management",
    "Business Development",
    "Client Coordination",
    "Event Execution",
    "Market Research",
    "Canva",
    "Adobe Photoshop",
  ],

  /** Blueprint §8 block 2 — the career timeline, one line each, verbatim. */
  experience: [
    "Production Head, 18.5 Creative Solutions, July 2025 to present",
    "Business Development, Events and Marketing, Vera / CGAPP, May 2024 to July 2025",
    "Marketing Lead, HoppUp, August 2022 to April 2024",
    "PR and Media Intern, Fashion TV India, during undergraduate studies",
  ],

  contact: {
    // Blueprint §9 — verbatim. No form, no rate enquiry.
    headline: "Open to production and content leadership roles.",
  },

  /** Blueprint §1 block 5 — tools teaser line, ≤140 chars. DRAFT. */
  toolsTeaser:
    "Eleven tools run under every IP I produce — AI for speed in the pipeline, never in place of the craft.",
} as const;
