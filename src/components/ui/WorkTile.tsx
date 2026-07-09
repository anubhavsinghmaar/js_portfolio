"use client";

import Link from "next/link";
import { useState } from "react";
import type { CaseStudy } from "@/data/types";
import { FrameBrackets, Slate } from "@/components/ui/layout";
import { cn } from "@/lib/utils";

/** Graded poster fill — stands in for real footage until the asset arrives. */
function GradeFill() {
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 100% at 30% 20%, #20242a 0%, #15171a 48%, #0d0f11 86%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0 26px, var(--color-ink) 26px 27px)",
        }}
      />
    </>
  );
}

export function WorkTile({
  study,
  index,
  ratio = "16 / 9",
  className,
  titleClass = "text-[clamp(1.5rem,2.4vw,2.25rem)]",
}: {
  study: CaseStudy;
  index: number;
  ratio?: string;
  className?: string;
  titleClass?: string;
}) {
  const [hover, setHover] = useState(false);
  const slateItems = [
    study.client,
    ...study.category.split("·").map((s) => s.trim()),
  ];

  return (
    <Link
      href={`/work/${study.slug}`}
      className={cn("group relative block focus-visible:outline-none", className)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      data-cursor="play"
      aria-label={`${study.title} — ${study.client}. ${study.role ?? ""}${
        study.headline
          ? ` ${study.headline.value} ${study.headline.label}.`
          : ""
      } Open case study.`}
    >
      {/* footage frame (decorative for AT — the link's aria-label names it) */}
      <div
        aria-hidden="true"
        className="relative w-full overflow-hidden bg-surface ring-1 ring-hairline/70 transition-colors duration-100 group-hover:bg-surface-2 group-focus-visible:ring-ink-muted"
        style={{ aspectRatio: ratio }}
      >
        <GradeFill />

        {/* index — true sequence marker, legitimate here */}
        <span className="slate-label absolute left-4 top-3 z-10">
          {String(index).padStart(2, "0")}
        </span>

        {/* award badge (no red, no amber — those are reserved) */}
        {study.award ? (
          <span className="slate-label absolute right-4 top-3 z-10 inline-flex items-center gap-1.5 border border-hairline bg-bg/60 px-2 py-1 backdrop-blur-sm">
            <span aria-hidden="true">▲</span> Silver · JioHotstar
          </span>
        ) : null}

        {/* play affordance — reinforced on hover/focus; link is always reachable */}
        <span
          className="absolute inset-0 z-10 grid place-items-center opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          aria-hidden="true"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-ink/80 bg-bg/30 backdrop-blur-sm">
            <span
              className="ml-1 block h-0 w-0"
              style={{
                borderTop: "8px solid transparent",
                borderBottom: "8px solid transparent",
                borderLeft: "13px solid var(--color-ink)",
              }}
            />
          </span>
        </span>

        {/* lower-third slate riding the bottom edge */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4">
          <div
            className="absolute inset-x-0 bottom-0 h-24"
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(to top, rgba(11,12,14,.85), transparent)",
            }}
          />
          <Slate items={slateItems} className="relative" />
          <span className="slate-label relative hidden items-center gap-1.5 text-ink sm:inline-flex">
            View <span aria-hidden="true">↗</span>
          </span>
        </div>

        <FrameBrackets active={hover} />
      </div>

      {/* caption: title · role · headline metric */}
      <div aria-hidden="true" className="mt-4 flex items-start justify-between gap-5">
        <div className="min-w-0">
          <h3
            className={cn(
              "font-display leading-tight transition-colors duration-150",
              titleClass
            )}
          >
            {study.title}
          </h3>
          {study.role ? (
            <p className="mt-1.5 max-w-[44ch] text-[0.95rem] text-ink-muted">
              {study.role}
            </p>
          ) : null}
        </div>

        {study.headline ? (
          <div className="shrink-0 text-right" aria-label={study.headline.aria}>
            <div className="font-mono text-[clamp(1.25rem,2vw,1.9rem)] leading-none tabular-nums">
              {study.headline.value}
            </div>
            <div className="slate-label mt-1.5">{study.headline.label}</div>
          </div>
        ) : null}
      </div>
    </Link>
  );
}
