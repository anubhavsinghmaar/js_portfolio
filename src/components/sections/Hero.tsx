"use client";

import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { FrameBrackets } from "@/components/ui/layout";
import { MarqueeRow } from "@/components/ui/MarqueeRow";

const HELD = [0.16, 1, 0.3, 1] as const;

// The client wordmarks that do the 10-second believing.
const CLIENT_TICKER = [
  "JK Super Cement",
  "Lucknow Super Giants",
  "JioHotstar",
  "Akshay Kumar",
  "Flipkart",
  "JK Maxx Paints",
];

// Hero showreel — muted, looping background. WebM (smaller) is offered first
// for Chromium/Android; MP4 (H.264, faststart) is the universal iOS/Safari
// fallback; the poster paints instantly while the clip streams in.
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
  // CSS-driven so the hero headline (the LCP element) paints on first render,
  // never waiting for the JS bundle. Reduced motion is handled by the global
  // blanket rule (animation collapses to its end state).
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

/** The single kinetic typographic moment — "watched" thickens 480 → 680. */
function WatchedWord({ reduced }: { reduced: boolean }) {
  if (reduced)
    return <span style={{ fontWeight: 680 }}>watched.</span>;
  return (
    <motion.span
      style={{ display: "inline-block", fontWeight: 480 }}
      animate={{ fontWeight: 680 }}
      transition={{ duration: 0.9, ease: HELD, delay: 1.15 }}
    >
      watched.
    </motion.span>
  );
}

function HeroMedia({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  // ~6px cursor-speed parallax on the still backdrop (fine pointer only).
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
      <div className="absolute inset-0 overflow-hidden bg-bg">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "saturate(0.85) brightness(0.92)" }}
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

  // Fallback: a graded standby backdrop — never AI-stock, never broken.
  return (
    <div className="absolute inset-0 overflow-hidden bg-bg">
      <div
        ref={ref}
        className="absolute inset-0 will-change-transform"
        style={{
          transform: "scale(1.06)",
          background:
            "radial-gradient(130% 100% at 50% 22%, #1c1f23 0%, #15171a 42%, #0c0e10 78%, #0b0c0e 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0 38px, var(--color-ink) 38px 39px)",
          }}
        />
      </div>
      {/* kept in the upper band so it never competes with the lower-left claim */}
      <div className="absolute inset-x-0 top-[22%] flex justify-center">
        <div className="flex flex-col items-center gap-3 opacity-40">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-hairline">
            <span
              className="ml-0.5 block h-0 w-0"
              style={{
                borderTop: "6px solid transparent",
                borderBottom: "6px solid transparent",
                borderLeft: "10px solid var(--color-ink-muted)",
              }}
            />
          </span>
          <span className="slate-label">Showreel · to be added</span>
        </div>
      </div>
      <FrameBrackets className="inset-[max(var(--safe-x),2rem)]" />
    </div>
  );
}

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-screen min-h-[100dvh] flex-col overflow-hidden"
    >
      <HeroMedia reduced={reduced} />

      {/* letterbox bars */}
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

      {/* legibility scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 1,
          background:
            "linear-gradient(to top, rgba(11,12,14,.9) 0%, rgba(11,12,14,.35) 40%, rgba(11,12,14,.1) 64%, rgba(11,12,14,.45) 100%)",
        }}
      />

      {/* claim + sub, lower-left in title-safe */}
      <div
        className="safe-x relative flex flex-1 flex-col justify-end pb-[calc(var(--letterbox)+3.5rem)] pt-[calc(var(--letterbox)+4rem)] sm:pb-[calc(var(--letterbox)+6.5rem)]"
        style={{ zIndex: 3 }}
      >
        <h1 className="font-display max-w-[15ch] text-[clamp(2.75rem,6.2vw,6rem)] leading-[0.98]">
          <ClipLine delay={0.2}>Brand stories,</ClipLine>
          <ClipLine delay={0.34}>
            built to be <WatchedWord reduced={reduced} />
          </ClipLine>
        </h1>

        <motion.p
          data-reveal
          className="mt-7 max-w-[34ch] text-[1.0625rem] leading-relaxed sm:max-w-[48ch] sm:text-[1.15rem]"
          style={{ color: "color-mix(in oklab, var(--color-ink) 82%, transparent)" }}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: HELD, delay: 0.6 }}
        >
          {site.hero.sub}
        </motion.p>
      </div>

      {/* client ticker, bottom safe-area */}
      <div
        className="absolute inset-x-0 border-t border-hairline/60 py-3"
        style={{ bottom: "var(--letterbox)", zIndex: 3 }}
      >
        <div className="safe-x">
          <MarqueeRow items={CLIENT_TICKER} speedSeconds={46} separator="·" />
        </div>
      </div>

      {/* quiet scroll cue */}
      {!reduced ? (
        <motion.div
          aria-hidden="true"
          className="hero-scroll-cue absolute left-1/2 hidden -translate-x-1/2 sm:block"
          style={{ bottom: "calc(var(--letterbox) + 5rem)", zIndex: 3 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <span className="flex flex-col items-center gap-2">
            <span className="slate-label text-[10px]">Scroll</span>
            <motion.span
              className="block h-8 w-px bg-ink-muted"
              animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
              transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
              style={{ transformOrigin: "top" }}
            />
          </span>
        </motion.div>
      ) : null}
    </section>
  );
}
