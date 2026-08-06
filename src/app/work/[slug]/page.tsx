import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pagedProjects, getProject, getNextProject } from "@/data/projects";
import { getClient } from "@/data/clients";
import { site } from "@/data/site";
import { ProjectLayout } from "@/components/sections/ProjectLayout";
import { NumerCaseStudy } from "@/components/sections/NumerCaseStudy";

export const dynamicParams = false;

export function generateStaticParams() {
  return pagedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const client = getClient(project.client);
  const title = `${project.title} · ${client?.name ?? ""}`;
  const description = project.brief;
  const url = `${site.meta.url}/work/${project.slug}`;

  return {
    title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      url,
      title: `${title} · Jahanvi Sharma`,
      description,
      images: [
        { url: site.meta.ogImage, width: 1200, height: 630, alt: title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Jahanvi Sharma`,
      description,
      images: [site.meta.ogImage],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.kind === "hub-only") notFound();

  const next = getNextProject(slug);

  if (project.kind === "case-study") {
    return <NumerCaseStudy project={project} next={next} />;
  }
  return <ProjectLayout project={project} next={next} />;
}
