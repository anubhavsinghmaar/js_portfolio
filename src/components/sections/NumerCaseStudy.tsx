import Link from "next/link";
import type { WorkItem } from "@/data/types";
import { numer } from "@/data/numer";
import { getClient } from "@/data/clients";
import { crafts } from "@/data/crafts";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/sections/Footer";
import { Eyebrow, Slate } from "@/components/ui/layout";
import { FrameFallback, type Wash } from "@/components/ui/FrameFallback";

const WASHES: Wash[] = ["rose", "powder", "sage"];

function Block({
  label,
  children,
  bordered = true,
}: {
  label: string;
  children: React.ReactNode;
  bordered?: boolean;
}) {
  return (
    <section
      className={`safe-x grid gap-x-8 gap-y-4 py-14 lg:grid-cols-12 ${
        bordered ? "border-t border-hairline" : ""
      }`}
      aria-label={label}
    >
      <div className="lg:col-span-3">
        <Eyebrow>{label}</Eyebrow>
      </div>
      <div className="max-w-[62ch] lg:col-span-9">{children}</div>
    </section>
  );
}

/**
 * Blueprint §6 — the Numer case study, the one long page. Under 500 words of
 * text; everything else is embeds (placeholder frames until links + confirmed
 * creator handles arrive). "What I would do differently" is omitted until
 * Jahanvi writes it.
 */
export function NumerCaseStudy({
  project,
  next,
}: {
  project: WorkItem;
  next: WorkItem;
}) {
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
            <Eyebrow>Case study · {project.period}</Eyebrow>
            <h1 className="font-display mt-5 max-w-[18ch] text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.98]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="rise-on-load">{project.title}</span>
              </span>
            </h1>
            <p className="font-display mt-5 max-w-[30ch] text-[clamp(1.3rem,2.4vw,2rem)] leading-[1.15] text-ink-muted">
              {project.hook}
            </p>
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
          </div>
        </header>

        <div className="safe-x">
          <FrameFallback
            ratio="21 / 9"
            tag="Hero"
            wash="rose"
            play={false}
            label="Hero product still / strongest creator post — to be added"
          />
        </div>

        {/* 2 · snapshot */}
        <section className="safe-x pt-14" aria-label="Snapshot">
          <dl className="flex flex-wrap gap-x-14 gap-y-8">
            {[...numer.snapshot, ...project.snapshot].map((figure) => (
              <div
                key={figure.label}
                className="border-l border-hairline pl-5"
                aria-label={figure.aria}
              >
                <dt className="sr-only">{figure.label}</dt>
                <dd className="font-mono text-[clamp(1.7rem,3.2vw,2.6rem)] font-medium leading-none tabular-nums">
                  {figure.value}
                </dd>
                <dd className="slate-label mt-2.5">{figure.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="pt-14" />

        {/* 3 · the brief */}
        <Block label="The brief">
          <p className="text-[1.1rem] leading-relaxed">{numer.brief}</p>
        </Block>

        {/* 4 · the insight */}
        <Block label="The insight">
          <p className="text-[1.1rem] leading-relaxed">{numer.insight}</p>
        </Block>

        {/* 5 · creator strategy */}
        <Block label="Creator strategy">
          <ul className="flex flex-col">
            {numer.creatorStrategy.map((line, i) => (
              <li
                key={i}
                className="flex gap-5 border-b border-hairline/70 py-3.5 first:pt-0 last:border-b-0"
              >
                <span className="slate-label shrink-0 pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[1.02rem] leading-relaxed">{line}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <FrameFallback
              ratio="16 / 9"
              tag="Graphic"
              wash="sage"
              play={false}
              label="Device → creator mapping graphic — to be added"
            />
          </div>
        </Block>

        {/* 6 · named partners */}
        <Block label="Named partners">
          <div className="grid gap-4 sm:grid-cols-2">
            {numer.partners.map((partner) => (
              <div
                key={partner.name}
                className="rounded-[4px] border border-hairline bg-surface p-6"
              >
                <p className="font-display text-[1.2rem] leading-tight">
                  {partner.name}
                </p>
                <p className="slate-label mt-2">{partner.line}</p>
              </div>
            ))}
          </div>
          <p className="slate-label mt-4">{numer.partnersNote}</p>
        </Block>

        {/* 7 · content framework */}
        <Block label="Content framework">
          <ul className="flex flex-col gap-2.5">
            {numer.contentFramework.map((line, i) => (
              <li key={i} className="text-[1.02rem] leading-relaxed">
                {line}
              </li>
            ))}
          </ul>
        </Block>

        {/* 8 · execution */}
        <Block label="Execution">
          <ol className="flex flex-col">
            {numer.execution.map((step, i) => (
              <li
                key={step.phase}
                className="flex gap-5 border-b border-hairline/70 py-3.5 first:pt-0 last:border-b-0"
              >
                <span className="slate-label shrink-0 pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[1.02rem] leading-relaxed">
                  <span className="font-medium">{step.phase}</span> — {step.line}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <FrameFallback
              ratio="21 / 9"
              tag="Timeline"
              wash="powder"
              play={false}
              label="Execution timeline graphic — to be added"
            />
          </div>
        </Block>

        {/* 9 · the content */}
        <section className="safe-x border-t border-hairline py-16" aria-label="The content">
          <Eyebrow className="mb-8">The content</Eyebrow>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: numer.contentGrid }).map((_, i) => (
              <FrameFallback
                key={i}
                ratio="9 / 16"
                tag="Post"
                wash={WASHES[i % 3]}
                label="Creator post — to be added"
              />
            ))}
          </div>
          <p className="slate-label mt-5">
            Creator post embeds, 9:16 — links to be supplied
          </p>
        </section>

        {/* 10 · results */}
        <section className="safe-x grid gap-x-8 gap-y-5 border-t border-hairline py-14 lg:grid-cols-12" aria-label="Results">
          <div className="lg:col-span-3">
            <Eyebrow>Results</Eyebrow>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-9">
            {numer.results.map((result, i) => (
              <p
                key={i}
                className="font-display max-w-[24ch] text-[clamp(1.4rem,2.4vw,2.1rem)] leading-snug"
              >
                {result}
              </p>
            ))}
            <p className="slate-label">Further results to be evidenced</p>
          </div>
        </section>

        {/* credits + crafts */}
        <section className="safe-x border-t border-hairline py-12" aria-label="Credits">
          {project.credits ? (
            <Slate items={project.credits.split("·").map((s) => s.trim())} />
          ) : null}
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
        </section>

        {/* next project */}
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
    </>
  );
}
