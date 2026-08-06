"use client";

import { useTally } from "@/lib/tally-context";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * The tally ANCHOR - a small ● ON AIR tag pinned top-right inside the
 * title-safe margin, present from the first frame. Breathes at a slow shutter
 * cadence; goes solid ("armed") while a metric rolls. The word "ON AIR" is
 * always shown beside the dot, so the signal is never the sole carrier of
 * meaning (red-blind users lose nothing). Static solid under reduced motion.
 */
export function TallyTag({ className }: { className?: string }) {
  const { armed } = useTally();
  const reduced = useReducedMotion();
  const breathing = !armed && !reduced;

  return (
    <div
      className={cn(
        "pointer-events-none fixed flex items-center gap-2",
        className
      )}
      style={{
        zIndex: "var(--z-chrome)",
        top: "max(1.25rem, env(safe-area-inset-top))",
        right: "max(var(--safe-x), env(safe-area-inset-right))",
      }}
      role="status"
    >
      <span
        aria-hidden="true"
        className={cn(
          "tally-dot block h-[9px] w-[9px]",
          breathing ? "tally-dot--breathing" : "tally-dot--armed"
        )}
      />
      <span className="slate-label" style={{ color: "var(--color-ink)" }}>
        On&nbsp;Air
      </span>
    </div>
  );
}
