import { Building2, HeartHandshake, LineChart } from "lucide-react";
import { Container } from "@/components/container";
import { DisplayHeading } from "@/components/display-heading";
import { Eyebrow } from "@/components/eyebrow";

const values = [
  {
    title: "Weniger Bruch, mehr Übergang",
    text: "Jeder Monat ohne Fortschritt in der Suche kostet Markt, Team und Nerven. Wir reduzieren Reibung zwischen Inhaber und Nachfolger — damit Ihre Energie beim Wesentlichen bleibt.",
    icon: LineChart,
  },
  {
    title: "Vertrauen statt Titelzeile",
    text: "Keine anonyme Liste: Geschichten, Wünsche, Rhythmus des Betriebs. So finden Sie nicht nur Kandidaten, sondern Menschen, die Ihr Lebenswerk ernst meinen.",
    icon: HeartHandshake,
  },
  {
    title: "Sicher, klar, mit Ihnen wachsend",
    text: "Eine Lernkurve, die wächst, wenn Ihr Unternehmen wächst: klare Sicherheits- und Datenschutzwerte, verständliche Schritte, Zugang von überall — ohne wachsweiche Versprechen.",
    icon: Building2,
  },
] as const;

export function ManifestSection() {
  return (
    <section className="section-y border-b border-[var(--color-border)] bg-[var(--color-bg)]">
      <Container>
        <div className="reveal max-w-3xl">
          <Eyebrow tone="muted" className="reveal-stagger-1">
            Warum Inhaber uns vertrauen
          </Eyebrow>
          <DisplayHeading
            as="h2"
            level="h2"
            className="reveal-stagger-2 mt-3 text-balance"
          >
            Jeder Tag ohne Nachfolge ist ein Tag, der nicht fürs Wachstum
            arbeitet.
          </DisplayHeading>
          <p className="type-lead mt-4 max-w-2xl">
            Statt bürokratischer Abläufe liefern wir den Kontext, den Übergabe
            braucht: transparente Profile, sinnvolle Fragen, und ein klares
            Nächstes, wenn es ernst wird.
          </p>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div key={v.title} className="market-card group">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent-subtle)] text-[var(--color-accent)] transition group-hover:scale-105">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-text)]">
                  {v.title}
                </h3>
                <p className="type-small-meta mt-3 text-[15px] leading-relaxed">
                  {v.text}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
