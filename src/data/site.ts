// Central site configuration: identity, contact, nav, and metadata.
// TODO placeholders are surfaced to the owner in the final asset list.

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

  // TODO: resume PDF dropped at /public/Jahanvi-Sharma-CV.pdf
  cvPath: "/Jahanvi-Sharma-CV.pdf",

  education: {
    degree: "BA, Journalism and Mass Communication",
    school: "Guru Gobind Singh Indraprastha University",
    period: "2019–2022",
    note: "CGPA 9.0/10",
  },

  meta: {
    title: "Jahanvi Sharma — Production Head & Branded Content Producer",
    description:
      "Jahanvi Sharma is a Production Head and branded-content producer who turns brand ideas into IPs people actually watch — from first script to final cut for JK Super Cement, JK Maxx Paints, and more.",
    // Deploy base URL — used for canonical, Open Graph, and the sitemap.
    // Currently GitHub Pages. Change to a custom domain (root) if you add one.
    url: "https://anubhavsinghmaar.github.io/js_portfolio",
    ogImage: "/og.jpg",
  },

  nav: [
    { label: "Work", href: "#work" },
    { label: "Impact", href: "#impact" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    // Section 9.1 — primary positioning.
    headline: "Brand stories, built to be watched.",
    sub: "Jahanvi Sharma — Production Head at 18.5 Creative Solutions. I take branded content from first script to final cut for JK Super Cement, JK Maxx Paints, and more.",
  },

  // Section 9.2 — bio, verbatim. The education line is `education` above.
  bio: [
    "I'm a creative producer and content lead who turns brand ideas into stories worth watching. As Production Head at 18.5 Creative Solutions, I run branded content and digital IPs end to end — from the first script to the final cut — for brands like JK Super Cement and JK Maxx Paints. Before production, I spent years building and scaling brands across social, influencer, and performance marketing. I care about the craft, the numbers, and the way an audience feels when the video ends.",
  ],

  // The award, as one restrained line tied to the actual film (never a badge wall).
  aboutAward:
    "JK Super Cement × Lucknow Super Giants — Silver at the JioHotstar Re.Imagine Awards.",

  contact: {
    // Section 9.8
    headline:
      "Have a brief, a brand, or a wild idea? Let's make something worth watching.",
  },
} as const;
