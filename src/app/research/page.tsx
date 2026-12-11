import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ResearchCard } from "@/components/research-card";
import { allResearch } from "@/lib/content";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Working notes and drafts from ANIMEPHILIAC on AI security, agent systems and human oversight. Publication status is stated on every entry.",
};

export default function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Research & insights"
        title="Notes that make assumptions visible."
        description="Working notes, drafts and experiments. Every entry states its publication status so nothing is mistaken for a finished result."
      />
      <section className="section">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2">
            {allResearch.map((item) => (
              <ResearchCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
