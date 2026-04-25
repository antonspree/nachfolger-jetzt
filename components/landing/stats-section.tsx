import { Container } from "@/components/container";

const stats = [
  { value: "190.000", label: "Unternehmen suchen bis 2027 einen klaren Weg" },
  { value: "125.000", label: "Suchende, die ernsthaft in Betriebe investieren" },
  { value: "38 %", label: "der Inhaber in relevanten Alterskohorten" },
  { value: "DE", label: "Wir fokussieren uns auf echte deutsche Lebenswerke" },
] as const;

export function StatsSection() {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
      <Container className="section-y">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.value + s.label} className="reveal text-left">
              <p className="text-3xl font-bold tabular-nums tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl">
                {s.value}
              </p>
              <p className="type-small-meta mt-3 max-w-xs text-zinc-600">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
