import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { crafts, getCraft } from "@/data/crafts";
import { projectsForCraft } from "@/data/projects";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/sections/Footer";
import { Eyebrow } from "@/components/ui/layout";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/reveal";
import type { Wash } from "@/components/ui/FrameFallback";

const WASHES: Wash[] = ["sage", "powder", "rose"];

export const dynamicParams = false;

export function generateStaticParams() {
  return crafts.map((c) => ({ craft: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ craft: string }>;
}): Promise<Metadata> {
  const { craft: slug } = await params;
  const craft = getCraft(slug);
  if (!craft) return {};
  return {
    title: `${craft.name} — craft`,
    description: craft.line,
    alternates: { canonical: `/work/craft/${craft.slug}` },
  };
}

/**
 * Blueprint §4 — craft page template. The craft name as H1 with a first-person
 * statement, then a card for every project carrying the tag — each with the
 * one line saying what she did on that project in THIS craft specifically.
 */
export default async function CraftPage({
  params,
}: {
  params: Promise<{ craft: string }>;
}) {
  const { craft: slug } = await params;
  const craft = getCraft(slug);
  if (!craft) notFound();

  const craftProjects = projectsForCraft(craft.slug);

  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* statement */}
        <header className="safe-x pb-14 pt-28 sm:pt-36">
          <Link
            href="/work/#by-craft"
            className="slate-label inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-ink"
          >
            <span aria-hidden="true">←</span> All crafts
          </Link>

          <div className="mt-8">
            <Eyebrow>Craft</Eyebrow>
            <h1 className="font-display mt-5 max-w-[18ch] text-[clamp(2rem,4.5vw,4rem)] leading-[1.02]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="rise-on-load">{craft.name}</span>
              </span>
            </h1>
            <p className="mt-6 max-w-[58ch] text-[1.1rem] leading-relaxed">
              {craft.statement}
            </p>
          </div>
        </header>

        {/* projects carrying the tag */}
        <section className="safe-x pb-24" aria-label={`${craft.name} projects`}>
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
            {craftProjects.map((project, i) => (
              <Reveal key={project.slug} delay={(i % 2) * 0.05}>
                <ProjectCard
                  project={project}
                  wash={WASHES[i % 3]}
                  line={project.crafts[craft.slug]}
                />
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
