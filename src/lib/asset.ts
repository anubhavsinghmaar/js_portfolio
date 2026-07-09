// Base-path–aware asset URLs.
//
// Next.js applies `basePath` automatically to <Link> navigation and framework
// assets under `/_next`, but NOT to raw URLs in <img>/<video>/<source>, CSS
// url(), or metadata. Those must be prefixed manually so the site works when
// served from a sub-path (e.g. GitHub Pages: /js_portfolio/). Set at build via
// NEXT_PUBLIC_BASE_PATH (inlined). Empty for root deploys (Netlify/Vercel/local).

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a root-absolute asset path with the deploy base path. */
export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}
