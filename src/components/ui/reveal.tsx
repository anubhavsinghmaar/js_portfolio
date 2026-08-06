"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

const HELD = [0.16, 1, 0.3, 1] as const; // expo-out, held landing

/** Generic block reveal: opacity + small rise on first inView. Static under
 *  reduced motion (renders complete, no transition). */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.65, ease: HELD, delay }}
    >
      {children}
    </motion.div>
  );
}

/** A single heading line that rises out of a clip-mask - the title-card reveal.
 *  Compose several with staggered `delay` for multi-line headings. */
export function RevealHeading({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();

  if (reduced) return <span className={cn("block", className)}>{children}</span>;

  return (
    <span ref={ref} className="block overflow-hidden pb-[0.08em]">
      <motion.span
        data-reveal
        className={cn("block", className)}
        initial={{ y: "110%" }}
        animate={inView ? { y: 0 } : undefined}
        transition={{ duration: 0.7, ease: HELD, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}
