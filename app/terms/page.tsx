import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms of Use (EULA)",
  description: "The Terms of Use / End User License Agreement that govern your use of Zenova LifeScore, including auto-renewable subscription terms.",
};

const LAST_UPDATED = "September 21, 2026";
const CONTACT_EMAIL = "emirhanync@gmail.com";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl font-semibold text-text-primary">
        {title}
      </h2>
      <div className="space-y-3 text-sm leading-relaxed text-text-secondary">
        {children}
      </div>
    </section>
  );
}

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use (EULA)" description={`End User License Agreement · Last updated ${LAST_UPDATED}`} />
      <Container className="max-w-3xl space-y-10 py-16">
        <Section title="Agreement">
          <p>
            These Terms of Use form the End User License Agreement (EULA)
            between you and Zenova LifeScore. By creating an account or using
            the app, you agree to them. If you don&apos;t agree, please
            don&apos;t use Zenova.
          </p>
        </Section>

        <Section title="Your account">
          <p>
            You need an account to use Zenova. You&apos;re responsible for the
            accuracy of the information you provide and for keeping your
            login credentials secure. You must be at least 16 years old to
            use the app.
          </p>
        </Section>

        <Section title="Subscriptions & billing">
          <p>
            Zenova offers optional Pro features via auto-renewing
            subscriptions, billed through the Apple App Store or Google Play.
            Currently available plans are <strong>Zenova Pro — Yearly</strong>{" "}
            (1-year subscription, $49.99 / year) and{" "}
            <strong>Zenova Pro — Monthly</strong> (1-month subscription,
            $7.99 / month). Prices may vary by region and are shown in your
            local currency on the subscription screen before purchase.
            Payment is charged to your Apple ID or Google account at
            confirmation of purchase.
          </p>
          <p>
            Subscriptions renew automatically unless canceled at least 24
            hours before the end of the current period. Your account will be
            charged for renewal within 24 hours prior to the end of the
            current period. You can manage or cancel your subscription at any
            time in your Apple ID or Google Play account settings — Zenova
            cannot process cancellations directly. No refunds are provided
            for partial subscription periods, except where required by law or
            store policy.
          </p>
        </Section>

        <Section title="Health disclaimer">
          <p>
            Zenova LifeScore provides general wellness and fitness guidance
            for informational purposes only. It is not medical advice,
            diagnosis, or treatment, and is not a substitute for consulting a
            qualified healthcare professional. Always consult your doctor
            before changing your diet, exercise, or health routine —
            especially if you have a medical condition, are pregnant, or take
            medication.
          </p>
        </Section>

        <Section title="AI features">
          <p>
            The AI coach and food photo scanner use third-party AI models to
            generate responses and estimates. These are automated estimates —
            calorie/macro counts from photos and coaching suggestions may be
            inaccurate and should be treated as a starting point, not a
            precise or professional measurement.
          </p>
        </Section>

        <Section title="Acceptable use">
          <p>
            Don&apos;t misuse the app: no attempting to disrupt the service,
            reverse-engineer it, scrape it, or use it for anything unlawful.
            We may suspend or terminate accounts that violate these terms.
          </p>
        </Section>

        <Section title="Your content">
          <p>
            You retain ownership of the data you enter into Zenova (logs,
            messages, photos). By submitting a photo for food analysis, you
            grant us a limited license to process it solely to generate your
            nutrition estimate, as described in our{" "}
            <a href="/privacy" className="text-accent-primary underline">
              Privacy Policy
            </a>
            .
          </p>
          <p>
            If you join the optional leaderboard, you choose a nickname that
            is shown to other users. Nicknames must not be offensive,
            impersonate others, or contain personal information; we may
            remove entries that violate this.
          </p>
        </Section>

        <Section title="Account deletion">
          <p>
            You may delete your account at any time from Profile → Delete
            Account in the app, or via our{" "}
            <a href="/delete-account" className="text-accent-primary underline">
              Delete Account
            </a>{" "}
            page. This permanently removes your data and cannot be undone.
            Deleting your account does not automatically cancel an active
            subscription — cancel it separately through Apple ID or Google
            Play settings to avoid future charges.
          </p>
        </Section>

        <Section title="Disclaimer of warranties">
          <p>
            Zenova is provided &quot;as is&quot;, without warranties of any kind. We
            don&apos;t guarantee the app will be uninterrupted, error-free, or
            that AI-generated estimates will be accurate.
          </p>
        </Section>

        <Section title="Limitation of liability">
          <p>
            To the maximum extent permitted by law, Zenova and its team are
            not liable for indirect, incidental, or consequential damages
            arising from your use of the app.
          </p>
        </Section>

        <Section title="Changes to these terms">
          <p>
            We may update these terms from time to time. If we make material
            changes, we&apos;ll update the date above and, where appropriate,
            notify you in the app.
          </p>
        </Section>

        <Section title="Contact us">
          <p>
            Questions about these terms? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent-primary underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </Section>
      </Container>
    </>
  );
}
