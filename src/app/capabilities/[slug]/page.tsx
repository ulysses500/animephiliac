import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ProjectCard } from "@/components/project-card";
import { ImageFigure } from "@/components/responsive-image";
import { capabilities, getCapability } from "@/content/capabilities";
import { allProjects } from "@/lib/content";
import type { ProjectCategory } from "@/types/content";

const categoryByCapability: Record<string, ProjectCategory> = {
  "ai-agents": "ai-agents",
  "ai-security": "cybersecurity",
  "industrial-ai": "industrial-ai",
};

export function generateStaticParams() {
  return capabilities.map((capability) => ({ slug: capability.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const capability = getCapability(slug);
  if (!capability) return { title: "Capability not found" };
  return { title: capability.name, description: capability.summary };
}

export default async function CapabilityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const capability = getCapability(slug);
  if (!capability) notFound();

  const relatedCategory = categoryByCapability[capability.slug];
  const relatedProjects = allProjects.filter(
    (project) => project.category === relatedCategory,
  );

  return (
    <>
      <PageHero
        eyebrow={`Capabilities · ${capability.kicker}`}
        title={capability.name}
        description={capability.summary}
      />

      <section className="section">
        <div className="container-page">
          <Link
            href="/capabilities"
            className="inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-platinum"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All capabilities
          </Link>

          <ImageFigure
            image={capability.image}
            sizes="(min-width: 1024px) 72rem, 100vw"
            className="mt-8"
          />

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-8">
              {capability.detail.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-relaxed text-muted sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="space-y-6">
              <div className="rounded-card border border-steel/70 bg-deepslate/50 p-6">
                <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-emerald">
                  What this includes
                </h2>
                <ul className="mt-4 space-y-2">
                  {capability.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-card border border-steel/70 bg-deepslate/50 p-6">
                <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-emerald">
                  Boundaries
                </h2>
                <ul className="mt-4 space-y-2">
                  {capability.boundaries.map((boundary) => (
                    <li
                      key={boundary}
                      className="flex items-start gap-2 text-sm text-muted"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-steel"
                        aria-hidden="true"
                      />
                      {boundary}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {relatedProjects.length > 0 ? (
            <div className="mt-16">
              <h2 className="font-heading text-2xl font-semibold">
                Related work
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
