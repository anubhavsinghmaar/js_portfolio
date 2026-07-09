import { cn } from "@/lib/utils";
import { FrameBrackets } from "./layout";

/**
 * The on-brand placeholder for any footage that isn't supplied yet. Never a
 * broken image — a graded "standby" frame: master-monitor gradient, a whisper
 * of film-strip lines, viewfinder brackets, a play glyph, a broadcast tag, and
 * a mono caption. Leans into the medium instead of apologising for a gap.
 */
export function FrameFallback({
  label = "Footage · to be added",
  tag = "Standby",
  ratio = "16 / 9",
  play = true,
  className,
}: {
  label?: string;
  tag?: string;
  ratio?: string;
  play?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn("relative w-full overflow-hidden bg-surface", className)}
      style={{ aspectRatio: ratio }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 28%, #1e2125 0%, #15171a 46%, #0e1012 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0 23px, var(--color-ink) 23px 24px)",
        }}
      />

      {play ? (
        <div className="absolute inset-0 grid place-items-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-hairline">
            <span
              className="ml-1 block h-0 w-0"
              style={{
                borderTop: "7px solid transparent",
                borderBottom: "7px solid transparent",
                borderLeft: "11px solid var(--color-ink-muted)",
              }}
            />
          </span>
        </div>
      ) : null}

      <span className="slate-label absolute right-4 top-3 flex items-center gap-2">
        <span className="block h-[6px] w-[6px] rounded-full bg-ink-muted" aria-hidden="true" />
        {tag}
      </span>

      <span className="slate-label absolute bottom-3 left-4">{label}</span>

      <FrameBrackets />
    </div>
  );
}
