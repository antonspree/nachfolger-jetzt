import { Container } from "@/components/container";

const marks = [
  "Handelsblatt",
  "Süddeutsche Zeitung",
  "Manager Magazin",
  "brand eins",
  "Monopol",
] as const;

export function TrustSection() {
  return (
    <section className="section-y border-b border-[var(--color-border)]">
      <Container>
        <p className="type-eyebrow-muted text-center text-sm font-semibold">
          Wird wahrgenommen in
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {marks.map((m) => (
            <span
              key={m}
              className="type-button inline-flex h-9 items-center rounded-full border border-[var(--color-border)] bg-white px-4 text-xs text-[var(--color-text-secondary)] shadow-sm"
            >
              {m}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
