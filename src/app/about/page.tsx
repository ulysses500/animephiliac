import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ImageFigure } from "@/components/responsive-image";
import { Emblem } from "@/components/logo";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/content/media";
import { buttonClass } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "ANIMEPHILIAC is an emerging engineering collective building intelligent AI agents and secure autonomous systems. Read how we work and what we are careful about.",
};

const principles = [
  {
    title: "Evidence over claims",
    body: "We label work by its real maturity. Completed, prototype, research and planned are not interchangeable, and neither are the words we use to describe them.",
  },
  {
    title: "Security as a starting condition",
    body: "Permissions, approval points and logging are part of the design from the beginning, not a hardening pass at the end.",
  },
  {
    title: "Explicit boundaries",
    body: "We say what a system does not do. A clearly stated limitation is more useful than an optimistic promise.",
  },
  {
    title: "Credit people accurately",
    body: "Contributions are listed precisely. Collaborative work is described as collaborative.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A credible collective before a big company."
        description="ANIMEPHILIAC is an emerging engineering collective. We are early, and we would rather show that clearly than borrow the language of a company we have not yet become."
      />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div className="space-y-6 text-sm leading-relaxed text-muted sm:text-base">
            <p>
              ANIMEPHILIAC began with a straightforward observation: the same
              systems that make agents useful — tool access, memory, the ability
              to act — are also what make them risky. We are exploring how to
              build those systems with protection, intelligence and engineering
              precision applied together.
            </p>
            <p>
              Our current work is research-led. We build small prototypes in
              isolated environments, document what they can and cannot do, and
              publish limitations alongside any result. We do not claim
              customers, certifications or production capabilities we do not
              have.
            </p>
            <p>
              The collective is based in Pondicherry and is intentionally small.
              As it grows, the same rule applies: the quality of the work and
              the accuracy of the credit should carry the reputation, not the
              size of the claims.
            </p>
          </div>

          <div className="rounded-card border border-steel/70 bg-deepslate/50 p-6">
            <div className="flex items-center gap-3">
              <Emblem className="h-9 w-9 text-platinum" />
              <span className="font-heading text-sm font-semibold uppercase tracking-[0.2em]">
                ANIMEPHILIAC
              </span>
            </div>
            <p className="mt-4 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-emerald">
              Intelligence engineered. Security built in.
            </p>
            <dl className="mt-6 space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                  Status
                </dt>
                <dd className="mt-1 text-platinum">Emerging collective</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                  Based in
                </dt>
                <dd className="mt-1 text-platinum">Pondicherry, India</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                  Focus
                </dt>
                <dd className="mt-1 text-platinum">
                  AI agents, applied security, industrial systems
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section border-t border-steel/50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Identity"
            title="Aegis Core."
            description="An engineered enclosure, a small central core and deliberate negative space. The identity is built to stay legible at favicon size and in one colour."
          />
          <div className="mt-10 space-y-8">
            <ImageFigure
              image={media.brandBoard}
              sizes="(min-width: 1024px) 72rem, 100vw"
            />
            <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  The board shows the horizontal, stacked and monochrome
                  lockups, the palette and the typographic direction. Protection,
                  intelligence and engineering precision are expressed through
                  geometry rather than a literal shield or padlock.
                </p>
                <p>
                  Concept artwork is a starting point, not a finished master.
                  The production mark is redrawn as the responsive SVG used in
                  the site header and footer.
                </p>
              </div>
              <ImageFigure
                image={media.aegisCore}
                sizes="(min-width: 1024px) 40rem, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-steel/50 bg-deepslate/30">
        <div className="container-page">
          <p className="eyebrow">How we work</p>
          <h2 className="mt-3 max-w-2xl text-balance font-heading text-3xl font-semibold leading-tight sm:text-4xl">
            Four principles we hold to.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <article
                key={principle.title}
                className="rounded-card border border-steel/70 bg-ink/60 p-6"
              >
                <span className="font-mono text-xs text-emerald">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-heading text-lg font-semibold">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {principle.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page rounded-card border border-steel/70 bg-deepslate/50 p-8 text-center sm:p-12">
          <p className="eyebrow">Collaborate</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-balance font-heading text-2xl font-semibold sm:text-3xl">
            If this way of working fits, we should talk.
          </h2>
          <div className="mt-6 flex justify-center">
            <Link href="/contact" className={buttonClass("primary")}>
              Start a conversation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
