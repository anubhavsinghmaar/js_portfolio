"use client";

import { useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * A button/link that leans toward the cursor on hover. Used sparingly (the
 * contact CTA). No magnetism under reduced motion or on coarse pointers — it
 * simply behaves as a normal control.
 */
export function MagneticButton({
  href,
  children,
  className,
  onClick,
  ariaLabel,
  strength = 0.32,
  download,
  target,
  rel,
}: {
  href?: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
  strength?: number;
  download?: boolean;
  target?: string;
  rel?: string;
}) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  const onMove = (e: React.MouseEvent) => {
    if (reduced) return;
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  const classes = cn(
    "inline-flex items-center justify-center will-change-transform transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
    className
  );

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        aria-label={ariaLabel}
        download={download}
        target={target}
        rel={rel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
