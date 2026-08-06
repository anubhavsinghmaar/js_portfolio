import { cn } from "@/lib/utils";
import { FrameBrackets } from "./layout";

export type Wash = "rose" | "sage" | "powder";

/**
 * The on-brand placeholder for any footage/embed that isn't supplied yet.
 * Never a broken image — a soft pastel "standby" grade: wash fill, a whisper
 * of film-strip lines, viewfinder brackets, an optional play glyph, a
 * broadcast tag, and a mono caption. Leans into the medium instead of
 * apologising for a gap.
 */
export function FrameFallback({
  label = "Footage · to be added",
  tag = "Standby",
  ratio = "16 / 9",
  play = true,
  wash = "powder",
  className,
}: {
  label?: string;
  tag?: string;
  ratio?: string;
  play?: boolean;
  wash?: Wash;
  className?: string;
}) {
  return (
    <div
      className={cn("relative w-full overflow-hidden bg-surface", className)}
      style={{ aspectRatio: ratio }}
    >
      <div aria-hidden="true" className={cn("wash", `wash--${wash}`)} />

      {play ? (
        <div className="absolute inset-0 grid place-items-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/25 bg-surface/40">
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
        <span
          className="block h-[6px] w-[6px] rounded-full bg-ink-muted"
          aria-hidden="true"
        />
        {tag}
      </span>

      <span className="slate-label absolute bottom-3 left-4">{label}</span>

      <FrameBrackets />
    </div>
  );
}
