import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { allPeople, getPerson } from "@/lib/content";
import { buttonClass } from "@/lib/utils";

export function generateStaticParams() {
  return allPeople.map((person) => ({ slug: person.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) return { title: "Profile not found" };
  return { title: person.name, description: `${person.name} — ${person.role} at ANIMEPHILIAC.` };
}

export default async function PersonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) notFound();

  return (
    <article>
      <header className="relative overflow-hidden border-b border-steel/50">
        <div className="absolute inset-0 grid-field opacity-30" aria-hidden="true" />
        <div className="container-page relative py-14 sm:py-16">
          <Link
            href="/team"
            className="inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-platinum"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All people
          </Link>
          <div className="mt-6 flex items-center gap-4">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-[0.5rem] border border-steel bg-deepslate font-heading text-xl font-semibold text-emerald"
              aria-hidden="true"
            >
              {person.name.charAt(0)}
            </div>
            <div>
              <h1 className="font-heading text-3xl font-semibold sm:text-4xl">
                {person.name}
              </h1>
              <p className="mt-1 text-sm text-muted">
                {person.role} · {person.location}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          <section>
            <h2 className="font-heading text-xl font-semibold">Background</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {person.bio}
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold">
              Contributions
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted sm:text-base">
              {person.contributions.map((contribution) => (
                <li key={contribution} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald" aria-hidden="true" />
                  {contribution}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-card border border-steel/70 bg-deepslate/50 p-5">
            <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-emerald">
              Focus
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {person.focus.map((focus) => (
                <span
                  key={focus}
                  className="rounded-[0.3rem] border border-steel/60 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted"
                >
                  {focus}
                </span>
              ))}
            </div>
          </div>

          {person.links && person.links.length > 0 ? (
            <div className="rounded-card border border-steel/70 bg-deepslate/50 p-5">
              <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-emerald">
                Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {person.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-emerald hover:text-mint"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="rounded-card border border-steel/70 bg-deepslate/50 p-5">
            <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-emerald">
              Contact
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              For recruitment or collaboration enquiries, use the contact form
              and mention {person.name} in your message.
            </p>
            <Link
              href="/contact"
              className={`${buttonClass("secondary")} mt-4 w-full`}
            >
              Get in touch
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
