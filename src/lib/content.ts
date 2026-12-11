import { projects as projectRecords } from "@/content/projects";
import { research as researchRecords } from "@/content/research";
import { team as teamRecords } from "@/content/team";
import {
  personSchema,
  projectSchema,
  researchSchema,
} from "@/lib/schemas";
import { z } from "zod";

// Validate content at build time so malformed records fail the build.
export const allProjects = z.array(projectSchema).parse(projectRecords);
export const allResearch = z.array(researchSchema).parse(researchRecords);
export const allPeople = z.array(personSchema).parse(teamRecords);

export const featuredProjects = allProjects.filter((project) => project.featured);

export function getProject(slug: string) {
  return allProjects.find((project) => project.slug === slug);
}

export function getResearchItem(slug: string) {
  return allResearch.find((item) => item.slug === slug);
}

export function getPerson(slug: string) {
  return allPeople.find((person) => person.slug === slug);
}
