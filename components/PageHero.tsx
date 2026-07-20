import Container from "./Container";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-border-subtle bg-bg-secondary">
      <Container className="py-16">
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent-primary">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
            {description}
          </p>
        )}
      </Container>
    </div>
  );
}
