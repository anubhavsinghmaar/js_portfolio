"use client";

import Link from "next/link";
import { useState } from "react";
import type { WorkItem } from "@/data/types";
import { getClient } from "@/data/clients";
import { projectHref } from "@/data/projects";
import { FrameBrackets, Slate } from "@/components/ui/layout";
import type { Wash } from "@/components/ui/FrameFallback";
import { cn } from "@/lib/utils";

/**
 * A project card: pastel standby cover (until real stills/loops arrive),
 * mono slate on the frame, then title · client · role chips · a one-line hook.
 * `size="feature"` is the full-width home stack; `size="grid"` is hubs/craft
 * pages. Hover arms the viewfinder brackets (the global tally signature).
 */
export function ProjectCard({
  project,
  wash = "powder",
  size = "grid",
  /** Optional per-context line (e.g. the craft-specific line). */
  line,
  className,
}: {
  project: WorkItem;
  wash?: Wash;
  size?: "feature" | "grid";
  line?: string;
  className?: string;
}) {
  const [hover, setHover] = useState(false);
  const client = getClient(project.client);
  const feature = size === "feature";

  return (
    <Link
      href={projectHref(project)}
      className={cn("group relative block focus-visible:outline-none", className)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      data-cursor="play"
      aria-label={`${project.title} — ${client?.name}. ${line ?? project.hook} Open ${
        project.kind === "hub-only" ? "client page" : "project"
      }.`}
    >
      {/* cover frame (decorative for AT — the link's aria-label names it) */}
      <div
        aria-hidden="true"
        className="relative w-full overflow-hidden bg-surface ring-1 ring-hairline transition-shadow duration-100 group-hover:shadow-[0_10px_40px_-18px_rgba(30,31,35,0.28)] group-focus-visible:ring-ink"
        style={{ aspectRatio: feature ? "21 / 9" : "16 / 9" }}
      >
        <div className={cn("wash", `wash--${wash}`)} />

        {/* play affordance */}
        <span className="absolute inset-0 z-10 grid place-items-center opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/30 bg-surface/60">
            <span
              className="ml-1 block h-0 w-0"
              style={{
                borderTop: "7px solid transparent",
                borderBottom: "7px solid transparent",
                borderLeft: "11px solid var(--color-ink)",
              }}
            />
          </span>
        </span>

        {/* lower-third slate riding the bottom edge */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4">
          <Slate items={[client?.name ?? "", project.period]} />
          <span className="slate-label hidden items-center gap-1.5 text-ink sm:inline-flex">
            View <span aria-hidden="true">↗</span>
          </span>
        </div>

        <FrameBrackets active={hover} />
      </div>

      {/* caption */}
      <div aria-hidden="true" className="mt-4 flex flex-col gap-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3
            className={cn(
              "font-display leading-tight",
              feature
                ? "text-[clamp(1.6rem,2.8vw,2.5rem)]"
                : "text-[clamp(1.2rem,1.8vw,1.6rem)]"
            )}
          >
            {project.title}
          </h3>
          {project.headline ? (
            <span className="font-mono text-[clamp(1.05rem,1.6vw,1.5rem)] tabular-nums">
              {project.headline.value}{" "}
              <span className="slate-label">{project.headline.label}</span>
            </span>
          ) : null}
        </div>

        {/* role chips */}
        <div className="flex flex-wrap gap-1.5">
          {project.roleChips.map((chip) => (
            <span
              key={chip}
              className="slate-label rounded-[2px] border border-hairline bg-surface px-2 py-1 text-[11px]"
            >
              {chip}
            </span>
          ))}
        </div>

        <p className="max-w-[62ch] text-[0.95rem] leading-relaxed text-ink-muted">
          {line ?? project.hook}
        </p>
      </div>
    </Link>
  );
}
