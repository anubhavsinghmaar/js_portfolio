import type { MetadataRoute } from "next";
import { work } from "@/data/work";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.meta.url;
  const routes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    ...work.map((w) => ({
      url: `${base}/work/${w.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
  return routes;
}
