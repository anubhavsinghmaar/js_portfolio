import type { Metadata } from "next";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/sections/Footer";
import { Eyebrow, FrameBrackets } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Jahanvi Sharma — creative producer and content lead. Production Head at 18.5 Creative Solutions; before that, brand and social marketing across HoppUp, Vera / CGAPP, and Fashion TV India.",
  alternates: { canonical: "/about" },
};

/**
 * Blueprint §8 — About. Intro (portrait 4:5 left, 3-paragraph bio right) →
 * experience timeline (four rows, one line each) → "What I work on" chips →
 * education and languages → skills chips → resume download.
 */
export default function AboutPage() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* 1 · intro */}
        <header className="safe-x pb-16 pt-28 sm:pt-36">
          <Eyebrow>About</Eyebrow>
          <div className="mt-8 grid items-start gap-x-12 gap-y-10 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <div
                className="relative w-full max-w-[380px] overflow-hidden bg-surface ring-1 ring-hairline"
                style={{ aspectRatio: "4 / 5" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- static export; lazy, fixed dimensions */}
                <img
                  src={asset("/media/portrait.jpg")}
                  alt={`${site.name} — ${site.role}`}
                  width={843}
                  height={1006}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_28%]"
                />
                <FrameBrackets />
              </div>
            </Reveal>

            <Reveal className="md:col-span-8" delay={0.08}>
              <div className="flex max-w-[58ch] flex-col gap-5">
                <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02]">
                  {site.name}
                </h1>
                <p className="slate-label">{site.roleLine}</p>
                {site.bio.map((para, i) => (
                  <p key={i} className="text-[1.05rem] leading-relaxed text-ink-muted">
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </header>

        {/* 2 · experience — four rows, one line each */}
        <section className="safe-x border-t border-hairline py-14" aria-label="Experience">
          <Eyebrow className="mb-6">Experience</Eyebrow>
          <ol className="max-w-[72ch]">
            {site.experience.map((row, i) => (
              <li
                key={i}
                className="flex gap-5 border-b border-hairline/70 py-4 first:pt-0 last:border-b-0"
              >
                <span className="slate-label shrink-0 pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[1.02rem] leading-relaxed">{row}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 3 · what I work on */}
        <section className="safe-x border-t border-hairline py-14" aria-label="What I work on">
          <Eyebrow className="mb-6">What I work on</Eyebrow>
          <div className="flex flex-wrap gap-2">
            {site.whatIWorkOn.map((chip) => (
              <span
                key={chip}
                className="rounded-[2px] border border-hairline bg-surface px-4 py-2.5 font-display text-[1rem]"
              >
                {chip}
              </span>
            ))}
          </div>
        </section>

        {/* 4 · education and languages */}
        <section className="safe-x border-t border-hairline py-14" aria-label="Education and languages">
          <Eyebrow className="mb-6">Education & languages</Eyebrow>
          <div className="flex max-w-[72ch] flex-col gap-3">
            <p className="text-[1.02rem] leading-relaxed">
              {site.education.degree} — {site.education.school},{" "}
              {site.education.period} · {site.education.note}
            </p>
            <p className="text-[1.02rem] leading-relaxed text-ink-muted">
              {site.languages}
            </p>
          </div>
        </section>

        {/* 5 · skills */}
        <section className="safe-x border-t border-hairline py-14" aria-label="Skills">
          <Eyebrow className="mb-6">Skills</Eyebrow>
          <div className="flex max-w-[80ch] flex-wrap gap-1.5">
            {site.skills.map((skill) => (
              <span
                key={skill}
                className="slate-label rounded-[2px] border border-hairline bg-surface px-2.5 py-1.5"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* 6 · resume */}
        <section className="safe-x border-t border-hairline py-16" aria-label="Resume">
          <a
            href={asset(site.cvPath)}
            download
            className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] border border-ink bg-ink px-7 py-4 font-display text-[1.0625rem] leading-none text-bg transition-colors duration-100 ease-[cubic-bezier(0.4,0,1,1)] hover:bg-transparent hover:text-ink"
          >
            Download resume <span aria-hidden="true">↓</span>
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
