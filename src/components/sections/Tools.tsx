// Section 9.7 — Tools, restrained. A thin band: a quiet inline list of tools
// (mono, hairline middots — no cards, no icons) plus a dashed "to be confirmed"
// placeholder for the editing suite. Server component; no interactivity needed.
import { tools, toolsTodo } from "@/data/brands";
import { Section, Eyebrow } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

export function Tools() {
  return (
    <Section id="tools" className="py-16 sm:py-20" aria-label="Tools">
      <Reveal className="flex flex-col gap-6">
        <Eyebrow index="—">Tools</Eyebrow>

        <div className="flex flex-wrap items-center gap-x-1 gap-y-3">
          <ul className="flex flex-wrap items-center font-mono text-sm text-ink-muted">
            {tools.map((tool, i) => (
              <li key={tool} className="inline-flex items-center">
                {i > 0 ? (
                  <span className="px-3 opacity-40" aria-hidden="true">
                    ·
                  </span>
                ) : null}
                {tool}
              </li>
            ))}
          </ul>

          <span className="px-3 opacity-40 max-sm:hidden" aria-hidden="true">
            ·
          </span>

          {/* TODO: editing tools she uses */}
          <span className="slate-label inline-flex items-center rounded-[2px] border border-dashed border-hairline px-2 py-1">
            {toolsTodo}
          </span>
        </div>
      </Reveal>
    </Section>
  );
}
