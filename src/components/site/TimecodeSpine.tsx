"use client";

import { useEffect, useRef } from "react";

const FPS = 24;
const RUNTIME_S = 96; // the page reads as a ~1:36 sequence

function frameToTimecode(totalFrames: number): string {
  const ff = totalFrames % FPS;
  const totalSeconds = Math.floor(totalFrames / FPS);
  const ss = totalSeconds % 60;
  const mm = Math.floor(totalSeconds / 60) % 60;
  const hh = Math.floor(totalSeconds / 3600);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(hh)}:${p(mm)}:${p(ss)}:${p(ff)}`;
}

const DURATION_TC = frameToTimecode(RUNTIME_S * FPS);

/**
 * The tally SPINE (graft from SAFE AREA). A fixed left rail carrying a live
 * film timecode and the tally-red playhead, whose vertical position is locked
 * to scroll progress. Decorative (aria-hidden) — the timecode conveys no
 * essential information, so it is hidden from assistive tech. One rAF-coalesced
 * scroll listener sets `--page-progress` for the playhead + the mobile line.
 * Works under reduced motion (the mark simply jumps, still reflecting scroll).
 */
export function TimecodeSpine() {
  const tcRef = useRef<HTMLSpanElement>(null);
  const tcMobileRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;

    const update = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      root.style.setProperty("--page-progress", String(p));
      const tc = frameToTimecode(Math.round(p * RUNTIME_S * FPS));
      if (tcRef.current) tcRef.current.textContent = tc;
      if (tcMobileRef.current) tcMobileRef.current.textContent = tc;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* vertical timecode spine — ≥ 480px */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-0 hidden h-[100dvh] flex-col items-center justify-between border-r border-hairline py-5 min-[480px]:flex"
        style={{
          width: "var(--spine-w)",
          left: "env(safe-area-inset-left)",
          paddingTop: "max(1.25rem, env(safe-area-inset-top))",
          zIndex: "var(--z-spine)",
        }}
      >
        <span className="slate-label text-[10px]">TC</span>

        <div className="relative w-full flex-1">
          {/* faint center line — the film edge */}
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-hairline" />

          {/* live timecode, reading down the strip */}
          <span
            ref={tcRef}
            className="font-mono absolute left-1/2 top-3 -translate-x-1/2 text-[11px] text-ink-muted"
            style={{ writingMode: "vertical-rl" }}
          >
            00:00:00:00
          </span>

          {/* the tally-red playhead, locked to scroll progress */}
          <span className="spine-playhead absolute left-0 right-0 -translate-y-1/2">
            <span className="block h-px w-full bg-tally" />
            <span
              className="absolute left-1/2 top-0 h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-tally"
              style={{ boxShadow: "0 0 8px rgba(224,30,38,.55)" }}
            />
          </span>
        </div>

        <span
          className="font-mono text-[10px] text-ink-muted"
          style={{ writingMode: "vertical-rl" }}
        >
          {DURATION_TC}
        </span>
      </aside>

      {/* mobile top progress line — < 480px */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 h-[3px] w-full min-[480px]:hidden"
        style={{ zIndex: "var(--z-spine)" }}
      >
        <span
          className="block h-full origin-left bg-tally"
          style={{ transform: "scaleX(var(--page-progress))" }}
        />
      </div>
    </>
  );
}
