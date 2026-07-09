"use client";

import Link from "next/link";
import { useState } from "react";
import type { CaseStudy } from "@/data/types";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/sections/Footer";
import { ReelLightbox } from "@/components/ui/ReelLightbox";
import { Eyebrow, Slate } from "@/components/ui/layout";
import { FrameFallback } from "@/components/ui/FrameFallback";

/** The /work/[slug] template — a cinematic case-study page in the TALLY language. */
export function CaseStudyLayout({
  study,
  next,
}: {
  study: CaseStudy;
  next: CaseStudy;
}) {
  const [reelOpen, setReelOpen] = useState(false);
  // The ONE Maxx-amber moment lives here — a single paint-stripe under the
  // title, only on JK Maxx Paints pages, exactly once per document.
  const isMaxx = study.client === "JK Maxx Paints";

  return (
    <>
      <Nav />

      <main id="main" tabIndex={-1} className="outline-none">
        {/* title block */}
        <header className="safe-x pb-12 pt-28 sm:pt-36">
          <Link
            href="/#work"
            className="slate-label inline-flex items-center gap-2 transition-colors hover:text-ink"
          >
            <span aria-hidden="true">←</span> All work
          </Link>

          <div className="mt-10">
            <Eyebrow>{study.category}</Eyebrow>

            <h1 className="font-display mt-5 max-w-[18ch] text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.98]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="rise-on-load">{study.title}</span>
              </span>
            </h1>

            {isMaxx ? (
              <span
                aria-hidden="true"
                className="mt-6 block h-[3px] w-28"
                style={{ background: "var(--color-maxx)" }}
              />
            ) : null}

            <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
              <Slate
                items={[study.client, study.role ?? "", study.period].filter(
                  Boolean
                ) as string[]}
              />
              {study.headline ? (
                <div className="text-right" aria-label={study.headline.aria}>
                  <div className="font-mono text-[clamp(1.75rem,3vw,2.75rem)] leading-none tabular-nums">
                    {study.headline.value}
                  </div>
                  <div className="slate-label mt-1.5">
                    {study.headline.label}
                  </div>
                </div>
              ) : null}
            </div>

            {study.award ? (
              <div className="slate-label mt-5 inline-flex items-center gap-2 border border-hairline px-3 py-1.5">
                <span aria-hidden="true">▲</span> {study.award}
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
            aria-label={`Play the ${study.title} reel`}
          >
            <div
              aria-hidden="true"
              className="ring-1 ring-hairline/70 transition group-hover:ring-ink-muted group-focus-visible:ring-ink-muted"
            >
              <FrameFallback
                ratio="21 / 9"
                tag="Reel"
                label={`${study.title} · footage to be added`}
              />
            </div>
          </button>
        </div>

        {/* overview */}
        <section className="safe-x grid gap-x-8 gap-y-5 py-20 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Eyebrow>Overview</Eyebrow>
          </div>
          <p className="max-w-[62ch] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-relaxed lg:col-span-9">
            {study.overview}
          </p>
        </section>

        {/* what I did */}
        {study.whatIDid.length > 0 ? (
          <section className="safe-x grid gap-x-8 gap-y-6 border-t border-hairline py-16 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Eyebrow>What I did</Eyebrow>
            </div>
            <ol className="max-w-[64ch] lg:col-span-9">
              {study.whatIDid.map((point, i) => (
                <li
                  key={i}
                  className="flex gap-5 border-b border-hairline/60 py-5 first:pt-0"
                >
                  <span className="slate-label shrink-0 pt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.05rem] leading-relaxed">{point}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {/* results */}
        {study.results.length > 0 ? (
          <section className="safe-x grid gap-x-8 gap-y-6 border-t border-hairline py-16 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Eyebrow>Results</Eyebrow>
            </div>
            <div className="flex flex-col gap-6 lg:col-span-9">
              {study.results.map((result, i) => (
                <p
                  key={i}
                  className="font-display max-w-[22ch] text-[clamp(1.5rem,2.6vw,2.4rem)] leading-snug"
                >
                  {result}
                </p>
              ))}
            </div>
          </section>
        ) : null}

        {/* gallery — TODO media */}
        <section className="safe-x border-t border-hairline py-16">
          <Eyebrow className="mb-8">Gallery</Eyebrow>
          <div className="grid gap-5 sm:grid-cols-2">
            {[0, 1, 2, 3].map((n) => (
              <FrameFallback
                key={n}
                ratio="16 / 9"
                tag="Still"
                label="Still · to be added"
                play={false}
              />
            ))}
          </div>
          {/* TODO: 2–4 real stills / clip links per case study */}
          <p className="slate-label mt-5">Media to be supplied</p>
        </section>

        {/* next project loop */}
        <section className="safe-x border-t border-hairline py-20">
          <Eyebrow className="mb-7">Next project</Eyebrow>
          <Link
            href={`/work/${next.slug}`}
            data-cursor="play"
            className="group flex flex-wrap items-end justify-between gap-6"
          >
            <span className="min-w-0">
              <span className="slate-label">{next.client}</span>
              <span className="font-display mt-2 block text-[clamp(2rem,5vw,4rem)] leading-none">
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
        title={`${study.title} — reel`}
        src={null}
        poster={null}
      />
    </>
  );
}
