import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { DisplayHeading } from "@/components/display-heading";
import { FileText, MessageCircle, Search } from "lucide-react";

const steps = [
  {
    n: "1",
    title: "Inserat mit Geschichte",
    text: "Strukturierter Ablauf, kein leeres Formular. Sie entscheiden, was sichtbar ist — Name, Ort, Tiefe des Textes.",
    icon: FileText,
  },
  {
    n: "2",
    title: "Passende Suchende",
    text: "Profile mit Absicht, nicht mit Buzzwords. Lesen, filtern, vergleichen, bevor jemand anklopft.",
    icon: Search,
  },
  {
    n: "3",
    title: "Erstes Gespräch",
    text: "Anfragen laufen sauber, Sie wählen, mit wem Sie sprechen. Alles in einem ruhigen Dashboard.",
    icon: MessageCircle,
  },
] as const;

export function StepsSection() {
  return (
    <section className="section-y border-b border-[var(--color-border)]">
      <Container>
        <div className="reveal max-w-2xl">
          <Eyebrow tone="muted" className="reveal-stagger-1">
            So funktioniert’s
          </Eyebrow>
          <DisplayHeading
            as="h2"
            level="h2"
            className="reveal-stagger-2 mt-2 text-balance"
          >
            Drei Schritte, ein roter Faden — so simpel, dass Sie schneller
            validieren, wer wirklich passt.
          </DisplayHeading>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.n}
                className="market-card flex h-full flex-col"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-text-muted)]">
                    Schritt {s.n}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-[var(--color-text)]">
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-text)]">
                  {s.title}
                </h3>
                <p className="type-small-meta mt-3 text-[15px] leading-relaxed">
                  {s.text}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
