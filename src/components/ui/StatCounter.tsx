"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useTally } from "@/lib/tally-context";
import type { Stat } from "@/data/types";
import { cn } from "@/lib/utils";

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

const ROLL_MS = 1400;

/**
 * A metric, rendered as a broadcast readout. For `counter` stats: on scroll
 * into view (IntersectionObserver, 0.6) the tally ARMS (dot solid via context),
 * the digits roll 0 → final in phosphor green, then settle to ink and disarm.
 * Reduced motion renders the final value instantly, no roll, no phosphor.
 * The rolling digits are aria-hidden; an sr-only line carries the stable fact.
 */
export function StatCounter({
  stat,
  className,
}: {
  stat: Stat;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const { arm, disarm } = useTally();
  const ref = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);
  const armedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const [value, setValue] = useState(0);
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    if (stat.kind !== "counter" || stat.to == null) return;
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        io.disconnect();

        if (reduced) {
          setValue(stat.to as number);
          return;
        }

        arm();
        armedRef.current = true;
        setRolling(true);

        let t0: number | null = null;
        const tick = (now: number) => {
          if (t0 === null) t0 = now;
          const p = Math.min((now - t0) / ROLL_MS, 1);
          setValue((stat.to as number) * easeOutExpo(p));
          if (p < 1) {
            rafRef.current = requestAnimationFrame(tick);
          } else {
            rafRef.current = null;
            setValue(stat.to as number);
            setRolling(false);
            disarm();
            armedRef.current = false;
          }
        };
        rafRef.current = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      // Cancel any in-flight roll first, so its final tick can never run a
      // second disarm() and unbalance the shared tally counter.
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (armedRef.current) {
        disarm();
        armedRef.current = false;
      }
    };
  }, [stat, reduced, arm, disarm]);

  const srText = `${stat.aria ?? stat.display}. ${stat.label}${
    stat.sub ? ", " + stat.sub : ""
  }.`;

  const digits =
    stat.decimals && stat.decimals > 0
      ? value.toFixed(stat.decimals)
      : Math.round(value).toString();

  return (
    <div ref={ref} className={cn("flex flex-col", className)}>
      <span className="sr-only">{srText}</span>

      <div aria-hidden="true">
        <div className="leading-[0.9]">
          {stat.kind === "counter" ? (
            <span
              className="font-mono font-medium text-[clamp(2.5rem,5vw,4.5rem)] tabular-nums transition-colors duration-500"
              style={{ color: rolling ? "var(--color-phosphor)" : "var(--color-ink)" }}
            >
              {stat.prefix}
              {digits}
              {stat.suffix}
            </span>
          ) : null}

          {stat.kind === "highlight" ? (
            <span className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-none">
              {stat.display}
            </span>
          ) : null}

          {stat.kind === "label" ? (
            <span className="font-mono text-[clamp(1.6rem,3.4vw,2.6rem)] leading-none">
              {stat.display}
            </span>
          ) : null}
        </div>

        <div className="mt-4 flex flex-col gap-1">
          <span
            className="text-[1.0625rem] leading-snug"
            style={{ color: "var(--color-ink)" }}
          >
            {stat.label}
          </span>
          {stat.sub ? <span className="slate-label">{stat.sub}</span> : null}
        </div>
      </div>
    </div>
  );
}
