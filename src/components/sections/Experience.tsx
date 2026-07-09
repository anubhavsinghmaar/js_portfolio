import { experience } from "@/data/experience";
import { Section, Eyebrow } from "@/components/ui/layout";
import { Reveal, RevealHeading } from "@/components/ui/reveal";

// EXPERIENCE — an EDL-style timeline. The roles are a true reverse-chronological
// sequence, so ordered markers (01..NN) down a thin hairline rail are legitimate.
// Points are ALWAYS visible (no hover-only meaning); hover/focus only lifts the
// row surface + arms the marker as a quiet emphasis. Mono metadata stays in the
// same slate language as the rest of the document. No red — that signal is owned
// globally; PRESENT reads in plain ink.

export function Experience() {
  const count = experience.length;

  return (
    <Section
      id="experience"
      className="scroll-mt-8 py-24 sm:py-32"
      aria-label="Experience"
    >
      <header className="mb-14 flex flex-col gap-5">
        <Eyebrow index="04">Experience</Eyebrow>
        <h2 className="font-display max-w-[18ch] text-[clamp(2rem,4vw,3.75rem)] leading-[1.02]">
          <RevealHeading>From marketing</RevealHeading>
          <RevealHeading delay={0.08}>into production.</RevealHeading>
        </h2>
      </header>

      <ol className="relative border-t border-hairline">
        {/* the rail: a thin vertical hairline the markers hang on */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 top-0 w-px bg-hairline left-[11px] sm:left-[15px]"
        />

        {experience.map((item, i) => {
          const marker = String(i + 1).padStart(2, "0");
          const hasPeriod = item.period && item.period !== "—";

          return (
            <Reveal key={item.org + item.role} delay={(i % 2) * 0.05}>
              <li className="group relative border-b border-hairline">
                <div className="grid grid-cols-[24px_1fr] gap-x-5 py-8 transition-colors duration-100 ease-[cubic-bezier(0.4,0,1,1)] group-hover:bg-surface/40 sm:grid-cols-[32px_1fr] sm:gap-x-8 sm:py-10">
                  {/* ordered node on the rail */}
                  <div className="relative pt-1">
                    <span
                      aria-hidden="true"
                      className="relative z-10 grid h-[23px] w-[23px] place-items-center rounded-[2px] border border-hairline bg-bg font-mono text-[11px] tabular-nums leading-none text-ink-muted transition-colors duration-100 ease-[cubic-bezier(0.4,0,1,1)] group-hover:border-ink-muted group-hover:text-ink sm:h-[31px] sm:w-[31px] sm:text-[13px]"
                    >
                      {marker}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <h3 className="font-display leading-tight text-[clamp(1.4rem,2.2vw,2rem)]">
                        {item.role}
                      </h3>
                      {item.current ? (
                        <span className="slate-label shrink-0 self-start rounded-[2px] border border-hairline px-2 py-0.5 text-ink sm:self-auto">
                          Present
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-2 flex flex-wrap items-center slate-label">
                      <span className="text-ink-muted">{item.org}</span>
                      {hasPeriod ? (
                        <>
                          <span aria-hidden="true" className="px-2 opacity-40">
                            ·
                          </span>
                          <span>{item.period}</span>
                        </>
                      ) : null}
                    </div>

                    {/* points — always visible; this is where the meaning lives */}
                    <ul className="mt-5 flex flex-col gap-2.5">
                      {item.points.map((point, p) => (
                        <li
                          key={p}
                          className="grid grid-cols-[auto_1fr] gap-x-3 max-w-[64ch] text-ink-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.5em] h-px w-3 shrink-0 bg-hairline"
                          />
                          <span className="leading-relaxed text-[0.9375rem] sm:text-base">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            </Reveal>
          );
        })}
      </ol>

      <p className="slate-label mt-6 text-right">
        {String(count).padStart(2, "0")} roles · reverse chronological
      </p>
    </Section>
  );
}
