import Link from "next/link";
import { clients } from "@/data/clients";
import { crafts } from "@/data/crafts";
import { projectsForClient, projectsForCraft } from "@/data/projects";
import { Section, Eyebrow } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

/**
 * Blueprint §1 block 4 - the two doors. A split panel: Browse by Client
 * (six client wordmarks - logos are pending assets, styled names until then)
 * and Browse by Craft (the nine craft names as a plain list). Beneath the
 * panel, one plain link: See all work - nobody has to pick a door.
 */
export function TwoDoors() {
  return (
    <Section id="doors" className="py-20 sm:py-24" aria-label="Browse the work">
      <header className="mb-10">
        <Eyebrow index="01">The work · one library, two doors</Eyebrow>
      </header>

      <Reveal>
        <div className="grid overflow-hidden rounded-[4px] border border-hairline bg-surface md:grid-cols-2">
          {/* left - by client */}
          <Link
            href="/work/"
            className="group flex flex-col gap-7 border-b border-hairline p-8 transition-colors duration-100 hover:bg-surface-2 focus-visible:bg-surface-2 md:border-b-0 md:border-r sm:p-10"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] leading-tight">
                Browse by Client
              </h3>
              <span
                aria-hidden="true"
                className="text-ink-muted transition-transform duration-200 group-hover:translate-x-1"
              >
                ↗
              </span>
            </div>
            {/* TODO: client logo SVGs (1:1, monochrome) - styled names until then */}
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {clients.map((c) => (
                <li key={c.slug} className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[0.9rem]">{c.name}</span>
                  <span className="slate-label text-[10px]">
                    {projectsForClient(c.slug).length}
                  </span>
                </li>
              ))}
            </ul>
          </Link>

          {/* right - by craft */}
          <Link
            href="/work/#by-craft"
            className="group flex flex-col gap-7 p-8 transition-colors duration-100 hover:bg-surface-2 focus-visible:bg-surface-2 sm:p-10"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] leading-tight">
                Browse by Craft
              </h3>
              <span
                aria-hidden="true"
                className="text-ink-muted transition-transform duration-200 group-hover:translate-x-1"
              >
                ↗
              </span>
            </div>
            <ul className="columns-1 gap-6 sm:columns-2">
              {crafts.map((craft) => (
                <li
                  key={craft.slug}
                  className="flex items-baseline justify-between gap-3 py-1"
                >
                  <span className="text-[0.95rem] text-ink">{craft.name}</span>
                  <span className="slate-label text-[10px]">
                    {projectsForCraft(craft.slug).length}
                  </span>
                </li>
              ))}
            </ul>
          </Link>
        </div>
      </Reveal>

      <div className="mt-6">
        <Link
          href="/work/#all"
          className="slate-label inline-flex min-h-[44px] items-center gap-2 text-ink transition-opacity hover:opacity-70"
        >
          See all work <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Section>
  );
}
