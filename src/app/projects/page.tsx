import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ProjectFilter } from "@/components/project-filter";
import { allProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Early-stage projects from ANIMEPHILIAC across AI agents, security, industrial AI and engineering. Each entry states its real maturity level and limitations.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Work with its maturity stated up front."
        description="Completed work, prototypes, research and planned directions are labelled separately. Filter by area, then read the full case study for evidence, limitations and contributor credit."
      />
      <section className="section">
        <div className="container-page">
          <ProjectFilter projects={allProjects} />
        </div>
      </section>
    </>
  );
}
