import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cacheLife } from "next/cache";
import {
  caseStudySectionsSchema,
  developmentPlanSectionsSchema,
  projectFrontmatterSchema,
} from "@/lib/project-schema";
import { renderMarkdown } from "@/lib/render-markdown";
import { splitMarkdownSections } from "@/lib/split-markdown-sections";
import type { ProjectSummary, ProjectWithPage } from "@/types/content";

const PROJECTS_DIRECTORY = path.join(process.cwd(), "src/content/projects");

type Project = ProjectWithPage | (ProjectSummary & { status: "upcoming" });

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

  if (frontmatter.status === "in-development") {
    const sections = developmentPlanSectionsSchema.safeParse(splitMarkdownSections(content));
    if (!sections.success) {
      throw new Error(`${fileName} needs ## Brief and ## Architecture sections.`);
    }

    return {
      order: frontmatter.order,
      project: {
        ...summary,
        status: "in-development",
        links: frontmatter.links,
        highlights: frontmatter.highlights,
        plan: {
          brief: renderMarkdown(sections.data.brief),
          architecture: renderMarkdown(sections.data.architecture),
          stack: frontmatter.stack,
          features: frontmatter.features,
          challenges: frontmatter.challenges,
        },
      },
    };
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
      highlights: frontmatter.highlights,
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

/** Projects with their own page (published or in development), in order. */
export async function getProjectWithPageSummaries(): Promise<ProjectSummary[]> {
  return (await getProjectSummaries()).filter((project) => project.status !== "upcoming");
}

export async function getProjectWithPage(slug: string): Promise<ProjectWithPage | undefined> {
  return (await loadProjects()).find(
    (project): project is ProjectWithPage => project.slug === slug && project.status !== "upcoming",
  );
}

/** The project with a page after this one, wrapping round to the first. */
export async function getNextProject(slug: string): Promise<ProjectSummary> {
  const projectsWithPages = await getProjectWithPageSummaries();
  const index = projectsWithPages.findIndex((project) => project.slug === slug);

  return projectsWithPages[(index + 1) % projectsWithPages.length];
}
