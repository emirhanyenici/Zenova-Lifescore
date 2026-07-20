import Container from "@/components/Container";
import {
  ScoreIcon,
  CoachIcon,
  CameraIcon,
  SyncIcon,
  ReportIcon,
  HeartIcon,
} from "@/components/icons";

const FEATURES = [
  {
    icon: ScoreIcon,
    title: "One daily LifeScore",
    body: "Sleep, nutrition, workouts, and recovery roll up into a single score every day, so you always know where you stand at a glance.",
  },
  {
    icon: CoachIcon,
    title: "AI coach",
    body: "Ask questions, get a plan adjusted to your progress, and receive a weekly report that explains what actually moved your score.",
  },
  {
    icon: CameraIcon,
    title: "Snap a meal, done",
    body: "Take a photo of your food and the AI estimates calories and macros per item — no manual search, no guessing portions.",
  },
  {
    icon: SyncIcon,
    title: "Apple Health & Health Connect",
    body: "Connect once and your steps, sleep, weight, and workouts sync in automatically. Read-only — Zenova never writes back to your health data.",
  },
  {
    icon: ReportIcon,
    title: "Weekly reports",
    body: "A clear breakdown of the week — trends, wins, and where to focus next — exportable as a PDF.",
  },
  {
    icon: HeartIcon,
    title: "Built for consistency",
    body: "Streaks, plateau detection, and fatigue tracking that adapt your plan instead of just logging numbers.",
  },
];

export default function Home() {
  return (
    <>
      <section className="border-b border-border-subtle bg-bg-secondary">
        <Container className="flex flex-col items-center gap-6 py-24 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-primary">
            Your health, in one score
          </p>
          <h1 className="font-display max-w-3xl text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
            Zenova LifeScore
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-text-secondary">
            One number that reflects how your sleep, nutrition, workouts, and
            recovery actually add up — with an AI coach to help you improve it.
          </p>
          {/* Zenova is currently in private beta — swap this section for real
              App Store / Play Store badges once the app is publicly listed. */}
          <div id="download" className="flex flex-col items-center gap-3 pt-4">
            <span className="rounded-full bg-accent-dim px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent-primary">
              Currently in beta
            </span>
            <a
              href="/contact"
              className="rounded-full bg-accent-primary px-6 py-3 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-primary/90"
            >
              Get early access
            </a>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-20">
          <div className="mb-12 text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
              Everything your health data needs to actually mean something
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-dim text-accent-primary">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display mb-2 text-base font-semibold text-text-primary">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {feature.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border-subtle bg-bg-secondary">
        <Container className="flex flex-col items-center gap-4 py-16 text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight text-text-primary">
            Ready to see your LifeScore?
          </h2>
          <p className="max-w-md text-sm text-text-secondary">
            Zenova is currently in beta on iOS, with Android on the way.
          </p>
          <a
            href="/contact"
            className="mt-2 rounded-full bg-accent-primary px-6 py-3 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-primary/90"
          >
            Get early access
          </a>
        </Container>
      </section>
    </>
  );
}
