import Link from "next/link";
import { site } from "@/data/site";
import { tools } from "@/data/tools";
import { Section, Eyebrow } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

/**
 * Blueprint §1 block 5 - tools teaser. One line of copy above the eleven
 * tools, linking to the Tools page. Rendered as an even grid (11 tools + the
 * link = 12 cells, so 2/3/4 columns all divide cleanly and no ragged gap is
 * left in the last row). Tool logos are pending assets - names until then.
 */
export function ToolsTeaser() {
  return (
    <Section className="py-20 sm:py-24" aria-label="Tools">
      <Eyebrow index="02" className="mb-8">
        Tools
      </Eyebrow>

      <Reveal>
        <p className="max-w-[62ch] text-[1.05rem] leading-relaxed text-ink-muted">
          {site.toolsTeaser}
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        {/* TODO: tool logos (1:1) - styled names until supplied */}
        <ul className="mt-10 grid grid-cols-2 overflow-hidden rounded-[4px] border border-hairline sm:grid-cols-3 lg:grid-cols-4">
          {tools.map((tool) => (
            <li
              key={tool.name}
              className="flex min-h-[76px] items-center border-b border-r border-hairline bg-surface px-5 py-4"
            >
              <span className="font-mono text-[0.9rem] leading-snug text-ink">
                {tool.name}
              </span>
            </li>
          ))}

          {/* 12th cell - completes the grid and carries the CTA */}
          <li className="flex min-h-[76px] border-b border-r border-hairline">
            <Link
              href="/tools/"
              className="group flex w-full items-center justify-between gap-3 bg-bg px-5 py-4 transition-colors duration-100 hover:bg-surface-2"
            >
              <span className="font-mono text-[0.9rem] font-medium leading-snug text-ink">
                How I use them
              </span>
              <span
                aria-hidden="true"
                className="text-ink-muted transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </li>
        </ul>
      </Reveal>
    </Section>
  );
}
