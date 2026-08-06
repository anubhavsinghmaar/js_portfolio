import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { Section, Eyebrow, Slate } from "@/components/ui/layout";
import { Reveal, RevealHeading } from "@/components/ui/reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

/**
 * Blueprint §1 block 7 / §9 - contact. Centred single line above the
 * details: email, phone, LinkedIn, resume download. No form, no rate
 * enquiry. Reused on the home page and as the /contact screen.
 */
export function ContactBlock({
  id = "contact",
  standalone = false,
}: {
  id?: string;
  standalone?: boolean;
}) {
  return (
    <Section
      id={id}
      aria-label="Contact"
      className={
        standalone
          ? "flex min-h-[78dvh] scroll-mt-8 flex-col justify-center py-28"
          : "scroll-mt-8 py-24 sm:py-32"
      }
    >
      <div className="flex flex-col items-center text-center">
        <Eyebrow index={standalone ? undefined : "04"} className="mb-8">
          Contact
        </Eyebrow>

        <h2 className="font-display max-w-[24ch] text-[clamp(1.9rem,3.8vw,3.4rem)] leading-[1.06]">
          <RevealHeading>{site.contact.headline}</RevealHeading>
        </h2>

        <Reveal delay={0.12} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              href={site.emailHref}
              ariaLabel={`Email ${site.firstName} at ${site.email}`}
              className="rounded-[2px] border border-ink bg-ink px-7 py-4 text-bg transition-colors duration-100 ease-[cubic-bezier(0.4,0,1,1)] hover:bg-transparent hover:text-ink focus-visible:bg-transparent focus-visible:text-ink"
            >
              <span className="font-display text-[1.0625rem] leading-none">
                Email {site.firstName}
              </span>
            </MagneticButton>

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
            ) : null}

            <a
              href={asset(site.cvPath)}
              download
              className="group -my-2 inline-flex min-h-[44px] items-center gap-1.5 py-2 text-ink-muted transition-colors hover:text-ink"
            >
              <span className="text-[0.95rem]">Download resume</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-8">
          <a
            href={site.phoneHref}
            className="font-mono -my-2 inline-flex min-h-[44px] items-center py-2 text-sm tabular-nums text-ink-muted transition-colors hover:text-ink"
          >
            {site.phone}
          </a>
        </Reveal>

        <Reveal delay={0.26} className="mt-14 w-full border-t border-hairline pt-6">
          <div className="flex justify-center">
            <Slate items={[`EMAIL ${site.email}`, site.location]} />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
