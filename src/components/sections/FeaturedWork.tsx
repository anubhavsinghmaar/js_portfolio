import { featuredProjects } from "@/data/projects";
import { Section, Eyebrow } from "@/components/ui/layout";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal, RevealHeading } from "@/components/ui/reveal";
import type { Wash } from "@/components/ui/FrameFallback";

const WASHES: Wash[] = ["rose", "powder", "sage"];

/**
 * Blueprint §1 block 3 — featured work. Three large cards, full width each,
 * stacked. Order: Xpert Sahab, Numer, Shade Shastra. Each links to its
 * project page.
 */
export function FeaturedWork() {
  return (
    <Section id="featured" className="scroll-mt-8 py-20 sm:py-28" aria-label="Featured work">
      <header className="mb-12 flex flex-col gap-5">
        <Eyebrow index="01">Featured work</Eyebrow>
        <h2 className="font-display max-w-[24ch] text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.04]">
          <RevealHeading>The IPs and campaigns I produce,</RevealHeading>
          <RevealHeading delay={0.08}>script to final cut.</RevealHeading>
        </h2>
      </header>

      <div className="flex flex-col gap-16">
        {featuredProjects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 0.05}>
            <ProjectCard project={project} size="feature" wash={WASHES[i % 3]} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
