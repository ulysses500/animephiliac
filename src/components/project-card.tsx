import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ResponsiveImage } from "@/components/responsive-image";
import { StatusBadge } from "@/components/ui/status-badge";
import { categoryLabels, formatDate } from "@/lib/utils";
import type { Project } from "@/types/content";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-card border border-steel/70 bg-deepslate/60 p-6 transition-colors hover:border-emerald/50 focus-within:ring-2 focus-within:ring-mint/60 focus-within:ring-offset-2 focus-within:ring-offset-ink">
      {project.image ? (
        <div className="relative -mx-6 -mt-6 mb-5 aspect-[16/9] overflow-hidden rounded-t-card border-b border-steel/60 bg-ink">
          <ResponsiveImage
            image={project.image}
            sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[0.63rem] uppercase tracking-[0.16em] text-muted">
          {categoryLabels[project.category]}
        </span>
        <StatusBadge status={project.status} />
      </div>

      <h3 className="mt-5 font-heading text-xl font-semibold leading-snug">
        <Link
          href={`/projects/${project.slug}`}
          className="after:absolute after:inset-0 after:rounded-card"
        >
          {project.title}
        </Link>
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {project.summary}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.technologies.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="rounded-[0.3rem] border border-steel/60 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-steel/50 pt-4">
        <span className="font-mono text-[0.63rem] text-muted">
          {formatDate(project.date)}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald">
          Case study
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
