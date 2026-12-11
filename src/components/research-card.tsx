import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatDate } from "@/lib/utils";
import type { Research } from "@/types/content";

export function ResearchCard({ item }: { item: Research }) {
  return (
    <article className="group relative flex h-full flex-col rounded-card border border-steel/70 bg-deepslate/60 p-6 transition-colors hover:border-emerald/50 focus-within:ring-2 focus-within:ring-mint/60 focus-within:ring-offset-2 focus-within:ring-offset-ink">
      <div className="flex items-center justify-between gap-3">
        <StatusBadge status={item.status} kind="research" />
        <span className="font-mono text-[0.63rem] text-muted">
          {formatDate(item.date)}
        </span>
      </div>

      <h3 className="mt-5 font-heading text-lg font-semibold leading-snug">
        <Link
          href={`/research/${item.slug}`}
          className="after:absolute after:inset-0 after:rounded-card"
        >
          {item.title}
        </Link>
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {item.summary}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {item.topics.map((topic) => (
          <span
            key={topic}
            className="rounded-[0.3rem] border border-steel/60 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted"
          >
            {topic}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-steel/50 pt-4">
        <span className="font-mono text-[0.63rem] text-muted">
          {item.authors.join(", ")}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald">
          Read note
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
