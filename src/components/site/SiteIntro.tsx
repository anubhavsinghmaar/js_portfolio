"use client";

/**
 * SITEINTRO — first-visit title card that dissolves into the hero.
 *
 * Edit-bay cold open: name + role on a black slate, a tiny mono timecode
 * counting up (00:00:00:00 → ~00:00:02:00) to set the bay tone, then a HELD
 * dissolve out into the page. NOT a spinner — it never blocks, never traps.
 *
 * - sessionStorage-gated ("tally-intro-seen"): once per session, first visit.
 * - Skippable: click anywhere or press any key.
 * - Reduced motion: sets the flag and renders nothing immediately.
 * - Locks body scroll while visible; always restores it on exit/unmount.
 * - Mount-guarded so the server / first paint render nothing (no hydration flash).
 */

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { useReducedMotion } from "@/lib/useReducedMotion";

const HELD = [0.16, 1, 0.3, 1] as const;

const SEEN_KEY = "tally-intro-seen";
const HOLD_MS = 1800; // on-screen dwell before the auto-dissolve
const TC_END_FRAMES = 48; // ~00:00:02:00 at 24fps
const TC_FPS = 24;

/** Frame count → SMPTE-style HH:MM:SS:FF, mono + zero-padded. */
function formatTimecode(totalFrames: number): string {
  const f = totalFrames % TC_FPS;
  const totalSeconds = Math.floor(totalFrames / TC_FPS);
  const s = totalSeconds % 60;
  const m = Math.floor(totalSeconds / 60) % 60;
  const h = Math.floor(totalSeconds / 3600);
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
}

export function SiteIntro() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [frames, setFrames] = useState(0);

  // Mount guard: decide on the client only, after first paint. Reading
  // sessionStorage + the reduced preference can only happen post-hydration,
  // so these are intentional mount-time setStates (SSR-safe).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client mount gate
    setMounted(true);

    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      // sessionStorage may be unavailable (privacy mode) — treat as unseen,
      // but the reduced-motion / dismiss paths still no-op gracefully.
    }

    if (seen) return;

    // Reduced motion: mark seen and never show the card.
    if (reduced) {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
      return;
    }

    setVisible(true);
  }, [reduced]);

  // Persist the seen flag + restore scroll. Stable across renders.
  const markSeen = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  const dismiss = useCallback(() => {
    setVisible(false);
  }, []);

  // Lock scroll + arm the auto-dismiss + wire skip affordances while visible.
  const autoTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = () => dismiss();
    window.addEventListener("keydown", onKey);

    autoTimer.current = setTimeout(dismiss, HOLD_MS);

    return () => {
      window.removeEventListener("keydown", onKey);
      if (autoTimer.current) clearTimeout(autoTimer.current);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, dismiss]);

  // Timecode roll: count frames up to the end mark while visible.
  useEffect(() => {
    if (!visible) return;
    let raf = 0;
    let t0: number | null = null;
    const tick = (now: number) => {
      if (t0 === null) t0 = now;
      const elapsedFrames = Math.round(((now - t0) / 1000) * TC_FPS);
      setFrames(Math.min(elapsedFrames, TC_END_FRAMES));
      if (elapsedFrames < TC_END_FRAMES) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  if (!mounted) return null;

  return (
    <AnimatePresence onExitComplete={markSeen}>
      {visible ? (
        <motion.div
          // Whole overlay is the skip target.
          onClick={dismiss}
          role="button"
          tabIndex={0}
          aria-label="Skip intro"
          className="safe-x fixed inset-0 flex cursor-pointer flex-col items-center justify-center bg-bg"
          style={{ zIndex: "var(--z-intro)" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.015, filter: "blur(1px)" }}
          transition={{ duration: 0.7, ease: HELD }}
        >
          {/* Skip affordance — mono, top-right corner. */}
          <span className="slate-label pointer-events-none absolute right-[max(var(--safe-x),env(safe-area-inset-right))] top-[max(var(--safe-x),2rem,env(safe-area-inset-top))] text-[10px]">
            Skip
          </span>

          {/* Title card. */}
          <motion.div
            className="flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: HELD, delay: 0.12 }}
          >
            <h2 className="font-display text-[clamp(2.5rem,7vw,5.25rem)] leading-[0.98]">
              {site.name}
            </h2>
            <p className="slate-label mt-5">{site.roleLine}</p>
          </motion.div>

          {/* Edit-bay timecode, settling under the card. */}
          <motion.span
            aria-hidden="true"
            className="font-mono absolute bottom-[max(var(--safe-x),2rem,env(safe-area-inset-bottom))] text-[0.8125rem] tabular-nums tracking-[0.08em] text-ink-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: HELD, delay: 0.3 }}
          >
            {formatTimecode(frames)}
          </motion.span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
