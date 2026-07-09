import { capabilities } from "@/data/capabilities";
import { Section, Eyebrow } from "@/components/ui/layout";
import { Reveal, RevealHeading } from "@/components/ui/reveal";

// Section 9.5 — Capabilities. Three quiet, restrained panels (not pills/chips):
// each group's skills read as a calm middot-separated Supreme prose line. No red,
// no amber, no icons — editorial and plain. Static server component.
export function Capabilities() {
  return (
    <Section id="capabilities" className="py-24 sm:py-32" aria-label="Capabilities">
      <header className="mb-14 flex flex-col gap-5">
        <Eyebrow index="03">Capabilities</Eyebrow>
        <h2 className="font-display max-w-[20ch] text-[clamp(2rem,4vw,3.75rem)] leading-[1.02]">
          <RevealHeading>Production, strategy, and growth.</RevealHeading>
        </h2>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {capabilities.map((group, i) => (
          <Reveal key={group.index} delay={i * 0.06}>
            <div className="flex h-full flex-col gap-5 rounded-[4px] border border-hairline bg-surface p-7 sm:p-8">
              <span className="slate-label">{group.index}</span>
              <h3 className="font-display text-[clamp(1.25rem,1.8vw,1.6rem)] leading-tight">
                {group.title}
              </h3>
              <p className="text-ink-muted leading-relaxed">
                {group.items.join(" · ")}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
