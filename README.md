# Jahanvi Sharma — Portfolio

A cinematic, single-page portfolio for **Jahanvi Sharma, Production Head at 18.5 Creative Solutions**, with a dedicated route per case study. Designed as a marketing artifact in its own right — the design system, codenamed **TALLY**, treats her real footage as the surface and one live broadcast *tally light* as the page's nervous system.

Built with **Next.js 16 (App Router) · TypeScript · Tailwind v4 · Framer Motion · GSAP/ScrollTrigger · Lenis**, shipped as a fully static export.

---

## Local development

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production static export → ./out
npm run typecheck    # tsc --noEmit
```

`npm run build` emits a fully static site to `out/` that can be served by any static host.

---

## Deploy

The site is a static export, so both targets are first-class.

### Netlify (primary)
A `netlify.toml` is committed (build `npm run build`, publish `out`, Node 22, caching + security headers). From a GitHub repo:

1. **Add new site → Import an existing project → connect GitHub → pick the repo.**
2. Build settings are auto-detected from `netlify.toml`. Deploy.
3. (Optional) add a custom domain; confirm HTTPS.

### Vercel (alternative)
Next.js deploys natively, zero config:

```bash
npx vercel        # preview
npx vercel --prod # production
```

### GitHub (first push)
```bash
git add -A && git commit -m "Portfolio: initial build"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

> Before going live, set the production domain in `src/data/site.ts` (`meta.url`) so canonical URLs, Open Graph tags, and the sitemap point at the real host.

---

## Assets still needed (the TODO list)

The site ships with tasteful, on-brand placeholders (graded "standby" frames, styled wordmarks) and clearly-labelled `TODO`s. Drop these in to finish it:

1. ~~**Hero showreel**~~ ✅ **Done** — the supplied clip is transcoded to a lean MP4 (2.0 MB, faststart) + VP9 WebM (1.3 MB) + poster (`public/media/`), wired as a muted, looping, `playsInline` autoplay background in `src/components/sections/Hero.tsx`. Swap `HERO_REEL` to replace it. _(A higher-impact montage can replace it any time.)_
2. **Per-case-study media** — 2–4 stills/thumbnails (and any public video links) for each of: JK Super Podcast, Xpert Sahab, Shade Shastra, Akshay Kumar campaign, LSG film, HoppUp, Number, Together.
3. **Client / brand logos** — SVG / transparent PNG for JK Super Cement, JK Maxx Paints, Lucknow Super Giants, JioHotstar, HoppUp, Number, Together, Fashion TV India (Flipkart, Innovate optional). Styled names render until then.
4. **Portrait** — one high-res photo for the About section.
5. ~~**LinkedIn URL**~~ ✅ **Done** — wired in `src/data/site.ts`.
6. **Resume PDF** — drop at `public/Jahanvi-Sharma-CV.pdf` (the "Download CV" button points there).
7. **Award proof / photo** for the JioHotstar Silver, if available.
8. **Editing tools** she actually uses (Premiere Pro / After Effects / DaVinci / CapCut) — add to `src/data/brands.ts` (`tools`).
9. **Confirm primary email** is `jahanvis.work@gmail.com` (assumed yes).
10. **Fashion TV internship dates** — `src/data/experience.ts`.

All content (copy + the only permitted metrics) lives in `src/data/`. See `CLAUDE.md` for architecture and the design-system rules.

---

## Accessibility & performance
Semantic landmarks, one `h1` per page, skip link, visible focus, focus-trapped menu + reel lightbox (Esc + scroll-lock), and a complete `prefers-reduced-motion` fallback (the site is fully legible with all motion off). Self-hosted fonts (preloaded, `font-display: swap`), static export, and code-split client islands keep it fast.
