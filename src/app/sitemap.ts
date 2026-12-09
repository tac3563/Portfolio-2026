import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getProjectWithPageSummaries } from "@/lib/load-projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projectsWithPages = await getProjectWithPageSummaries();

  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}${site.cvPageHref}`, changeFrequency: "monthly", priority: 0.7 },
    ...projectsWithPages.map((project) => ({
      url: `${site.url}/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
