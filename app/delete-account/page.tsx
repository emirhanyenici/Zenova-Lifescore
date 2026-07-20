import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Delete Account",
  description: "How to permanently delete your Zenova LifeScore account and data.",
};

const CONTACT_EMAIL = "emirhanync@gmail.com";

export default function DeleteAccountPage() {
  return (
    <>
      <PageHero
        eyebrow="Account"
        title="Delete your account"
        description="You can permanently delete your Zenova LifeScore account and all associated data at any time."
      />
      <Container className="max-w-3xl space-y-10 py-16">
        <section className="rounded-2xl border border-border-subtle bg-bg-secondary p-8 shadow-sm">
          <h2 className="font-display mb-3 text-lg font-semibold text-text-primary">
            Option 1 — In the app (instant)
          </h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-text-secondary">
            <li>Open Zenova LifeScore and sign in.</li>
            <li>
              Go to <strong>Profile</strong>.
            </li>
            <li>
              Tap <strong>Delete Account</strong> and confirm.
            </li>
          </ol>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary">
            Your account is deleted immediately — this cannot be undone.
          </p>
        </section>

        <section className="rounded-2xl border border-border-subtle bg-bg-secondary p-8 shadow-sm">
          <h2 className="font-display mb-3 text-lg font-semibold text-text-primary">
            Option 2 — Can&apos;t access the app
          </h2>
          <p className="text-sm leading-relaxed text-text-secondary">
            If you no longer have access to the app, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}?subject=Delete%20my%20Zenova%20account`} className="text-accent-primary underline">
              {CONTACT_EMAIL}
            </a>{" "}
            from the address associated with your account and request account
            deletion. We verify the request and delete your account within 5
            business days.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-lg font-semibold text-text-primary">
            What gets deleted
          </h2>
          <p className="text-sm leading-relaxed text-text-secondary">
            Deleting your account permanently removes your profile, logged
            meals and workouts, weight and recovery history, AI coach
            conversations, and any subscription entitlement records tied to
            your account. This cannot be reversed.
          </p>
          <p className="text-sm leading-relaxed text-text-secondary">
            Note: deleting your Zenova account does not cancel an active App
            Store or Play Store subscription. Cancel it separately in your
            Apple ID or Google Play account settings to avoid future charges.
          </p>
        </section>

        <p className="text-sm text-text-secondary">
          See our{" "}
          <a href="/privacy" className="text-accent-primary underline">
            Privacy Policy
          </a>{" "}
          for more on how your data is handled.
        </p>
      </Container>
    </>
  );
}
