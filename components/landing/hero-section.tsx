import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { DisplayHeading } from "@/components/display-heading";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?auto=format&fit=crop&w=1200&q=80";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-gradient-to-b from-[var(--color-bg-elevated)] to-[var(--color-bg)]">
      <Container className="grid min-h-[min(100svh,56rem)] items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="reveal max-w-2xl">
          <Eyebrow className="reveal-stagger-1" tone="accent">
            Die Plattform für Unternehmensnachfolge
          </Eyebrow>
          <DisplayHeading
            as="h1"
            level="h1"
            className="reveal-stagger-2 mt-4 text-balance"
          >
            Schnell klar, wer weiterführt. Überall, wo deutsche Betriebe
            wirklich ankommen.
          </DisplayHeading>
          <p className="type-lead reveal-stagger-3 mt-6 max-w-xl text-balance">
            Eine ruhige, klare Plattform für Übergabe: ehrliche Geschichten, ein
            durchdachter Ablauf und der Weg von der Suche bis zum ernsthaften
            Gespräch — ohne laute Auktion, ohne sinnlose Hürden.
          </p>
          <div className="reveal-stagger-3 mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/unternehmen"
              className="type-button inline-flex h-12 items-center justify-center rounded-full bg-[var(--color-accent)] px-7 text-white shadow-sm transition hover:bg-[var(--color-accent-hover)]"
            >
              Unternehmen entdecken
            </Link>
            <Link
              href="/registrieren?role=owner"
              className="type-button inline-flex h-12 items-center justify-center rounded-full border border-[var(--color-border)] bg-white px-7 text-[var(--color-text)] shadow-sm transition hover:bg-[var(--color-bg-elevated)]"
            >
              Lebenswerk inserieren
            </Link>
          </div>
        </div>
        <div className="reveal relative aspect-[4/5] w-full min-h-[20rem] lg:min-h-[28rem]">
          <div className="absolute inset-0 overflow-hidden rounded-3xl shadow-market-lg ring-1 ring-zinc-900/5">
            <Image
              src={HERO_IMAGE}
              alt="Erfahrene Handwerksmeisterin in ihrer Werkstatt"
              fill
              className="object-cover object-top"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
