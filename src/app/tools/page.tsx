import type { Metadata } from "next";
import { tools, toolsIntro } from "@/data/tools";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/sections/Footer";
import { Eyebrow } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "The eleven tools in Jahanvi Sharma's production pipeline — where AI genuinely speeds scripting, post, and delivery, and exactly where it stops.",
  alternates: { canonical: "/tools" },
};

/**
 * Blueprint §7 — Tools. A 50-word first-person intro, then eleven cards
 * (3 across on desktop): tool name + one-line role on the front, her verbatim
 * article on expand. <details> keeps it dependency-free and keyboard/AT
 * native. Tool logos are pending assets — styled names until then.
 */
export default function ToolsPage() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <header className="safe-x pb-14 pt-28 sm:pt-36">
          <Eyebrow>Tools</Eyebrow>
          <h1 className="font-display mt-5 max-w-[18ch] text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="rise-on-load">How I actually use AI</span>
            </span>
          </h1>
          <p className="mt-6 max-w-[58ch] text-[1.1rem] leading-relaxed">
            {toolsIntro}
          </p>
        </header>

        <section className="safe-x pb-24" aria-label="The tools">
          <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool, i) => (
              <Reveal key={tool.name} delay={(i % 3) * 0.05}>
                <details className="group rounded-[4px] border border-hairline bg-surface open:bg-surface">
                  <summary className="flex min-h-[44px] cursor-pointer list-none flex-col gap-2 p-6 [&::-webkit-details-marker]:hidden">
                    <span className="flex items-baseline justify-between gap-4">
                      {/* TODO: tool logo — styled name until supplied */}
                      <span className="font-display text-[1.15rem] leading-tight">
                        {tool.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className="slate-label transition-transform duration-200 group-open:rotate-45"
                      >
                        +
                      </span>
                    </span>
                    <span className="text-[0.95rem] leading-relaxed text-ink-muted">
                      {tool.line}
                    </span>
                  </summary>
                  <div className="border-t border-hairline px-6 py-5">
                    <p className="text-[0.98rem] leading-relaxed">
                      {tool.article}
                    </p>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
