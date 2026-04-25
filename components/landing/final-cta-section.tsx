import Link from "next/link";
import { Container } from "@/components/container";
import { DisplayHeading } from "@/components/display-heading";

export function FinalCtaSection() {
  return (
    <section className="section-y border-b border-[var(--color-border)] bg-gradient-to-br from-[var(--color-accent-subtle)]/40 via-[var(--color-bg)] to-[var(--color-bg-elevated)]">
      <Container className="reveal text-center">
        <DisplayHeading
          as="h2"
          level="h2"
          className="mx-auto max-w-3xl text-balance"
        >
          Ihre Idee. Unser schnellster, klarer Weg zum Gespräch.
        </DisplayHeading>
        <p className="type-lead mx-auto mt-4 max-w-2xl">
          Ein Inserat anlegen, Profile vergleichen, ernsthafte Anfrage senden
          — alles, ohne Ihre Zeit mit unnötigem Prozess zu füllen.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/dashboard/neu"
            className="type-button inline-flex h-12 items-center justify-center rounded-full bg-[var(--color-accent)] px-8 text-white shadow-sm transition hover:bg-[var(--color-accent-hover)]"
          >
            Inserat starten
          </Link>
          <Link
            href="/unternehmen"
            className="type-button inline-flex h-12 items-center justify-center rounded-full border border-[var(--color-border)] bg-white px-8 text-[var(--color-text)] shadow-sm transition hover:bg-[var(--color-bg-elevated)]"
          >
            Unternehmen stöbern
          </Link>
        </div>
      </Container>
    </section>
  );
}
