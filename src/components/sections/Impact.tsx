import { stats } from "@/data/stats";
import { Section, Eyebrow, FrameBrackets } from "@/components/ui/layout";
import { Reveal, RevealHeading } from "@/components/ui/reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { FrameFallback } from "@/components/ui/FrameFallback";

/**
 * IMPACT — "by the numbers" (Section 9.4 metrics, the only numbers on the site).
 *
 * Never a plain stat row: each COUNTER reads as a broadcast lower-third welded
 * to a graded standby frame (FrameFallback) — StatCounter rides the bottom-left
 * over a scrim, arming the tally + rolling its digits. The four counters sit in
 * an asymmetric 12-col contact-sheet grid (the 80M podcast stat largest, not
 * four equal cards). "Silver" is a restrained feature panel; "Since 2022" a
 * quiet mono panel. No red/amber/phosphor decoration — those are reserved.
 */

// Contact-sheet spans + frame ratios per counter (by stats[] index 0–3).
const COUNTER_LAYOUT: { span: string; ratio: string; tag: string; frameLabel: string }[] = [
  { span: "lg:col-span-7", ratio: "16 / 9", tag: "REC", frameLabel: "JK Super Podcast · long-form" },
  { span: "lg:col-span-5", ratio: "16 / 9", tag: "REC", frameLabel: "Xpert Sahab · episodic" },
  { span: "lg:col-span-5", ratio: "16 / 9", tag: "REC", frameLabel: "Number · short-form" },
  { span: "lg:col-span-7", ratio: "16 / 9", tag: "REC", frameLabel: "HoppUp · short-form" },
];

function CounterFrame({
  stat,
  ratio,
  tag,
  frameLabel,
}: {
  stat: (typeof stats)[number];
  ratio: string;
  tag: string;
  frameLabel: string;
}) {
  return (
    <div className="group relative w-full overflow-hidden bg-surface ring-1 ring-hairline/70">
      <FrameFallback ratio={ratio} play={false} tag={tag} label={frameLabel} />

      {/* scrim so the lower-third stays legible against the grade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
        style={{
          background:
            "linear-gradient(to top, rgba(11,12,14,.92) 8%, rgba(11,12,14,.55) 46%, transparent)",
        }}
      />

      {/* the metric, welded to the frame as a lower-third */}
      <StatCounter stat={stat} className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6" />

      <FrameBrackets />
    </div>
  );
}

export function Impact() {
  const counters = stats.filter((s) => s.kind === "counter");
  const silver = stats.find((s) => s.kind === "highlight");
  const since = stats.find((s) => s.kind === "label");

  return (
    <Section id="impact" className="scroll-mt-8 py-24 sm:py-32" aria-label="Impact by the numbers">
      <header className="mb-14 flex flex-col gap-5">
        <Eyebrow index="02">Impact · by the numbers</Eyebrow>
        <h2 className="font-display max-w-[22ch] text-[clamp(2rem,4vw,3.75rem)] leading-[1.02]">
          <RevealHeading>The numbers, on the frames</RevealHeading>
          <RevealHeading delay={0.08}>that earned them.</RevealHeading>
        </h2>
      </header>

      {/* four counters — asymmetric contact sheet, not four equal cards */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-12">
        {counters.map((stat, i) => {
          const layout = COUNTER_LAYOUT[i] ?? COUNTER_LAYOUT[0];
          return (
            <Reveal key={stat.label} className={layout.span} delay={(i % 2) * 0.06}>
              <CounterFrame
                stat={stat}
                ratio={layout.ratio}
                tag={layout.tag}
                frameLabel={layout.frameLabel}
              />
            </Reveal>
          );
        })}
      </div>

      {/* award feature + quiet tenure panel */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {silver ? (
          <Reveal className="lg:col-span-8">
            <div className="relative flex h-full flex-col justify-between gap-8 rounded-[4px] border border-hairline bg-surface p-8 sm:p-10">
              <span className="slate-label inline-flex items-center gap-2 text-ink">
                <span aria-hidden="true">▲</span> Award
              </span>
              <StatCounter stat={silver} />
            </div>
          </Reveal>
        ) : null}

        {since ? (
          <Reveal className="lg:col-span-4" delay={0.06}>
            <div className="flex h-full flex-col justify-between gap-8 rounded-[4px] border border-hairline bg-surface p-8 sm:p-10">
              <span className="slate-label">On the clock</span>
              <StatCounter stat={since} />
            </div>
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}
