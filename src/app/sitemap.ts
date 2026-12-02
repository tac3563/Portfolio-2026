import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getPublishedProjectSummaries } from "@/lib/load-projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const publishedProjects = await getPublishedProjectSummaries();

  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...publishedProjects.map((project) => ({
      url: `${site.url}/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
