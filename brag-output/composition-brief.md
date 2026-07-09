# Hyperframes Composition Brief: Jahanvi Sharma Portfolio

## Objective
A ~20s cinematic broadcast-promo brag video for the Jahanvi Sharma portfolio, in its own TALLY design language.

## Output
- Composition directory: `brag-output/composition/`
- Rendered video: `brag-output/brag.mp4`
- Format: landscape — 1920x1080
- Duration: ~20s

## Source Material
- Project root: `/Users/anubhavs/Desktop/Personal/JS`
- Product: Jahanvi Sharma — Production Head & Branded Content Producer
- Tagline / strongest claim: "Brand stories, built to be watched."
- Recreate: the site's signature — breathing ● ON AIR tally, left timecode spine, metric counters rolling on graded frames, viewfinder brackets.
- Copy that must appear verbatim:
  - Brand stories, built to be watched.
  - Jahanvi Sharma · Production Head — 18.5 Creative Solutions
  - 80M+ · JK Super Podcast · organic views
  - Silver · JioHotstar Re.Imagine Awards
  - 8.6M+ · Number · accounts reached
  - JK Super Cement · JK Maxx Paints · Lucknow Super Giants · JioHotstar · Akshay Kumar · Flipkart

## Creative Direction
- Tone preset: cinematic
- Creative direction: broadcast control-room title sequence / showreel slate
- Angle: the site already looks like a broadcast bay; the video is its title sequence — the tally ignites, the timecode rolls, the real numbers arm, the clients flash.
- Hook: timecode starts + red ● ON AIR snaps on (the tally igniting).
- Outro: JS monogram resolves; tagline returns small; the tally pulses once; timecode freezes.
- Avoid: generic SaaS language, abstract filler, any visual not from TALLY, more than one red signal source.

## Visual Identity
- Background: #0B0C0E · Surfaces #15171A / #1E2125
- Text: #EAE7DF · muted #8A8F98 · hairline #2A2E34
- Accent (signal): #FF2D2D (tally) — dot, playhead, brackets, counter-arm ONLY
- Phosphor: #6FE7B7 (rolling counter digits only) · Maxx amber #F4B400 (not needed here)
- Display font: Clash Display (`assets/fonts/ClashDisplay-Variable.woff2`)
- Mono font: JetBrains Mono (`assets/fonts/JetBrainsMono-400/500.woff2`)
- Radius: frames 0, panels 4px. Two eases: HELD cubic-bezier(0.16,1,0.3,1), CUT cubic-bezier(0.4,0,1,1).

## Storyboard
See `brag-output/brag-plan.md` (5 scenes, hard edit-bay cuts + one crossfade). Persistent chrome (timecode spine, ON AIR tally, grain, letterbox) spans the whole duration to tie every scene to the site.

Scene summary:
1. Cold open / tally ignites — 3.2s
2. The claim ("watched." thickens) — 4.2s
3. Three metrics arm (80M+ / Silver / 8.6M+) — 6.0s
4. Client roster flash — 3.4s
5. JS monogram sign-off — 3.4s

## Audio
- Audio role: cinematic support — low building bed + broadcast SFX.
- Music: `assets/music/bed.mp3` (vol-10, ~110 BPM), volume ~0.5, 1.5s fade under the final logo (animate `volume` on the timeline).
- Music cue guidance: strong cues 15.82–20.19s; land the client roster + logo near 18.0–18.55s. Metric reveals at natural readable timing.
- Audio-coupled moments: tally beep (cold open + final), soft impact as each metric arms, counter ticks, one whoosh on the roster, final logo impact.
- SFX selection guidance: low high-frequency-risk interface/impact sounds; choose exact files after the visuals exist; copy chosen SFX into `assets/sfx/`.
- Audio-reactive: subtle optional tally-dot glow; no waveforms.

## Hyperframes Instructions
- Standalone `index.html`, sized root `#root` (1920x1080), one paused timeline `window.__timelines["main"]`.
- Persistent chrome clips span 0..end; scene clips are full-bleed `position:absolute; inset:0` direct children of root, hard cuts (back-to-back) + one crossfade (scene 4→5 on separate tracks).
- Counters via GSAP onUpdate writing textContent (deterministic, on the timeline). No clocks/random/network/repeat:-1. Self-host fonts via @font-face from `assets/fonts/`.
- `<audio>` (music + SFX) as direct root children; fades via timeline `volume` tweens.
- Run `npm run check` (lint + validate + inspect); fix all errors; then render.
