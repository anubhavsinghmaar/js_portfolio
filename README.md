# Jahanvi Sharma - Portfolio

A cinematic, single-page portfolio for **Jahanvi Sharma, Production Head at 18.5 Creative Solutions**, with a dedicated route per case study. Designed as a marketing artifact in its own right - the design system, codenamed **TALLY**, treats her real footage as the surface and one live broadcast *tally light* as the page's nervous system.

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

Per the blueprint's asset checklist (§11). Items 1–5 unblock the home page.

1. ~~**Showreel cut**~~ ✅ **Done** - transcoded to MP4 (2.0 MB, faststart) + VP9 WebM (1.3 MB) + poster in `public/media/`, wired in `src/components/sections/Hero.tsx` (`HERO_REEL`).
2. ~~**Portrait photo**~~ ✅ **Done** - `public/media/portrait.jpg` (4:5 crop on About + the home strip).
3. **Six client logos** (1:1, monochrome) - for the two-doors panel and client hubs. Styled names render until then.
4. **Three featured cover clips** (or stills) - Xpert Sahab, Numer, Shade Shastra. Pastel standby frames render until then.
5. ~~**Resume PDF**~~ ✅ **Done** - `public/Jahanvi-Sharma-CV.pdf`.
6. **All video and post links** (blueprint §10) - hero episode + 3–5 more (Xpert Sahab), full episode + 4–6 reels + promo/teaser (JK Super Podcast), the LSG film + award still, the Akshay Kumar film, 3–4 Shade Shastra reels + key visual, HoppUp campaign stills, Vera / CGAPP event photographs.
7. **Numer creator handles**, confirmed spellings (Techno Sapien, Lazy Tech + others) and their post links.
8. **Numer timeline, product mapping and results** - plus the brief's constraint line and the "what I would do differently" close.
9. **HoppUp campaign names.**
10. ~~**Freelance client**~~ - dropped from the IA (resume shows `[Client Name]`); say the word to add it back.
11. **Eleven tool logos** - for the Tools page cards and the home teaser strip.
12. ~~**LinkedIn URL**~~ ✅ **Done** - wired in `src/data/site.ts`.
13. **Production URL** - set `site.meta.url` to the Netlify domain so canonical/OG/sitemap are correct.

**Copy still to review:** craft statements (§4), the Tools intro, the home tools-teaser line, and the Numer narrative are **drafts composed from verified facts** - every one is marked `DRAFT` in `src/data/` and is waiting on Jahanvi's own words.

All content (copy + the only permitted metrics) lives in `src/data/`. See `CLAUDE.md` for architecture and the design-system rules.

---

## Accessibility & performance
Semantic landmarks, one `h1` per page, skip link, visible focus, focus-trapped menu + reel lightbox (Esc + scroll-lock), and a complete `prefers-reduced-motion` fallback (the site is fully legible with all motion off). Self-hosted fonts (preloaded, `font-display: swap`), static export, and code-split client islands keep it fast.
