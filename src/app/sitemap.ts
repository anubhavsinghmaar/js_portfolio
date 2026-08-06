import type { MetadataRoute } from "next";
import { pagedProjects } from "@/data/projects";
import { clients } from "@/data/clients";
import { crafts } from "@/data/crafts";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.meta.url;
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/work/`, changeFrequency: "monthly", priority: 0.9 },
    ...pagedProjects.map((p) => ({
      url: `${base}/work/${p.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...clients.map((c) => ({
      url: `${base}/work/client/${c.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...crafts.map((c) => ({
      url: `${base}/work/craft/${c.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${base}/tools/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact/`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
