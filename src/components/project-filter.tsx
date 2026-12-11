"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { categoryLabels, cn } from "@/lib/utils";
import type { Project, ProjectCategory } from "@/types/content";

const filters: Array<{ value: "all" | ProjectCategory; label: string }> = [
  { value: "all", label: "All" },
  { value: "ai-agents", label: categoryLabels["ai-agents"] },
  { value: "cybersecurity", label: categoryLabels.cybersecurity },
  { value: "industrial-ai", label: categoryLabels["industrial-ai"] },
  { value: "engineering", label: categoryLabels.engineering },
];

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<"all" | ProjectCategory>("all");

  const filtered = useMemo(
    () =>
      active === "all"
        ? projects
        : projects.filter((project) => project.category === active),
    [active, projects],
  );

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => setActive(filter.value)}
            aria-pressed={active === filter.value}
            className={cn(
              "rounded-control border px-3 py-2 font-mono text-[0.66rem] uppercase tracking-[0.12em] transition-colors",
              active === filter.value
                ? "border-emerald bg-emerald/10 text-emerald"
                : "border-steel text-muted hover:border-emerald/40 hover:text-platinum",
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <p className="mt-4 font-mono text-xs text-muted" aria-live="polite">
        {filtered.length} project{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-card border border-steel/60 bg-deepslate/40 p-6 text-sm text-muted">
          No projects in this category yet.
        </p>
      )}
    </div>
  );
}
