import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { site } from "@/config/site";
import { caseStudy } from "@/content/projects";
import { fillTemplate } from "@/lib/fill-template";
import { CaseStudyHeader } from "@/components/case-study/header";
import { CaseStudyArticle } from "@/components/case-study/article";
import { Footer } from "@/components/layout/footer";
import { getProjectWithPage, getProjectWithPageSummaries } from "@/lib/load-projects";

export async function generateStaticParams() {
  return (await getProjectWithPageSummaries()).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectWithPage(slug);
  if (!project) notFound();

  const title = `${project.title} | ${site.name}`;
  const url = `/projects/${project.slug}`;
  const images =
    project.status === "published" && project.shareImage
      ? [
          {
            url: project.shareImage,
            width: 1200,
            height: 630,
            alt: fillTemplate(caseStudy.shareImageAlt, { title: project.title }),
          },
        ]
      : undefined;

  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description: project.summary, images },
    twitter: { card: "summary_large_image", title, description: project.summary, images },
  };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <>
      <CaseStudyHeader backLink={caseStudy.backLink} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense>
          <CaseStudyArticle params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
