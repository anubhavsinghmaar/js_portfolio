import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { work, getCaseStudy, getNextCaseStudy } from "@/data/work";
import { site } from "@/data/site";
import { CaseStudyLayout } from "@/components/sections/CaseStudyLayout";

export const dynamicParams = false;

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const title = `${study.title} — ${study.client}`;
  const description = study.overview;
  const url = `${site.meta.url}/work/${study.slug}`;

  return {
    title,
    description,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      type: "article",
      url,
      title: `${title} — Jahanvi Sharma`,
      description,
      images: [
        { url: site.meta.ogImage, width: 1200, height: 630, alt: title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — Jahanvi Sharma`,
      description,
      images: [site.meta.ogImage],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const next = getNextCaseStudy(slug);
  return <CaseStudyLayout study={study} next={next} />;
}
