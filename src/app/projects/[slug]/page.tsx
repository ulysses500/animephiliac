import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ImageFigure } from "@/components/responsive-image";
import { StatusBadge } from "@/components/ui/status-badge";
import { allProjects, getProject } from "@/lib/content";
import { categoryLabels, formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article>
      <header className="relative overflow-hidden border-b border-steel/50">
        <div className="absolute inset-0 grid-field opacity-30" aria-hidden="true" />
        <div className="container-page relative py-14 sm:py-16">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-platinum"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All projects
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted">
              {categoryLabels[project.category]}
            </span>
            <StatusBadge status={project.status} />
            <span className="font-mono text-[0.66rem] text-muted">
              {formatDate(project.date)}
            </span>
          </div>
          <h1 className="mt-4 max-w-3xl text-balance font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {project.summary}
          </p>
        </div>
      </header>

      {project.image ? (
        <div className="container-page pt-10">
          <ImageFigure
            image={project.image}
            sizes="(min-width: 1024px) 72rem, 100vw"
            priority
          />
        </div>
      ) : null}

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-10">
          <Section title="Problem">
            <p>{project.problem}</p>
          </Section>
          <Section title="Approach">
            <p>{project.approach}</p>
          </Section>
          <Section title="What we built">
            <List items={project.built} />
          </Section>
          {project.notBuilt && project.notBuilt.length > 0 ? (
            <Section title="What we did not build">
              <List items={project.notBuilt} muted />
            </Section>
          ) : null}
          {project.results ? (
            <Section title="Results">
              <p>{project.results}</p>
            </Section>
          ) : null}
          <Section title="Limitations and known failure modes">
            <List items={project.limitations} />
          </Section>
          {project.security && project.security.length > 0 ? (
            <Section title="Security, privacy and safety">
              <List items={project.security} />
            </Section>
          ) : null}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Panel title="Contributors">
            <ul className="space-y-4">
              {project.contributors.map((contributor) => (
                <li key={contributor.name}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-heading text-sm font-semibold">
                      {contributor.profileSlug ? (
                        <Link
                          href={`/team/${contributor.profileSlug}`}
                          className="transition-colors hover:text-emerald"
                        >
                          {contributor.name}
                        </Link>
                      ) : (
                        contributor.name
                      )}
                    </p>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-emerald">
                      {contributor.role}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {contributor.contribution}
                  </p>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Technology">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[0.3rem] border border-steel/60 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Panel>

          {project.demoUrl || project.repositoryUrl ? (
            <Panel title="Links">
              <ul className="space-y-2 text-sm">
                {project.repositoryUrl ? (
                  <li>
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-emerald hover:text-mint"
                    >
                      Repository
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ) : null}
                {project.demoUrl ? (
                  <li>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-emerald hover:text-mint"
                    >
                      Demonstration
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ) : null}
              </ul>
            </Panel>
          ) : null}

          <Panel title="Status">
            <p className="text-sm leading-relaxed text-muted">
              This project is labelled <strong className="text-platinum">{project.status.replace("-", " ")}</strong>.
              Please treat it at that maturity level until an updated case study
              says otherwise.
            </p>
          </Panel>
        </aside>
      </div>
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-heading text-xl font-semibold sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
        {children}
      </div>
    </section>
  );
}

function List({ items, muted = false }: { items: string[]; muted?: boolean }) {
  return (
    <ul className={muted ? "space-y-2" : "space-y-2"}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            className={`mt-2 h-1 w-1 shrink-0 rounded-full ${muted ? "bg-steel" : "bg-emerald"}`}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-card border border-steel/70 bg-deepslate/50 p-5">
      <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-emerald">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </div>
  );
}
