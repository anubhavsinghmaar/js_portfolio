import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { clients, getClient } from "@/data/clients";
import { projectsForClient } from "@/data/projects";
import { crafts } from "@/data/crafts";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/sections/Footer";
import { Eyebrow } from "@/components/ui/layout";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/reveal";
import type { Wash } from "@/components/ui/FrameFallback";

const WASHES: Wash[] = ["rose", "sage", "powder"];

export const dynamicParams = false;

export function generateStaticParams() {
  return clients.map((c) => ({ client: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ client: string }>;
}): Promise<Metadata> {
  const { client: slug } = await params;
  const client = getClient(slug);
  if (!client) return {};
  return {
    title: `${client.name} — work`,
    description: client.line,
    alternates: { canonical: `/work/client/${client.slug}` },
  };
}

/**
 * Blueprint §3 — client hub template. Header (logo pending → styled name,
 * years, one line) → that client's project cards → related-craft chips.
 */
export default async function ClientHubPage({
  params,
}: {
  params: Promise<{ client: string }>;
}) {
  const { client: slug } = await params;
  const client = getClient(slug);
  if (!client) notFound();

  const clientProjects = projectsForClient(client.slug);
  const relatedCraftSlugs = new Set(
    clientProjects.flatMap((p) => Object.keys(p.crafts))
  );
  const relatedCrafts = crafts.filter((c) => relatedCraftSlugs.has(c.slug));

  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* header */}
        <header className="safe-x pb-12 pt-28 sm:pt-36">
          <Link
            href="/work/"
            className="slate-label inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-ink"
          >
            <span aria-hidden="true">←</span> All work
          </Link>

          <div className="mt-8">
            <Eyebrow>Client · {client.years}</Eyebrow>
            {/* TODO: client logo (1:1, monochrome) — styled name until then */}
            <h1 className="font-display mt-5 max-w-[16ch] text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="rise-on-load">{client.name}</span>
              </span>
            </h1>
            <p className="mt-5 max-w-[58ch] text-[1.1rem] leading-relaxed text-ink-muted">
              {client.line}
            </p>
          </div>
        </header>

        {/* projects */}
        <section className="safe-x pb-16" aria-label={`${client.name} projects`}>
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
            {clientProjects.map((project, i) => (
              <Reveal key={project.slug} delay={(i % 2) * 0.05}>
                <ProjectCard project={project} wash={WASHES[i % 3]} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* related crafts */}
        {relatedCrafts.length > 0 ? (
          <section className="safe-x border-t border-hairline py-12" aria-label="Related crafts">
            <Eyebrow className="mb-6">Related crafts</Eyebrow>
            <div className="flex flex-wrap gap-1.5">
              {relatedCrafts.map((craft) => (
                <Link
                  key={craft.slug}
                  href={`/work/craft/${craft.slug}/`}
                  className="slate-label rounded-[2px] border border-hairline bg-surface px-2.5 py-1.5 transition-colors hover:bg-surface-2"
                >
                  {craft.name}
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </>
  );
}
