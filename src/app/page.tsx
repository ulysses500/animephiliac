import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Factory,
  ShieldCheck,
} from "lucide-react";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Emblem } from "@/components/logo";
import { ProjectCard } from "@/components/project-card";
import { ResearchCard } from "@/components/research-card";
import { ResponsiveImage } from "@/components/responsive-image";
import { TeamCard } from "@/components/team-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { capabilities } from "@/content/capabilities";
import { allPeople, allResearch, featuredProjects } from "@/lib/content";
import { buttonClass } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    absolute: "ANIMEPHILIAC — Intelligence engineered. Security built in.",
  },
  description:
    "ANIMEPHILIAC is an emerging engineering collective exploring and building intelligent AI agents and secure autonomous systems for real-world industrial challenges.",
};

const pillarIcons = [Cpu, ShieldCheck, Factory];

const proof = [
  { value: "03", label: "Capability pillars" },
  { value: "02", label: "Research notes" },
  { value: "Open", label: "Collaboration" },
];

const steps = [
  "Map the agent's role and the tools it may reach.",
  "Apply a least-privilege tool policy.",
  "Pause before irreversible or externally visible actions.",
  "Record every decision in an audit trail.",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-steel/50">
        <div className="absolute inset-0 grid-field opacity-50" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="eyebrow">AI agents · Security · Industrial systems</p>
            <h1 className="mt-5 text-balance font-heading text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
              Intelligence engineered.{" "}
              <span className="text-emerald">Security built in.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              ANIMEPHILIAC is an emerging engineering collective exploring and
              building intelligent AI agents and secure autonomous systems for
              real-world industrial challenges.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/projects" className={buttonClass("primary")}>
                Explore our work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className={buttonClass("secondary")}>
                Collaborate with us
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald" aria-hidden="true" />
                Emerging collective
              </span>
              <span>Research-led</span>
              <span>Pondicherry, India</span>
            </div>
          </div>

          <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
            <div className="grid-field absolute inset-0 opacity-80" aria-hidden="true" />
            <div className="absolute inset-[10%] rounded-full border border-steel/50" aria-hidden="true" />
            <div className="absolute inset-[22%] rounded-full border border-steel/40" aria-hidden="true" />
            <div className="absolute inset-[34%] rounded-full border border-emerald/20" aria-hidden="true" />
            <span className="absolute left-1/2 top-[9%] h-2 w-2 -translate-x-1/2 rounded-full bg-emerald" aria-hidden="true" />
            <span className="absolute bottom-[16%] right-[18%] h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
            <Emblem className="relative h-40 w-40 text-platinum sm:h-48 sm:w-48" />
            <span className="absolute left-[8%] top-[8%] h-3 w-3 border-l border-t border-steel" aria-hidden="true" />
            <span className="absolute right-[8%] bottom-[8%] h-3 w-3 border-b border-r border-steel" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Proof strip */}
      <section className="border-b border-steel/50 bg-deepslate/30" aria-label="At a glance">
        <div className="container-page grid divide-y divide-steel/50 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {proof.map((item) => (
            <div key={item.label} className="flex items-baseline gap-3 px-2 py-6 sm:justify-center">
              <span className="font-heading text-2xl font-semibold text-emerald">
                {item.value}
              </span>
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured work */}
      <section className="section">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Selected work"
                title="Early work, stated honestly."
                description="Each entry shows its real maturity level, what was built and what was deliberately left out."
              />
              <Link href="/projects" className={buttonClass("secondary")}>
                All projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 80}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section border-y border-steel/50 bg-deepslate/30">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Capabilities"
              title="Build. Secure. Apply."
              description="Three connected areas of focus, each with explicit boundaries about what is explored and what is delivered."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {capabilities.map((capability, index) => {
              const Icon = pillarIcons[index] ?? Cpu;
              return (
                <Reveal key={capability.slug} delay={index * 90}>
                  <article className="flex h-full flex-col overflow-hidden rounded-card border border-steel/70 bg-ink/60 p-6">
                    <div className="relative -mx-6 -mt-6 mb-5 aspect-[16/9] overflow-hidden border-b border-steel/60 bg-ink">
                      <ResponsiveImage
                        image={capability.image}
                        sizes="(min-width: 1024px) 30vw, 100vw"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-[0.5rem] border border-emerald/30 bg-emerald/10 text-emerald">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                      {capability.kicker}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-semibold">
                      {capability.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                      {capability.summary}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {capability.items.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-muted">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/capabilities/${capability.slug}`}
                      className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-emerald transition-colors hover:text-mint"
                    >
                      Explore {capability.name}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected demonstration / architecture */}
      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div>
              <p className="eyebrow">Selected demonstration</p>
              <h2 className="mt-3 text-balance font-heading text-3xl font-semibold leading-tight sm:text-4xl">
                Permissions before autonomy.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Our current agent research starts from a simple rule: an agent
                should never inherit more access than its role needs. The
                diagram shows the illustrative flow we use to reason about
                permissions, approval and logging.
              </p>
              <ol className="mt-6 space-y-3">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-muted">
                    <span className="font-mono text-xs text-emerald">
                      0{index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <p className="mt-6 rounded-control border border-steel/60 bg-deepslate/40 p-4 font-mono text-[0.66rem] uppercase leading-relaxed tracking-[0.1em] text-muted">
                Illustrative architecture of the Agent Permission Boundary
                research. Not a live demo or a measured result.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-card border border-steel/70 bg-deepslate/50 p-4 sm:p-6">
              <ArchitectureDiagram className="h-auto w-full" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Research */}
      <section className="section border-y border-steel/50 bg-deepslate/30">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Research & insights"
                title="Notes on careful systems."
                description="Working notes and drafts. Status labels show how far each piece has actually progressed."
              />
              <Link href="/research" className={buttonClass("secondary")}>
                All research
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {allResearch.map((item, index) => (
              <Reveal key={item.slug} delay={index * 90}>
                <ResearchCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* People */}
      <section className="section">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="People"
              title="Small, credited contributions."
              description="We list contributors and their actual work. Roles and claims are confirmed before publication."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {allPeople.map((person) => (
              <TeamCard key={person.slug} person={person} />
            ))}
            <article className="flex h-full flex-col justify-between rounded-card border border-dashed border-steel/80 bg-ink/40 p-6">
              <div>
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-emerald">
                  Open
                </p>
                <h3 className="mt-2 font-heading text-lg font-semibold">
                  Join the collective
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  We are looking for careful engineers and researchers who want
                  to work on agents, security and industrial systems — and who
                  are comfortable saying what is not yet proven.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-emerald transition-colors hover:text-mint"
              >
                Start a conversation
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden border-t border-steel/50">
        <div className="absolute inset-0 grid-field opacity-40" aria-hidden="true" />
        <div className="container-page relative py-20 text-center sm:py-24">
          <p className="eyebrow">Start a conversation</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-balance font-heading text-3xl font-semibold leading-tight sm:text-5xl">
            Let us build something careful.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
            Whether you are hiring, exploring an industrial problem, or want to
            contribute, there is a clear way in.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact" className={buttonClass("primary")}>
              Contact us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/about" className={buttonClass("secondary")}>
              How we work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
