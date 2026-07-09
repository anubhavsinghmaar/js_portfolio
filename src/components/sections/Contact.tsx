// Contact — the held-black closing frame (credits-roll feel). A large display
// invitation, a confident bordered email CTA, restrained secondary links
// (LinkedIn TODO + Download CV), a discreet phone line, and a mono contact
// slate. No red/amber decoration; the signature owns those globally.

import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { Section, Eyebrow, Slate } from "@/components/ui/layout";
import { Reveal, RevealHeading } from "@/components/ui/reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Contact() {
  return (
    <Section
      id="contact"
      className="scroll-mt-8 py-28 sm:py-40"
      aria-label="Contact"
    >
      <Eyebrow index="06">Contact</Eyebrow>

      <h2 className="font-display mt-7 max-w-[20ch] text-[clamp(2rem,4.5vw,4rem)] leading-[1.04]">
        <RevealHeading>Have a brief, a brand,</RevealHeading>
        <RevealHeading delay={0.07}>or a wild idea? Let&rsquo;s make</RevealHeading>
        <RevealHeading delay={0.14}>something worth watching.</RevealHeading>
      </h2>

      <Reveal delay={0.18} className="mt-12">
        <div className="flex flex-col gap-8">
          {/* Primary CTA + secondary links */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
            <MagneticButton
              href={site.emailHref}
              ariaLabel={`Email ${site.firstName} at ${site.email}`}
              className="rounded-[2px] border border-ink px-7 py-4 text-ink transition-colors duration-100 ease-[cubic-bezier(0.4,0,1,1)] hover:bg-ink hover:text-bg focus-visible:bg-ink focus-visible:text-bg"
            >
              <span className="font-display text-[1.0625rem] leading-none">
                Email {site.firstName}
              </span>
            </MagneticButton>

            <div className="flex items-center gap-6">
              {site.linkedin ? (
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group -my-2 inline-flex min-h-[44px] items-center gap-1.5 py-2 text-ink-muted transition-colors hover:text-ink"
                >
                  <span className="text-[0.95rem]">LinkedIn</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </a>
              ) : (
                // TODO: real LinkedIn URL — surface the word, not a raw link yet.
                <span
                  className="inline-flex items-baseline gap-2 text-ink-muted"
                  aria-disabled="true"
                >
                  <span className="text-[0.95rem]">LinkedIn</span>
                  <span className="slate-label opacity-70">link soon</span>
                </span>
              )}

              {/* TODO: resume PDF dropped at /public/Jahanvi-Sharma-CV.pdf */}
              <a
                href={asset(site.cvPath)}
                download
                className="group -my-2 inline-flex min-h-[44px] items-center gap-1.5 py-2 text-ink-muted transition-colors hover:text-ink"
              >
                <span className="text-[0.95rem]">Download CV</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </a>
            </div>
          </div>

          {/* Discreet phone line */}
          <a
            href={site.phoneHref}
            className="font-mono -my-2 inline-flex min-h-[44px] items-center py-2 text-sm tabular-nums text-ink-muted transition-colors hover:text-ink"
          >
            {site.phone}
          </a>
        </div>
      </Reveal>

      {/* Mono contact slate — lower-third metadata, end frame */}
      <Reveal delay={0.24} className="mt-20 border-t border-hairline pt-6">
        <Slate items={[`EMAIL ${site.email}`, site.location, site.roleLine]} />
      </Reveal>
    </Section>
  );
}
