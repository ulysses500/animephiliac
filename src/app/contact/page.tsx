import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact ANIMEPHILIAC about recruitment, industrial projects, research collaboration or joining the collective.",
};

const routes = [
  {
    tag: "Recruitment",
    body: "For employers and recruiters who want to understand individual contributions and evidence.",
  },
  {
    tag: "Industrial",
    body: "Describe the problem, the constraints and what a careful first step could look like.",
  },
  {
    tag: "Research",
    body: "Share the question, the method and what reproducibility would require.",
  },
  {
    tag: "Collaboration",
    body: "Tell us what you work on and how you like to collaborate.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a conversation."
        description="One form, one clear invitation. Tell us who you are, what you need and which route fits best."
      />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div className="rounded-card border border-steel/70 bg-deepslate/40 p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-semibold">
              Send a message
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Fields marked with a label are required except where marked
              optional. We use your details only to respond to this enquiry.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-card border border-steel/70 bg-deepslate/50 p-6">
              <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-emerald">
                Choose a route
              </h2>
              <ul className="mt-4 space-y-4">
                {routes.map((route) => (
                  <li key={route.tag}>
                    <p className="font-heading text-sm font-semibold text-platinum">
                      {route.tag}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {route.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card border border-steel/70 bg-deepslate/50 p-6">
              <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-emerald">
                Direct
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Prefer email? Write to{" "}
                <a
                  href="mailto:hello@animephiliac.com"
                  className="text-emerald underline underline-offset-4"
                >
                  hello@animephiliac.com
                </a>
                .
              </p>
              <p className="mt-3 font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.1em] text-muted">
                Based in Pondicherry, India
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
