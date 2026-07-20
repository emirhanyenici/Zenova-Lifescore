import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About Us",
  description: "Why we built Zenova LifeScore.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Health data that tells you something"
        description="Zenova LifeScore exists because most health apps hand you a wall of numbers and leave you to figure out what they mean."
      />
      <Container className="max-w-3xl space-y-6 py-16 text-base leading-relaxed text-text-secondary">
        <p>
          Step counts, sleep hours, macros, workout logs — most of us already
          have this data scattered across two or three different apps. What&apos;s
          missing isn&apos;t more tracking. It&apos;s a straight answer to &quot;how am I
          actually doing?&quot;
        </p>
        <p>
          That&apos;s what LifeScore is: sleep, nutrition, training, and recovery
          combined into a single daily number, calculated the same transparent
          way every time. No mystery algorithm — just your pillars, weighted
          and rolled up so you can see the trend, not just today&apos;s snapshot.
        </p>
        <p>
          Around that score, we built the parts that actually save you time:
          an AI coach that already knows your history and adjusts your plan
          instead of giving generic advice, a food scanner that reads a photo
          of your plate so you don&apos;t have to search a database, and
          automatic sync from Apple Health and Health Connect so you&apos;re not
          re-entering data you already tracked elsewhere.
        </p>
        <p>
          Zenova is built by a small, independent team. We use the app
          ourselves, which is usually the fastest way to find out what&apos;s
          actually useful and what&apos;s just noise.
        </p>
      </Container>
    </>
  );
}
