"use client";

import Link from "next/link";
import { useState } from "react";
import type { WorkItem } from "@/data/types";
import { getClient } from "@/data/clients";
import { crafts } from "@/data/crafts";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/sections/Footer";
import { ReelLightbox } from "@/components/ui/ReelLightbox";
import { Eyebrow, Slate } from "@/components/ui/layout";
import { FrameFallback, type Wash } from "@/components/ui/FrameFallback";

const WASHES: Wash[] = ["powder", "rose", "sage"];

/**
 * Blueprint §5 — the project page template. Block sequence: hero → hook →
 * snapshot → the brief → what I did → the work → how it was made → result →
 * credits → next project. Text under 250 words; the videos carry the page
 * (placeholder frames until the §10 link map is supplied).
 */
export function ProjectLayout({
  project,
  next,
}: {
  project: WorkItem;
  next: WorkItem;
}) {
  const [reelOpen, setReelOpen] = useState(false);
  const client = getClient(project.client);
  // The ONE Maxx-amber moment — a single paint-stripe under the title,
  // only on JK Maxx Paints pages, exactly once per document.
  const isMaxx = project.client === "jk-maxx-paints";

  const relatedCrafts = crafts.filter((c) => c.slug in project.crafts);

  return (
    <>
      <Nav />

      <main id="main" tabIndex={-1} className="outline-none">
        {/* 1 · hero */}
        <header className="safe-x pb-12 pt-28 sm:pt-36">
          <Link
            href="/work/"
            className="slate-label inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-ink"
          >
            <span aria-hidden="true">←</span> All work
          </Link>

          <div className="mt-8">
            <Eyebrow>
              {client?.name} · {project.period}
            </Eyebrow>

            <h1 className="font-display mt-5 max-w-[18ch] text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.98]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="rise-on-load">{project.title}</span>
              </span>
            </h1>

            {isMaxx ? (
              <span
                aria-hidden="true"
                className="mt-6 block h-[3px] w-28"
                style={{ background: "var(--color-maxx)" }}
              />
            ) : null}

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.roleChips.map((chip) => (
                <span
                  key={chip}
                  className="slate-label rounded-[2px] border border-hairline bg-surface px-2.5 py-1.5"
                >
                  {chip}
                </span>
              ))}
            </div>

            {project.award ? (
              <div className="slate-label mt-6 inline-flex items-center gap-2 border border-hairline bg-surface px-3 py-1.5">
                <span aria-hidden="true">▲</span> {project.award}
              </div>
            ) : null}
          </div>
        </header>

        {/* hero frame → reel lightbox */}
        <div className="safe-x">
          <button
            type="button"
            onClick={() => setReelOpen(true)}
            data-cursor="play"
            className="group relative block w-full focus-visible:outline-none"
            aria-label={`Play the ${project.title} hero video (to be added)`}
          >
            <div
              aria-hidden="true"
              className="ring-1 ring-hairline transition group-hover:ring-ink-muted group-focus-visible:ring-ink"
            >
              <FrameFallback
                ratio="21 / 9"
                tag="Hero video"
                wash="powder"
                label={`${project.title} · embed to be added`}
              />
            </div>
          </button>
        </div>

        {/* 2 · hook */}
        <section className="safe-x pt-14" aria-label="Hook">
          <p className="font-display max-w-[30ch] text-[clamp(1.4rem,2.6vw,2.2rem)] leading-[1.15]">
            {project.hook}
          </p>
        </section>

        {/* 3 · snapshot */}
        {project.snapshot.length > 0 ? (
          <section className="safe-x pt-12" aria-label="Snapshot">
            <dl className="flex flex-wrap gap-x-14 gap-y-8">
              {project.snapshot.map((figure) => (
                <div
                  key={figure.label}
                  className="border-l border-hairline pl-5"
                  aria-label={figure.aria}
                >
                  <dt className="sr-only">{figure.label}</dt>
                  <dd className="font-mono text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-none tabular-nums">
                    {figure.value}
                  </dd>
                  <dd className="slate-label mt-2.5">{figure.label}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        {/* 4 · the brief */}
        <section className="safe-x grid gap-x-8 gap-y-4 py-16 lg:grid-cols-12" aria-label="The brief">
          <div className="lg:col-span-3">
            <Eyebrow>The brief</Eyebrow>
          </div>
          <p className="max-w-[58ch] text-[1.1rem] leading-relaxed lg:col-span-9">
            {project.brief}
          </p>
        </section>

        {/* 5 · what I did */}
        <section className="safe-x grid gap-x-8 gap-y-5 border-t border-hairline py-14 lg:grid-cols-12" aria-label="What I did">
          <div className="lg:col-span-3">
            <Eyebrow>What I did</Eyebrow>
          </div>
          <ul className="max-w-[62ch] lg:col-span-9">
            {project.whatIDid.map((point, i) => (
              <li
                key={i}
                className="flex gap-5 border-b border-hairline/70 py-4 first:pt-0 last:border-b-0"
              >
                <span className="slate-label shrink-0 pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[1.02rem] leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 6 · the work — the largest block on the page */}
        {project.theWork.length > 0 ? (
          <section className="safe-x border-t border-hairline py-16" aria-label="The work">
            <Eyebrow className="mb-8">The work</Eyebrow>
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
              {project.theWork.map((media, i) => (
                <FrameFallback
                  key={i}
                  ratio={media.ratio}
                  tag={media.ratio === "9 / 16" ? "Reel" : "Film"}
                  label={media.label}
                  wash={WASHES[i % 3]}
                  className={
                    media.ratio === "9 / 16" ? "col-span-1" : "col-span-2"
                  }
                />
              ))}
            </div>
            <p className="slate-label mt-5">
              Embeds from the official channels — links to be supplied
            </p>
          </section>
        ) : null}

        {/* 7 · how it was made */}
        <section className="safe-x grid gap-x-8 gap-y-4 border-t border-hairline py-14 lg:grid-cols-12" aria-label="How it was made">
          <div className="lg:col-span-3">
            <Eyebrow>How it was made</Eyebrow>
          </div>
          <div className="max-w-[58ch] lg:col-span-9">
            {project.howItWasMade.length > 0 ? (
              <ul className="flex flex-col gap-2.5">
                {project.howItWasMade.map((line, i) => (
                  <li key={i} className="text-[1.02rem] leading-relaxed">
                    {line}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="slate-label">
                Process, turnaround, tools — copy to be added
              </p>
            )}
          </div>
        </section>

        {/* 8 · result */}
        {project.results.length > 0 ? (
          <section className="safe-x grid gap-x-8 gap-y-5 border-t border-hairline py-14 lg:grid-cols-12" aria-label="Result">
            <div className="lg:col-span-3">
              <Eyebrow>Result</Eyebrow>
            </div>
            <div className="flex flex-col gap-5 lg:col-span-9">
              {project.results.map((result, i) => (
                <p
                  key={i}
                  className="font-display max-w-[24ch] text-[clamp(1.4rem,2.4vw,2.1rem)] leading-snug"
                >
                  {result}
                </p>
              ))}
            </div>
          </section>
        ) : null}

        {/* 9 · credits + related crafts */}
        <section className="safe-x border-t border-hairline py-12" aria-label="Credits">
          {project.credits ? (
            <Slate items={project.credits.split("·").map((s) => s.trim())} />
          ) : null}
          {relatedCrafts.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-1.5">
              {relatedCrafts.map((craft) => (
                <Link
                  key={craft.slug}
                  href={`/work/craft/${craft.slug}/`}
                  className="slate-label rounded-[2px] border border-hairline bg-surface px-2.5 py-1.5 transition-colors hover:bg-surface-2"
                >
                  {craft.name}
                </Link>
              ))}
            </div>
          ) : null}
        </section>

        {/* 10 · next project */}
        <section className="safe-x border-t border-hairline py-16" aria-label="Next project">
          <Eyebrow className="mb-7">Next project</Eyebrow>
          <Link
            href={`/work/${next.slug}/`}
            data-cursor="play"
            className="group flex flex-wrap items-end justify-between gap-6"
          >
            <span className="min-w-0">
              <span className="slate-label">{getClient(next.client)?.name}</span>
              <span className="font-display mt-2 block text-[clamp(1.9rem,4.5vw,3.6rem)] leading-none">
                {next.title}
              </span>
            </span>
            <span className="slate-label inline-flex items-center gap-2 transition-transform duration-200 group-hover:translate-x-1">
              Next <span aria-hidden="true">↗</span>
            </span>
          </Link>
        </section>
      </main>

      <Footer />

      <ReelLightbox
        open={reelOpen}
        onClose={() => setReelOpen(false)}
        title={`${project.title} — hero video`}
        src={null}
        poster={null}
      />
    </>
  );
}
