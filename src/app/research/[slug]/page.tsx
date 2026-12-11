import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import { allResearch, getResearchItem } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return allResearch.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getResearchItem(slug);
  if (!item) return { title: "Research note not found" };
  return { title: item.title, description: item.summary };
}

export default async function ResearchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getResearchItem(slug);
  if (!item) notFound();

  return (
    <article>
      <header className="relative overflow-hidden border-b border-steel/50">
        <div className="absolute inset-0 grid-field opacity-30" aria-hidden="true" />
        <div className="container-page relative py-14 sm:py-16">
          <Link
            href="/research"
            className="inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-platinum"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All research
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <StatusBadge status={item.status} kind="research" />
            <span className="font-mono text-[0.66rem] text-muted">
              {formatDate(item.date)}
            </span>
            <span className="font-mono text-[0.66rem] text-muted">
              {item.authors.join(", ")}
            </span>
          </div>
          <h1 className="mt-4 max-w-3xl text-balance font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            {item.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {item.summary}
          </p>
        </div>
      </header>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          <section className="rounded-card border border-steel/70 bg-deepslate/50 p-6">
            <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-emerald">
              Abstract
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-platinum sm:text-base">
              {item.abstract}
            </p>
          </section>

          <div className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
            {item.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Panel title="Topics">
            <div className="flex flex-wrap gap-2">
              {item.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-[0.3rem] border border-steel/60 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted"
                >
                  {topic}
                </span>
              ))}
            </div>
          </Panel>

          {item.limitations && item.limitations.length > 0 ? (
            <Panel title="Limitations">
              <ul className="space-y-2 text-sm leading-relaxed text-muted">
                {item.limitations.map((limitation) => (
                  <li key={limitation} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-steel" aria-hidden="true" />
                    {limitation}
                  </li>
                ))}
              </ul>
            </Panel>
          ) : null}

          {item.link ? (
            <Panel title="Link">
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 text-sm text-emerald hover:text-mint"
              >
                Read the source
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Panel>
          ) : null}

          <Panel title="Publication status">
            <p className="text-sm leading-relaxed text-muted">
              This is a <strong className="text-platinum">{item.status.replace("-", " ")}</strong>{" "}
              note, not a peer-reviewed publication. Please cite the working
              title and date.
            </p>
          </Panel>
        </aside>
      </div>
    </article>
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
