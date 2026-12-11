import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How ANIMEPHILIAC handles the limited personal data submitted through the contact form.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Privacy notice."
        description="This is a simple site with a simple data policy. Here is what we collect, why, and how to ask us to remove it."
      />

      <section className="section">
        <div className="container-page max-w-3xl space-y-10 text-sm leading-relaxed text-muted sm:text-base">
          <div>
            <h2 className="font-heading text-xl font-semibold text-platinum">
              What we collect
            </h2>
            <p className="mt-3">
              When you use the contact form we receive the name, email address,
              optional organization, enquiry type and message you choose to
              send. We do not require an account and we do not sell this
              information.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-platinum">
              Why we use it
            </h2>
            <p className="mt-3">
              We use contact details only to read and respond to your enquiry,
              and to keep a record of correspondence where that is useful for
              both parties. We do not use the form to build marketing lists.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-platinum">
              How it is stored
            </h2>
            <p className="mt-3">
              Messages are delivered by email through a transactional email
              provider. Access is limited to the people who need to respond.
              Secrets and provider keys are kept in server-side environment
              variables and are never exposed to the browser.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-platinum">
              Analytics and cookies
            </h2>
            <p className="mt-3">
              The site is designed to work without tracking cookies. If
              privacy-conscious analytics are added later, this notice will say
              so before they are enabled.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-platinum">
              Your choices
            </h2>
            <p className="mt-3">
              You can ask us to access, correct or delete the information you
              sent through the contact form. Write to{" "}
              <a
                href="mailto:hello@animephiliac.com"
                className="text-emerald underline underline-offset-4"
              >
                hello@animephiliac.com
              </a>{" "}
              and we will respond within a reasonable time.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-semibold text-platinum">
              Changes
            </h2>
            <p className="mt-3">
              This notice may be updated as the site changes. The current
              version is the one published on this page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
