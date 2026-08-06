import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { BASE_PATH } from "@/lib/asset";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.meta.title,
    short_name: "Jahanvi Sharma",
    description: site.meta.description,
    start_url: `${BASE_PATH}/`,
    display: "standalone",
    background_color: "#f6f3ee",
    theme_color: "#f6f3ee",
    icons: [
      { src: `${BASE_PATH}/favicon-192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: `${BASE_PATH}/favicon-512.png`, sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
