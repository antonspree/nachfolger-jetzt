import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { DisplayHeading } from "@/components/display-heading";
import { ArrowUpRight } from "lucide-react";

const EDITORIAL_IMG =
  "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80";

export function EditorialSection() {
  return (
    <section className="section-y border-b border-[var(--color-border)]">
      <Container>
        <div className="reveal grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="relative min-h-[18rem] overflow-hidden rounded-3xl shadow-market-lg ring-1 ring-zinc-900/5 lg:min-h-[24rem]">
              <Image
                src={EDITORIAL_IMG}
                alt="Innenansicht einer Schreinerei"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          <div className="order-1 space-y-5 lg:order-2">
            <Eyebrow tone="muted">Story aus der Werkstatt</Eyebrow>
            <DisplayHeading as="h2" level="h2" className="text-balance">
              Drei Generationen. Ein freier Tisch. Jetzt sehen wir, wer das
              vierte Kapitel schreibt.
            </DisplayHeading>
            <p className="type-body text-[15px] text-[var(--color-text-secondary)]">
              In Sonthofen führt Holz schneller als Möbel-Trends, aber länger in
              die Räume, die wirklich zählen. Die Hartmanns erzählen, wie
              Tischlerhandwerk eine Antwort ist, die sich jede Generation neu
              stellt.
            </p>
            <p className="type-body text-[15px] text-[var(--color-text-secondary)]">
              Was bleibt, ist nicht nur Säge: es ist Achtung vorm Material, vor
              den Menschen, die mitarbeiten, und vor dem, was ein Betrieb
              wirklich heißt. Dieser Blick wächst, wenn der Nachfolger
              ernsthaft mitliest — nicht schnell kauft.
            </p>
            <Link
              href="/unternehmen/schreinerei-am-bach-sonthofen"
              className="type-button mt-2 inline-flex items-center gap-1.5 text-[var(--color-accent)] hover:opacity-80"
            >
              Geschichte lesen
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
