import Link from "next/link";
import { featuredWork, earlierWork } from "@/data/work";
import { Section, Eyebrow } from "@/components/ui/layout";
import { WorkTile } from "@/components/ui/WorkTile";
import { Reveal, RevealHeading } from "@/components/ui/reveal";

// Contact-sheet layout: deliberately varied spans + aspect ratios (not bento).
const LAYOUT: Record<
  string,
  { span: string; ratio: string; titleClass?: string }
> = {
  "jk-super-podcast": {
    span: "lg:col-span-12",
    ratio: "21 / 9",
    titleClass: "text-[clamp(1.75rem,3vw,3rem)]",
  },
  "xpert-sahab": { span: "lg:col-span-6", ratio: "16 / 9" },
  "shade-shastra": { span: "lg:col-span-6", ratio: "16 / 9" },
  "jk-maxx-akshay-kumar": { span: "lg:col-span-5", ratio: "4 / 5" },
  "jk-super-lucknow-super-giants": { span: "lg:col-span-7", ratio: "16 / 9" },
};

function WorkIndex({ startIndex }: { startIndex: number }) {
  return (
    <div className="mt-24">
      <Eyebrow index="—" className="mb-6">
        Earlier work · proof of range
      </Eyebrow>
      <ul className="border-t border-hairline">
        {earlierWork.map((study, i) => (
          <li key={study.slug}>
            <Link
              href={`/work/${study.slug}`}
              className="group -mx-3 grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-hairline px-3 py-5 transition-colors hover:bg-surface/60 sm:gap-8 sm:py-7"
            >
              <span className="slate-label">
                {String(startIndex + i).padStart(2, "0")}
              </span>
              <span className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                <span className="font-display text-[clamp(1.25rem,2vw,1.85rem)] leading-tight">
                  {study.title}
                </span>
                <span className="slate-label truncate">{study.category}</span>
              </span>
              <span className="flex items-center gap-4 sm:gap-6">
                {study.headline ? (
                  <span
                    className="hidden text-right sm:block"
                    aria-label={study.headline.aria}
                  >
                    <span className="font-mono text-sm tabular-nums">
                      {study.headline.value}
                    </span>{" "}
                    <span className="slate-label">{study.headline.label}</span>
                  </span>
                ) : null}
                <span
                  aria-hidden="true"
                  className="text-ink-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
                >
                  ↗
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SelectedWork() {
  return (
    <Section
      id="work"
      tabIndex={-1}
      className="scroll-mt-8 py-24 sm:py-32"
      aria-label="Selected work"
    >
      <header className="mb-14 flex flex-col gap-5">
        <Eyebrow index="01">Selected work</Eyebrow>
        <h2 className="font-display max-w-[20ch] text-[clamp(2rem,4vw,3.75rem)] leading-[1.02]">
          <RevealHeading>The IPs and campaigns I produce</RevealHeading>
          <RevealHeading delay={0.08}>end to end — script to final cut.</RevealHeading>
        </h2>
      </header>

      <div className="grid grid-cols-1 gap-x-6 gap-y-16 lg:grid-cols-12">
        {featuredWork.map((study, i) => {
          const layout = LAYOUT[study.slug] ?? { span: "lg:col-span-6", ratio: "16 / 9" };
          return (
            <Reveal key={study.slug} className={layout.span} delay={(i % 2) * 0.06}>
              <WorkTile
                study={study}
                index={i + 1}
                ratio={layout.ratio}
                titleClass={layout.titleClass}
              />
            </Reveal>
          );
        })}
      </div>

      <WorkIndex startIndex={featuredWork.length + 1} />
    </Section>
  );
}
