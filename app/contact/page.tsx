import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Zenova LifeScore team.",
};

const CONTACT_EMAIL = "emirhanync@gmail.com";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Support"
        title="Get in touch"
        description="Questions, bug reports, feature requests, or beta access — we read every email."
      />
      <Container className="max-w-3xl py-16">
        <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-8 shadow-sm">
          <h2 className="font-display mb-2 text-lg font-semibold text-text-primary">
            Email us
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-text-secondary">
            The fastest way to reach us. We typically respond within a couple
            of business days.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-block rounded-full bg-accent-primary px-6 py-3 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-primary/90"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="mt-8 space-y-2 text-sm text-text-secondary">
          <p>
            Looking to delete your account instead? Visit the{" "}
            <a href="/delete-account" className="text-accent-primary underline">
              Delete Account
            </a>{" "}
            page.
          </p>
          <p>
            Have a question about your data? See our{" "}
            <a href="/privacy" className="text-accent-primary underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </Container>
    </>
  );
}
