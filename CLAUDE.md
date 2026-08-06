# CLAUDE.md - Jahanvi Sharma Portfolio

Guide for working in this codebase.

## What this is
A multi-page portfolio for **Jahanvi Sharma - Production Head, 18.5 Creative Solutions**, built to her own layout blueprint (`jahanvi_portfolio_layout.md`). It must make a stranger believe in ten seconds that she produces branded content that earns attention at scale.

## Stack
- **Next.js 16** (App Router) + **TypeScript** + **Tailwind CSS v4**
- **motion** (Framer Motion) for component animation, **GSAP + ScrollTrigger** + **Lenis** for scroll (lazy-loaded, desktop-only)
- Static export: `next.config.ts` sets `output: "export"` → `out/` deploys to Netlify
- Self-hosted fonts via `next/font` (Clash Display + Supreme from Fontshare, JetBrains Mono via Google)

## Information architecture - "one library, two doors"
Every project is written **once** in `src/data/projects.ts` and tagged with a client and with crafts. Both doors lead to the same project pages.

```
/                       home (hero → proof bar → featured → two doors → tools teaser → about strip → contact)
/work/                  tabs: By Client / By Craft + an "all work" list
/work/[slug]/           project page template (5 project pages + the Numer case study)
/work/client/[client]/  client hub (×6)
/work/craft/[craft]/    craft page (×9)
/tools/                 11 expandable tool cards (her verbatim articles)
/about/                 bio, timeline, chips, education, skills, resume
/contact/               one line + details, no form
```

## The design system - "TALLY / DAYLIGHT"
The original dark spec is locked in `DESIGN-SPEC.json`; the palette was **re-graded light** (warm paper, near-black ink, pastel washes) while keeping every other decision. Tokens live in `src/app/globals.css` (`@theme`).

**Hard rules - do not break:**
- **Tally red `#E01E26`** is the ONE signal: the breathing ON-AIR dot (`TallyTag`), the spine playhead (`TimecodeSpine`), hover frame-brackets (`FrameBrackets active`), and the counter-arm (`StatCounter`). Never red as decoration.
- **Maxx amber `#D99800`** appears exactly once per document - only on JK Maxx Paints project pages (`ProjectLayout`, `isMaxx`).
- **Phosphor green `#0F7B5A`** only in rolling counter digits.
- **Pastel washes** (`.wash--rose|sage|powder`) stand in for footage that hasn't been supplied. Never a broken image.
- The **hero and footer bands keep real footage** - text there uses `--on-footage`, not the page ink.
- Fonts by role: `font-display` (Clash) = announcements only; `font-body` (Supreme) = reading; `font-mono` (JetBrains) = numbers/metadata. No serif, no Inter.
- Radius: footage frames `0`, panels `rounded-[4px]`, buttons `rounded-[2px]`. Never 16px bento.
- Two eases only: HELD `cubic-bezier(0.16,1,0.3,1)` (reveals), CUT `cubic-bezier(0.4,0,1,1)` (state flips).
- **Reduced motion is complete** - every motion system gates on `useReducedMotion` and `globals.css` has a blanket reduce rule.
- Base element styles go **inside `@layer base`** (see `globals.css`) - unlayered CSS silently beats Tailwind utilities.

## Layout of the code
```
src/
  app/                  routes (see IA above) + globals.css + sitemap/manifest
  components/
    site/               chrome: TimecodeSpine, TallyTag, Grain, CustomCursor, Nav, SiteIntro, FooterReel
    sections/           Hero, ProofBar, FeaturedWork, TwoDoors, ToolsTeaser, AboutStrip,
                        ContactBlock, Footer, ProjectLayout, NumerCaseStudy
    work/               WorkTabs (the By Client / By Craft doors)
    ui/                 layout (Section/Eyebrow/Slate/FrameBrackets), reveal, FrameFallback,
                        ProjectCard, MagneticButton, StatCounter, ReelLightbox
  lib/                  utils, fonts, asset (basePath), useReducedMotion, tally-context, SmoothScroll
  data/                 ALL content. Edit copy HERE, never in components.
public/media/           hero + footer reels, portrait
public/fonts/           self-hosted woff2
```

## Content & the golden rule
All copy lives in `src/data/*`, sourced from her blueprint, her resume, and the original verified copy deck. **Never invent metrics, clients, testimonials, or quotes.** Anything drafted rather than quoted is marked `DRAFT` in the data file and is awaiting her rewrite. Missing assets render labelled placeholders (search `to be added` / `TODO`).

## How to…
- **Add/edit copy:** edit the relevant file in `src/data/`.
- **Add a project:** append a `WorkItem` to `src/data/projects.ts` - it auto-appears on its client hub, every craft page it's tagged with, the all-work list, the sitemap, and the "next project" loop.
- **Add a craft/client:** append to `src/data/crafts.ts` / `clients.ts` (routes generate themselves).
- **The signature (tally):** `src/lib/tally-context.tsx` is the single source of truth; `StatCounter` arms/disarms it.

## Commands
- `npm run dev` - dev server (localhost:3000)
- `npm run build` - production static export → `out/`
- `npm run typecheck` - `tsc --noEmit`
- `npm run lint` - ESLint
