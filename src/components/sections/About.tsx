// About — the human beat after the work has already convinced. An art-directed
// portrait (LEFT) sits beside a rack-panel slate card (RIGHT) that carries the
// name, role, verbatim bio, education, and the one restrained award line.
// Static/server component — content arrives quiet, wrapped in <Reveal>.

import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { Section, Eyebrow, FrameBrackets } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

export function About() {
  const { education } = site;

  return (
    <Section id="about" className="scroll-mt-8 py-24 sm:py-32" aria-label="About">
      <header className="mb-14">
        <Eyebrow index="05">About</Eyebrow>
      </header>

      <div className="grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-12 lg:items-start">
        {/* LEFT — art-directed portrait, framed in the TALLY language */}
        <Reveal className="lg:col-span-5">
          <div
            className="relative w-full overflow-hidden bg-surface ring-1 ring-hairline"
            style={{ aspectRatio: "4 / 5" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- static export (images.unoptimized); below-the-fold, lazy, fixed dimensions — next/image adds no benefit here */}
            <img
              src={asset("/media/portrait.jpg")}
              alt={`${site.name} — ${site.role}`}
              width={800}
              height={800}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[50%_28%]"
            />
            {/* subtle bottom scrim so the mono tag reads */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-20"
              style={{
                background:
                  "linear-gradient(to top, rgba(11,12,14,.7), transparent)",
              }}
            />
            <span className="slate-label absolute bottom-3 left-4">
              Delhi NCR
            </span>
            <FrameBrackets />
          </div>
        </Reveal>

        {/* RIGHT — rack-panel slate card */}
        <Reveal className="lg:col-span-7" delay={0.08}>
          <div className="rounded-[4px] border border-hairline bg-surface p-8 sm:p-10">
            <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.04]">
              {site.name}
            </h2>
            <p className="slate-label mt-3">
              {site.role}, {site.company}
            </p>

            <div className="mt-7 flex flex-col gap-5">
              {site.bio.map((para, i) => (
                <p
                  key={i}
                  className="max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink-muted"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="my-8 h-px w-full bg-hairline" aria-hidden="true" />

            <dl className="flex flex-col gap-1">
              <dt className="slate-label">Education</dt>
              <dd className="mt-1 text-[1rem] leading-snug">
                {education.degree}
              </dd>
              <dd className="mt-0.5 text-ink-muted">
                {education.school}
              </dd>
              <dd className="slate-label mt-1.5">
                {education.period} · {education.note}
              </dd>
            </dl>

            <p className="mt-8 flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-ink-muted">
              <span
                className="font-mono text-ink/70 leading-relaxed"
                aria-hidden="true"
              >
                ▲
              </span>
              <span>{site.aboutAward}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
