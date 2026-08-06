import Link from "next/link";
import { site } from "@/data/site";
import { tools } from "@/data/tools";
import { Section, Eyebrow } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

/**
 * Blueprint §1 block 5 — tools teaser. One line of copy above a horizontal
 * strip of the eleven tool names (logos are pending assets), linking to the
 * Tools page.
 */
export function ToolsTeaser() {
  return (
    <Section className="border-y border-hairline py-14 sm:py-16" aria-label="Tools">
      <Reveal>
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
            <Eyebrow index="03">Tools</Eyebrow>
            <Link
              href="/tools/"
              className="slate-label inline-flex min-h-[44px] items-center gap-2 text-ink transition-opacity hover:opacity-70"
            >
              How I use them <span aria-hidden="true">→</span>
            </Link>
          </div>

          <p className="max-w-[62ch] text-[1.05rem] leading-relaxed">
            {site.toolsTeaser}
          </p>

          {/* TODO: tool logos — styled names until supplied */}
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {tools.map((tool, i) => (
              <li key={tool.name} className="slate-label inline-flex items-center gap-5">
                {tool.name}
                {i < tools.length - 1 ? (
                  <span aria-hidden="true" className="opacity-30">
                    ·
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
