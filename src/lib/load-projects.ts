import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cacheLife } from "next/cache";
import { caseStudySectionsSchema, projectFrontmatterSchema } from "@/lib/project-schema";
import { renderMarkdown } from "@/lib/render-markdown";
import { splitMarkdownSections } from "@/lib/split-markdown-sections";
import type { ProjectSummary, PublishedProject } from "@/types/content";

const PROJECTS_DIRECTORY = path.join(process.cwd(), "src/content/projects");

type Project = PublishedProject | (ProjectSummary & { status: "upcoming" });

type OrderedProject = {
  order: number;
  project: Project;
};

async function readProject(fileName: string): Promise<OrderedProject> {
  const slug = path.basename(fileName, ".md");
  const { data, content } = matter(await readFile(path.join(PROJECTS_DIRECTORY, fileName), "utf8"));
  const parsed = projectFrontmatterSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(`Invalid frontmatter in ${fileName}: ${parsed.error.message}`);
  }

  const frontmatter = parsed.data;
  const summary = {
    slug,
    title: frontmatter.title,
    summary: frontmatter.summary,
    client: frontmatter.client,
    role: frontmatter.role,
    year: frontmatter.year,
    tags: frontmatter.tags,
    award: frontmatter.award,
    video: frontmatter.video,
  };

  if (frontmatter.status === "upcoming") {
    return { order: frontmatter.order, project: { ...summary, status: "upcoming" } };
  }

  const sections = caseStudySectionsSchema.safeParse(splitMarkdownSections(content));
  if (!sections.success) {
    throw new Error(`${fileName} needs ## Brief, ## Approach and ## Outcome sections.`);
  }

  return {
    order: frontmatter.order,
    project: {
      ...summary,
      status: "published",
      links: frontmatter.links,
      shareImage: frontmatter.shareImage,
      caseStudy: {
        brief: renderMarkdown(sections.data.brief),
        approach: renderMarkdown(sections.data.approach),
        outcome: renderMarkdown(sections.data.outcome),
        stack: frontmatter.stack,
        challenges: frontmatter.challenges,
        metrics: frontmatter.metrics,
      },
    },
  };
}

async function loadProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("max");

  const fileNames = (await readdir(PROJECTS_DIRECTORY)).filter((name) => name.endsWith(".md"));
  const projects = await Promise.all(fileNames.map(readProject));

  return projects.sort((a, b) => a.order - b.order).map(({ project }) => project);
}

function toSummary(project: Project): ProjectSummary {
  return {
    slug: project.slug,
    status: project.status,
    title: project.title,
    summary: project.summary,
    client: project.client,
    role: project.role,
    year: project.year,
    tags: project.tags,
    award: project.award,
    video: project.video,
  };
}

/** Every project, in order, without case studies: for cards. */
export async function getProjectSummaries(): Promise<ProjectSummary[]> {
  return (await loadProjects()).map(toSummary);
}

/** Projects with a case study page, in order. */
export async function getPublishedProjectSummaries(): Promise<ProjectSummary[]> {
  return (await getProjectSummaries()).filter((project) => project.status === "published");
}

export async function getPublishedProject(slug: string): Promise<PublishedProject | undefined> {
  return (await loadProjects()).find(
    (project): project is PublishedProject =>
      project.slug === slug && project.status === "published",
  );
}

/** The published project after this one, wrapping round to the first. */
export async function getNextProject(slug: string): Promise<ProjectSummary> {
  const published = await getPublishedProjectSummaries();
  const index = published.findIndex((project) => project.slug === slug);

  return published[(index + 1) % published.length];
}
