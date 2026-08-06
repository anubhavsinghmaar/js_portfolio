import Link from "next/link";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { Section, Eyebrow, FrameBrackets } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

/**
 * Blueprint §1 block 6 — about strip. Portrait photo (4:5) left, three lines
 * of copy right, link to About.
 */
export function AboutStrip() {
  return (
    <Section className="py-20 sm:py-24" aria-label="About Jahanvi">
      <header className="mb-10">
        <Eyebrow index="04">About</Eyebrow>
      </header>

      <div className="grid items-start gap-x-12 gap-y-10 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <div
            className="relative w-full max-w-[380px] overflow-hidden bg-surface ring-1 ring-hairline"
            style={{ aspectRatio: "4 / 5" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- static export; below-the-fold, lazy, fixed dimensions */}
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
          <div className="flex h-full max-w-[58ch] flex-col justify-center gap-4">
            {site.aboutStrip.map((line, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.15]"
                    : "text-[1.05rem] leading-relaxed text-ink-muted"
                }
              >
                {line}
              </p>
            ))}
            <Link
              href="/about/"
              className="slate-label mt-3 inline-flex min-h-[44px] w-fit items-center gap-2 text-ink transition-opacity hover:opacity-70"
            >
              More about me <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
