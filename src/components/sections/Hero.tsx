"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { FrameBrackets } from "@/components/ui/layout";

const HELD = [0.16, 1, 0.3, 1] as const;

// Hero showreel - muted, looping background (blueprint §1: 15–30s, muted,
// 16:9, static still as fallback). WebM first for Chromium/Android; MP4
// (faststart) is the universal iOS/Safari fallback; the poster paints
// instantly while the clip streams in.
const HERO_REEL: { mp4: string; webm: string; poster: string } | null = {
  mp4: asset("/media/hero-reel.mp4"),
  webm: asset("/media/hero-reel.webm"),
  poster: asset("/media/hero-reel-poster.jpg"),
};

function ClipLine({
  children,
  delay,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  // CSS-driven so the hero copy paints on first render (LCP), never waiting
  // for the JS bundle. Reduced motion collapses via the global blanket rule.
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <span
        className={`rise-on-load ${className ?? ""}`}
        style={{ animationDelay: `${delay}s` }}
      >
        {children}
      </span>
    </span>
  );
}

/** The single kinetic typographic moment - "watched." thickens 480 → 680. */
function WatchedWord({ reduced }: { reduced: boolean }) {
  if (reduced) return <span style={{ fontWeight: 680 }}>watched.</span>;
  return (
    <motion.span
      style={{ display: "inline-block", fontWeight: 480 }}
      animate={{ fontWeight: 680 }}
      transition={{ duration: 0.9, ease: HELD, delay: 1.05 }}
    >
      watched.
    </motion.span>
  );
}

