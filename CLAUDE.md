# CLAUDE.md — Jahanvi Sharma Portfolio

Guide for working in this codebase.

## What this is
A single-page cinematic portfolio for **Jahanvi Sharma — Production Head, 18.5 Creative Solutions**, plus a dedicated route per case study. Built as a **marketing artifact**: it must make a stranger believe in ten seconds that she produces branded content that earns attention at scale.

## Stack
- **Next.js 16** (App Router) + **TypeScript** + **Tailwind CSS v4**
- **motion** (Framer Motion) for component animation, **GSAP + ScrollTrigger** + **Lenis** for scroll
- Static export: `next.config.ts` sets `output: "export"` → `out/` deploys to any host
- Self-hosted fonts via `next/font` (Clash Display + Supreme from Fontshare, JetBrains Mono via Google)

## The design system — "TALLY"
Locked spec in `DESIGN-SPEC.json`. A graded edit-bay canvas where real footage is the surface and **one live broadcast tally light** is the page's entire nervous system. Tokens live in `src/app/globals.css` (`@theme`).

**Hard rules — do not break:**
- **Tally red `#FF2D2D`** is the ONE signal. Used ONLY by the signature: the breathing ON-AIR dot (`TallyTag`), the spine playhead (`TimecodeSpine`), hover frame-brackets (`FrameBrackets active`), and the counter-arm (`StatCounter`). Never red as decoration.
- **Maxx amber `#F4B400`** appears exactly once per document — only on JK Maxx Paints case-study pages (`CaseStudyLayout`, `isMaxx`).
- **Phosphor green `#6FE7B7`** only in rolling counter digits.
- Fonts by role: `font-display` (Clash) = announcements only; `font-body` (Supreme) = reading; `font-mono` (JetBrains) = numbers/metadata. No serif, no Inter.
- Radius: footage frames `0`, panels `rounded-[4px]`, buttons `rounded-[2px]`. Never 16px bento.
- Two eases only: HELD `cubic-bezier(0.16,1,0.3,1)` (reveals), CUT `cubic-bezier(0.4,0,1,1)` (state flips).
- **Reduced motion is complete** — every motion system gates on `useReducedMotion` (`src/lib/useReducedMotion.ts`) and `globals.css` has a blanket reduce rule. The static site must be fully legible.

## Layout of the code
```
src/
  app/
    layout.tsx          root: fonts, metadata, providers, chrome (spine, tally tag, grain, cursor, scrim)
    page.tsx            homepage section assembly
    work/[slug]/page.tsx  case-study route (generateStaticParams + generateMetadata)
    sitemap.ts          static sitemap
    globals.css         TALLY tokens + utilities (authoritative)
  components/
    site/               chrome: TimecodeSpine, TallyTag, Grain, CustomCursor, Nav, SiteIntro
    sections/           Hero, SelectedWork, Impact, Capabilities, Experience, Brands, Tools,
                        About, Contact, Footer, CaseStudyLayout
    ui/                 primitives: layout (Section/Eyebrow/Slate/FrameBrackets), reveal,
                        FrameFallback, MarqueeRow, MagneticButton, StatCounter, WorkTile, ReelLightbox
  lib/                  utils (cn, formatViews), fonts, useReducedMotion, useCountUp, tally-context, SmoothScroll
  data/                 ALL content (verbatim from the brief). Edit copy HERE, never in components.
public/fonts/           self-hosted woff2
```

## Content & the golden rule
All copy/metrics live in `src/data/*` and are **verbatim from the brief** (`Jahanvi-Sharma-Portfolio-MASTER-PROMPT-FINAL.md`). **Never invent metrics, clients, testimonials, or quotes.** Every missing asset is a labelled `TODO` (search `TODO` / `to be added`). The TODO list is in `README.md`.

## How to…
- **Add/edit copy:** edit the relevant file in `src/data/`.
- **Add a case study:** append a `CaseStudy` to `src/data/work.ts` (it auto-generates its route, sitemap entry, and "next project" loop).
- **The signature (tally):** `src/lib/tally-context.tsx` is the single source of truth; `StatCounter` arms/disarms it.

## Commands
- `npm run dev` — dev server (localhost:3000)
- `npm run build` — production static export → `out/`
- `npm run typecheck` — `tsc --noEmit`
- `npm run lint` — ESLint
