import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, priority: 1, changeFrequency: "monthly" },
    ...PROJECTS.map((project) => ({
      url: `${SITE.url}/work/${project.slug}`,
      priority: project.featured ? 0.8 : 0.6,
      changeFrequency: "yearly" as const,
    })),
  ];
}
