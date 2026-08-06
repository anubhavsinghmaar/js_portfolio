import { cn } from "@/lib/utils";

/** A homepage section: title-safe horizontal gutters + an id anchor. Vertical
 *  rhythm is set per-section on purpose (cut rhythm, not a uniform stack). */
export function Section({
  id,
  children,
  className,
  tabIndex,
  "aria-label": ariaLabel,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  /** Set to -1 to make a section a focusable skip-link target. */
  tabIndex?: number;
  "aria-label"?: string;
}) {
  return (
    <section
      id={id}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      className={cn("safe-x relative outline-none", className)}
    >
      {children}
    </section>
  );
}

/** Section marker: a large ordinal beside a bold mono label, over a hairline
 *  rule. Sized so sections are easy to tell apart while scrolling.
 *  Deliberately no red - tally red is reserved for the one signal. */
export function Eyebrow({
  index,
  children,
  className,
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("w-full border-t border-hairline pt-4", className)}>
      <div className="flex items-baseline gap-4 sm:gap-5">
        {index ? (
          <span
            className="font-mono shrink-0 text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-none tabular-nums text-ink"
            aria-hidden="true"
          >
            {index}
          </span>
        ) : null}
        <span className="font-mono text-[clamp(0.9rem,1.4vw,1.15rem)] font-medium uppercase leading-none tracking-[0.14em] text-ink">
          {children}
        </span>
      </div>
    </div>
  );
}

/** A lower-third style metadata row: CLIENT · FORMAT · RUNTIME · PLATFORM. */
export function Slate({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <div className={cn("slate-label flex flex-wrap items-center", className)}>
      {items.map((item, i) => (
        <span key={item + i} className="inline-flex items-center">
          {i > 0 ? <span className="px-2 opacity-40" aria-hidden="true">·</span> : null}
          {item}
        </span>
      ))}
    </div>
  );
}

/** Viewfinder safe-area corner brackets around a footage frame.
 *  Turn tally-red when `active` (hover / armed). */
export function FrameBrackets({
  active = false,
  className,
}: {
  active?: boolean;
  className?: string;
}) {
  const color = active ? "var(--color-tally)" : "var(--color-hairline)";
  const base = "absolute h-3 w-3 transition-colors duration-100";
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-1.5", className)}
    >
      <span className={cn(base, "left-0 top-0 border-l border-t")} style={{ borderColor: color }} />
      <span className={cn(base, "right-0 top-0 border-r border-t")} style={{ borderColor: color }} />
      <span className={cn(base, "bottom-0 left-0 border-b border-l")} style={{ borderColor: color }} />
      <span className={cn(base, "bottom-0 right-0 border-b border-r")} style={{ borderColor: color }} />
    </div>
  );
}