function HeroMedia({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let tx = 0,
      ty = 0,
      x = 0,
      y = 0;
    const loop = () => {
      raf = 0;
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.transform = `scale(1.06) translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1)
        raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 12;
      ty = (e.clientY / window.innerHeight - 0.5) * 12;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  if (HERO_REEL) {
    return (
      <div className="absolute inset-0 overflow-hidden" style={{ background: "#101114" }}>
        <video
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "saturate(0.95) brightness(0.9)" }}
          autoPlay={!reduced}
          muted
          loop
          playsInline
          preload={reduced ? "none" : "auto"}
          poster={HERO_REEL.poster}
          aria-hidden="true"
        >
          <source src={HERO_REEL.webm} type="video/webm" />
          <source src={HERO_REEL.mp4} type="video/mp4" />
        </video>
      </div>
    );
  }

  // Fallback: a pastel standby frame if the reel is ever removed.
  return (
    <div className="absolute inset-0 overflow-hidden bg-bg">
      <div ref={ref} className="wash wash--powder will-change-transform" style={{ transform: "scale(1.06)" }} />
      <FrameBrackets className="inset-[max(var(--safe-x),2rem)]" />
    </div>
  );
}

/**
 * Blueprint §1 block 1 - full-width hero. Video behind; name as H1, one
 * positioning line (≤90 chars), a role chip, and two buttons over it. The
 * footage stays true (filmic) while the rest of the page lifts to daylight -
 * hero copy sits on --on-footage with a legibility scrim.
 */
export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-screen min-h-[100dvh] flex-col overflow-hidden"
    >
      <HeroMedia reduced={reduced} />

      {/* letterbox bars - paper, so the frame reads as a graded insert */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bg-bg"
        style={{ height: "var(--letterbox)", zIndex: 2 }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 bg-bg"
        style={{ height: "var(--letterbox)", zIndex: 2 }}
      />

      {/* Legibility scrims. The footage is bright, so instead of dimming the
          whole frame we bed only the copy zone (lower-left): a bottom-up wash
          plus a left-side wash. The right/top of the frame stays open and
          bright, which is the point of the daylight grade. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 1,
          background:
            "linear-gradient(to top, rgba(10,11,14,.86) 0%, rgba(10,11,14,.62) 30%, rgba(10,11,14,.30) 58%, rgba(10,11,14,.06) 78%, rgba(10,11,14,0) 92%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 1,
          background:
            "linear-gradient(to right, rgba(10,11,14,.70) 0%, rgba(10,11,14,.44) 40%, rgba(10,11,14,.12) 70%, rgba(10,11,14,0) 85%)",
        }}
      />
      {/* a touch of top shade so the fixed chrome keeps its footing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{
          zIndex: 1,
          background:
            "linear-gradient(to bottom, rgba(10,11,14,.34), rgba(10,11,14,0))",
        }}
      />

      <div
        className="safe-x relative flex flex-1 flex-col justify-end pb-[calc(var(--letterbox)+3.5rem)] pt-[calc(var(--letterbox)+4rem)] sm:pb-[calc(var(--letterbox)+4.5rem)]"
        style={{
          zIndex: 3,
          color: "var(--on-footage)",
          // The footage moves, so brightness under the copy shifts frame to
          // frame. A soft shadow keeps the type readable over the brightest
          // clouds without darkening the whole frame further.
          textShadow: "0 1px 2px rgba(10,11,14,.34), 0 2px 18px rgba(10,11,14,.4)",
        }}
      >
        {/* role chip */}
        <motion.p
          data-reveal
          className="slate-label mb-5 inline-flex w-fit items-center gap-2 rounded-[2px] border border-white/25 bg-black/25 px-3 py-1.5"
          style={{ color: "var(--on-footage)" }}
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: HELD, delay: 0.15 }}
        >
          <span
            aria-hidden="true"
            className="block h-[6px] w-[6px] rounded-full"
            style={{ background: "var(--color-tally)" }}
          />
          {site.hero.chip}
        </motion.p>

        {/* name as H1 */}
        <h1 className="font-display max-w-[14ch] text-[clamp(3rem,7.5vw,7rem)] leading-[0.96]">
          <ClipLine delay={0.2}>{site.hero.headline}</ClipLine>
        </h1>

        {/* positioning line */}
        <p className="font-display mt-5 max-w-[22ch] text-[clamp(1.35rem,2.6vw,2.2rem)] leading-[1.1] opacity-95">
          <ClipLine delay={0.42}>
            Brand stories, built to be <WatchedWord reduced={reduced} />
          </ClipLine>
        </p>

        {/* buttons */}
        <motion.div
          data-reveal
          className="mt-9 flex flex-wrap items-center gap-4"
          // buttons carry their own surfaces - no inherited text shadow
          style={{ textShadow: "none" }}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: HELD, delay: 0.7 }}
        >
          <Link
            href={site.hero.ctas[0].href}
            className="inline-flex min-h-[44px] items-center rounded-[2px] border border-white/85 bg-white/95 px-6 py-3 font-display text-[1rem] leading-none text-ink transition-colors duration-100 ease-[cubic-bezier(0.4,0,1,1)] hover:bg-transparent hover:text-white"
          >
            {site.hero.ctas[0].label}
          </Link>
          <Link
            href={site.hero.ctas[1].href}
            className="inline-flex min-h-[44px] items-center rounded-[2px] border border-white/45 px-6 py-3 font-display text-[1rem] leading-none transition-colors duration-100 ease-[cubic-bezier(0.4,0,1,1)] hover:border-white/85 hover:bg-white/95 hover:text-ink"
            style={{ color: "var(--on-footage)" }}
          >
            {site.hero.ctas[1].label}
          </Link>
        </motion.div>
      </div>

      {/* quiet scroll cue - desktop/fine-pointer only */}
      {!reduced ? (
        <motion.div
          aria-hidden="true"
          className="hero-scroll-cue absolute left-1/2 hidden -translate-x-1/2 sm:block"
          style={{ bottom: "0.9rem", zIndex: 3 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <span className="flex flex-col items-center gap-2">
            <span className="slate-label text-[10px]">Scroll</span>
            <motion.span
              className="block h-7 w-px bg-ink-muted"
              animate={{ scaleY: [0.3, 1, 0.3] }}
              transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
              style={{ transformOrigin: "top" }}
            />
          </span>
        </motion.div>
      ) : null}
    </section>
  );
}
