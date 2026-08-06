import type { NextConfig } from "next";

// Set for sub-path deploys (e.g. GitHub Pages: NEXT_PUBLIC_BASE_PATH=/js_portfolio).
// Empty for root deploys (Netlify / Vercel / local), so those are unaffected.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  // Pin the workspace root (a stray lockfile in the home dir confuses inference).
  turbopack: { root: __dirname },
  // Fully static, deployable to any host (Netlify, Vercel, GitHub Pages, static).
  output: "export",
  trailingSlash: true,
  images: {
    // Required for `output: "export"`. Real media is hand-optimized (AVIF/WebP).
    unoptimized: true,
  },
  // basePath prefixes routing + framework assets (/_next) when serving from a sub-path.
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
