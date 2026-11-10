import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Zenova LifeScore collects, uses, and protects your data.",
};

const LAST_UPDATED = "November 10, 2026";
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

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" description={`Last updated ${LAST_UPDATED}`} />
      <Container className="max-w-3xl space-y-10 py-16">
        <Section title="Overview">
          <p>
            This policy explains what data Zenova LifeScore (&quot;Zenova&quot;, &quot;we&quot;,
            &quot;us&quot;) collects when you use the app, why we collect it, and who
            it&apos;s shared with. Zenova is a health and fitness tracking app —
            we collect the data needed to calculate your LifeScore and power
            the app&apos;s features, and nothing beyond that.
          </p>
        </Section>

        <Section title="Information you provide directly">
          <p>
            When you create an account and use the app, you provide: your
            email address (or Apple ID, if you sign in with Apple), profile
            details you enter during onboarding (age, height, weight, gender,
            activity level, goals), and the data you log — meals, workouts,
            weight entries, mood/energy/stress check-ins, and messages you
            send to the AI coach.
          </p>
        </Section>

        <Section title="Health data (Apple Health & Health Connect)">
          <p>
            If you choose to connect Apple Health (iOS) or Health Connect
            (Android), Zenova reads your steps, sleep, weight, and workout
            data to fill in your LifeScore automatically. This connection is
            <strong> read-only</strong> — Zenova never writes data back to
            Apple Health or Health Connect. You can disconnect at any time
            from Profile settings, which stops future syncing; previously
            imported entries remain in your Zenova account unless you delete
            them.
          </p>
        </Section>

        <Section title="AI features and your consent">
          <p>
            Zenova&apos;s AI features (AI Coach, Weekly Report and food photo
            scanning) send the data described below to third-party AI
            providers. Before your first AI request the app asks you to
            tap <strong>Accept &amp; Enable AI Features</strong>; nothing is
            sent to these providers unless you accept, and the rest of Zenova
            keeps working if you decline.
          </p>
        </Section>

        <Section title="Photos you submit for food scanning">
          <p>
            When you use the food photo scanner, the image is sent to our
            server to be analyzed and is not stored after analysis completes.
            The nutrition estimate returned (name, calories, macros) is saved
            to your food log; the original photo is not retained by Zenova.
          </p>
        </Section>

        <Section title="How your data is processed">
          <p>Zenova relies on a small number of service providers to operate:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Supabase</strong> — hosts our database and handles
              account authentication. Your profile, logs, and account
              credentials are stored here, protected by row-level access
              policies so only you can read your own data.
            </li>
            <li>
              <strong>xAI (Grok)</strong> — powers the AI coach, the weekly
              report and food photo analysis. Messages you send to the coach,
              photos you submit for scanning, a few non-identifying profile
              preferences (goal, diet type, fitness and activity level,
              gender, workout frequency and environment) and aggregated
              weekly stats or recent sleep, mood and energy values are sent to
              xAI&apos;s API to generate a response; xAI processes this data to
              return the result and does not receive your name, email or
              account identity.
            </li>
            <li>
              <strong>TypeSafe (Jev)</strong> — runs a safety check on AI
              features. The text of your coach messages, the coach&apos;s replies
              and the item names and calorie figures from a food scan are sent
              to TypeSafe&apos;s API so we can detect requests or replies about
              medical advice or dangerous dieting and respond safely.
              TypeSafe does not receive your name, email, account identity or
              photos.
            </li>
            <li>
              <strong>RevenueCat</strong> — manages subscription purchases and
              entitlements. Purchase events (not payment details, which are
              handled by Apple/Google) are shared with RevenueCat to activate
              Pro features.
            </li>
            <li>
              <strong>PostHog</strong> — collects anonymized product analytics
              (e.g. which screens are used) to help us improve the app. This
              does not include your health data or AI conversations.
            </li>
            <li>
              <strong>USDA FoodData Central, Open Food Facts, ExerciseDB
              &amp; wger</strong> — public nutrition and exercise reference
              databases we query to power food search and workout demos. No
              personal data is sent to these services beyond the search term
              you enter.
            </li>
          </ul>
        </Section>

        <Section title="Leaderboard (optional)">
          <p>
            Zenova has an opt-in global leaderboard. If you choose to join,
            the nickname you pick, your current streak, your 7-day average
            LifeScore and an effort score are visible to other Zenova users.
            Nothing else — no email, profile details, health data or logs —
            is shared. You can leave the leaderboard at any time from the
            app, which removes your entry immediately; deleting your account
            removes it as well.
          </p>
        </Section>

        <Section title="What we don't do">
          <p>
            We don&apos;t sell your personal data. We don&apos;t share your health
            data with advertisers. We don&apos;t write anything back to Apple
            Health or Health Connect.
          </p>
        </Section>

        <Section title="Data retention & deletion">
          <p>
            Your data is retained for as long as your account is active. You
            can permanently delete your account and all associated data at
            any time from Profile → Delete Account, or via the web form on
            our{" "}
            <a href="/delete-account" className="text-accent-primary underline">
              Delete Account
            </a>{" "}
            page. Deletion is immediate and cannot be undone.
          </p>
        </Section>

        <Section title="Children's privacy">
          <p>
            Zenova is not directed at children under 16, and we do not
            knowingly collect data from them.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            If we make material changes to this policy, we&apos;ll update the
            date above and, where appropriate, notify you in the app.
          </p>
        </Section>

        <Section title="Contact us">
          <p>
            Questions about this policy or your data? Email{" "}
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
