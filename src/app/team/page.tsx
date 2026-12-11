import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { TeamCard } from "@/components/team-card";
import { allPeople } from "@/lib/content";
import { buttonClass } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Team",
  description:
    "The people behind ANIMEPHILIAC, their roles and their actual contributions. Only contributors who agreed to a public profile are listed.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Team"
        title="Small team. Credited work."
        description="We list people, their roles and what they actually contributed. Profiles are published only with consent."
      />
      <section className="section">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2">
            {allPeople.map((person) => (
              <TeamCard key={person.slug} person={person} />
            ))}
          </div>

          <div className="mt-12 rounded-card border border-dashed border-steel/80 bg-deepslate/30 p-8 text-center">
            <p className="eyebrow">Open roles</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold">
              Join the collective
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">
              We are looking for careful engineers and researchers interested in
              AI agents, applied security and industrial systems. Tell us what
              you have built and how you like to collaborate.
            </p>
            <div className="mt-6 flex justify-center">
              <Link href="/contact" className={buttonClass("primary")}>
                Start a conversation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
