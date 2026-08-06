# NOTES - Jahanvi Sharma Portfolio build

Scratchpad of directions tried, decisions made, and rejections (so we don't loop).

## Decisions locked
- **Stack:** Next.js 16 (App Router) + TypeScript + Tailwind v4 + `motion` (Framer Motion) + GSAP/ScrollTrigger + Lenis. Static export (`output: "export"`) → deployable to any host (Netlify/Vercel/static). Self-hosted fonts via `next/font`.
- **No shadcn:** bespoke components serve this design better and keep the bundle lean for the perf budget. Accessibility primitives (focus trap, dialog) hand-built. (Brief's flexibility clause invoked.)
- **Content:** all copy verbatim from Section 9, wired into `src/data/*`. No fabricated numbers. Every gap is a labelled TODO.

## Design direction
- Decided by the background design workflow (`jahanvi-design-direction`): 4 parallel directions grounded in her world (the cut/edit-bay, the grade/colorist, the signal/broadcast, the frame/cinema) → adversarial art-director critique → one locked spec.
- Anti-slop rails held: NOT cream+serif+terracotta, NOT near-black+single-neon, NOT broadsheet.

### Locked spec - TALLY (winner of 4 explored directions)
"A graded edit-bay canvas where her real footage is the surface and one live broadcast tally light is the page's nervous system." Full spec in `DESIGN-SPEC.json`.
- **Palette:** graded near-black `#0B0C0E` (a lighting/grade tool, not a mood) · surfaces `#15171A`/`#1E2125` · warm broadcast white `#EAE7DF` · ink-muted `#8A8F98` · the ONE signal tally-red `#FF2D2D` · phosphor `#6FE7B7` (counter digits only) · Maxx amber `#F4B400` (once, on JK Maxx pages) · hairline `#2A2E34`.
- **Type:** Clash Display (announcements) · Supreme (body) · JetBrains Mono (numbers/metadata). Self-hosted.
- **Signature - the tally:** breathing ●ON-AIR dot + the scroll-locked timecode-spine playhead + the counter-arm (digits roll phosphor→ink, dot goes solid). One red object, everything else quiet.
- **Grafts:** SMPTE safe-area gutters + hero letterbox; footage-stays-true (chrome carries signal, not footage).
- **Hero kinetic moment:** the single weight-axis tween is on the word **"watched."** (480→680) - copy deck verbatim, retargeted from the spec's "attention".

## Status - DONE
- Build green (`next build` → 12 static pages), typecheck + lint clean.
- Lighthouse (case-study, desktop): **Perf 97 · A11y 100 · Best Practices 100 · SEO 100** (FCP 0.3s, LCP 1.2s, CLS 0).
- Verified across 360/390/1440 + case study + nav sheet + Maxx amber; adversarial 4-dimension review run, all real findings fixed.
- OG image generated in-language; favicon, sitemap, robots, netlify.toml, README, CLAUDE.md written.

## Rejected / avoided
- Template hero (big number + small label + gradient) - explicitly avoided per Section 6.3.
- Inter-everywhere typography.

## Open TODOs (assets owner must supply) - see ASSETS section in README at the end
- Hero reel + poster, per-case-study media, brand logos, portrait, LinkedIn URL, CV PDF, award proof, editing tools, confirm email.
