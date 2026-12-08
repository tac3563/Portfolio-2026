import { notFound } from "next/navigation";
import { CaseStudyHero } from "@/components/case-study/hero";
import { CaseStudyStory } from "@/components/case-study/story";
import { CaseStudyPlan } from "@/components/case-study/plan";
import { CaseStudyNextProject } from "@/components/case-study/next-project";
import { PageReveal } from "@/components/layout/page-reveal";
import { getNextProject, getProjectWithPage } from "@/lib/load-projects";

type CaseStudyArticleProps = {
  params: Promise<{ slug: string }>;
};

export async function CaseStudyArticle({ params }: CaseStudyArticleProps) {
  const { slug } = await params;
  const project = await getProjectWithPage(slug);
  if (!project) notFound();

  const nextProject = await getNextProject(project.slug);

  return (
    <>
      <article aria-labelledby="case-study-heading" className="case-study-article">
        <CaseStudyHero project={project} />
        {project.status === "published" ? (
          <CaseStudyStory story={project.caseStudy} />
        ) : (
          <CaseStudyPlan plan={project.plan} />
        )}
      </article>
      <PageReveal />
      {nextProject.slug !== project.slug && <CaseStudyNextProject project={nextProject} />}
    </>
  );
}
