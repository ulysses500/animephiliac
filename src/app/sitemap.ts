import type { MetadataRoute } from "next";
import { capabilities } from "@/content/capabilities";
import { allPeople, allProjects, allResearch } from "@/lib/content";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-11T00:00:00Z");

  const staticRoutes = [
    "",
    "/capabilities",
    "/projects",
    "/research",
    "/team",
    "/about",
    "/contact",
    "/privacy",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const capabilityRoutes = capabilities.map((capability) => ({
    url: `${siteUrl}/capabilities/${capability.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const projectRoutes = allProjects.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const researchRoutes = allResearch.map((item) => ({
    url: `${siteUrl}/research/${item.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const teamRoutes = allPeople.map((person) => ({
    url: `${siteUrl}/team/${person.slug}`,
    lastModified,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [
    ...staticRoutes,
    ...capabilityRoutes,
    ...projectRoutes,
    ...researchRoutes,
    ...teamRoutes,
  ];
}
