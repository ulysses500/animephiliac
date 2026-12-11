import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Person } from "@/types/content";

export function TeamCard({ person }: { person: Person }) {
  return (
    <article className="relative flex h-full flex-col rounded-card border border-steel/70 bg-deepslate/60 p-6 transition-colors hover:border-emerald/50 focus-within:ring-2 focus-within:ring-mint/60 focus-within:ring-offset-2 focus-within:ring-offset-ink">
      <div className="flex items-center gap-4">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-[0.5rem] border border-steel bg-ink font-heading text-lg font-semibold text-emerald"
          aria-hidden="true"
        >
          F
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold">
            <Link href={`/team/${person.slug}`} className="after:absolute after:inset-0 after:rounded-card">
              {person.name}
            </Link>
          </h3>
          <p className="text-sm text-muted">{person.role}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted">{person.bio}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {person.focus.map((focus) => (
          <span
            key={focus}
            className="rounded-[0.3rem] border border-steel/60 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted"
          >
            {focus}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-steel/50 pt-4 text-xs">
        <span className="font-mono text-muted">{person.location}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-emerald">
          Profile
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
