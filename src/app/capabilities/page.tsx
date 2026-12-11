import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Cpu, Factory, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ResponsiveImage } from "@/components/responsive-image";
import { Reveal } from "@/components/ui/reveal";
import { capabilities } from "@/content/capabilities";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "ANIMEPHILIAC works across AI agents, AI security and industrial AI. Each area states its scope and boundaries honestly.",
};

const icons = [Cpu, ShieldCheck, Factory];

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="Build. Secure. Apply."
        description="Three connected areas of focus. Each one separates what we explore from what we can reliably deliver today."
      />

      <section className="section">
        <div className="container-page grid gap-6 lg:grid-cols-3">
          {capabilities.map((capability, index) => {
            const Icon = icons[index] ?? Cpu;
            return (
              <Reveal key={capability.slug} delay={index * 90}>
                <Link
                  href={`/capabilities/${capability.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-card border border-steel/70 bg-deepslate/50 p-6 transition-colors hover:border-emerald/50"
                >
                  <div className="relative -mx-6 -mt-6 mb-5 aspect-[16/9] overflow-hidden border-b border-steel/60 bg-ink">
                    <ResponsiveImage
                      image={capability.image}
                      sizes="(min-width: 1024px) 30vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-[0.5rem] border border-emerald/30 bg-emerald/10 text-emerald">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                    {capability.kicker}
                  </p>
                  <h2 className="mt-1 font-heading text-xl font-semibold">
                    {capability.name}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {capability.summary}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {capability.items.slice(0, 4).map((item) => (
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
                  <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-emerald">
                    Explore {capability.name}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
