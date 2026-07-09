"use client";

import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * Infinite mono ticker — two duplicated tracks for a seamless loop, slowing on
 * hover. Under reduced motion it renders as a static, legible wrapped list
 * (no animation, nothing hidden).
 */
export function MarqueeRow({
  items,
  speedSeconds = 40,
  reverse = false,
  className,
  separator = "·",
}: {
  items: string[];
  speedSeconds?: number;
  reverse?: boolean;
  className?: string;
  separator?: string;
}) {
  const reduced = useReducedMotion();

  // A plain render helper (not a nested component) reused for both tracks.
  const renderItems = (hidden = false) =>
    items.map((item, i) => (
      <span
        key={(hidden ? "d" : "") + item + i}
        className="inline-flex items-center gap-6 pr-6"
      >
        {item}
        <span aria-hidden="true" className="opacity-30">
          {separator}
        </span>
      </span>
    ));

  if (reduced) {
    return (
      <div className={cn("slate-label flex flex-wrap items-center gap-x-5 gap-y-2", className)}>
        {items.map((item, i) => (
          <span key={item + i} className="inline-flex items-center gap-5">
            {item}
            <span aria-hidden="true" className="opacity-30">{separator}</span>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("group relative overflow-hidden", className)}>
      <div
        className={cn(
          "marquee-track group-hover:[animation-duration:120s]",
          reverse && "marquee-track--reverse"
        )}
        style={{ animationDuration: `${speedSeconds}s` }}
      >
        <span className="flex shrink-0 items-center">{renderItems()}</span>
        <span aria-hidden="true" className="flex shrink-0 items-center">
          {renderItems(true)}
        </span>
      </div>
    </div>
  );
}
