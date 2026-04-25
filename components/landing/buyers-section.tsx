import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { DisplayHeading } from "@/components/display-heading";
import { ArrowUpRight } from "lucide-react";

const B_IMG =
  "https://images.unsplash.com/photo-1581092160562-40aa08e6e0c4?auto=format&fit=crop&w=1000&q=80";

export function BuyersSection() {
  return (
    <section className="section-y border-b border-[var(--color-border)] section-muted">
      <Container>
        <div className="reveal grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow tone="muted" className="reveal-stagger-1">
              Für Menschen, die etwas wirklich weiterführen
            </Eyebrow>
            <DisplayHeading
              as="h2"
              level="h2"
              className="reveal-stagger-2 mt-2 text-balance"
            >
              Suchen Sie die Geschichte, nicht nur die Branchen-Checkbox.
            </DisplayHeading>
            <p className="type-body mt-4 text-[15px] text-[var(--color-text-secondary)]">
              Manche wollen schnell starten, andere die Stühle, die trotz
              Tausend Füßen still halten. Lesen Sie, bevor Geld im Raum
              steht, das keiner meint. Ernst beginnt früh, und genau dafür ist
              diese Plattform gebaut.
            </p>
            <p className="type-body mt-3 text-[15px] text-[var(--color-text-secondary)]">
              Filtern, vergleichen, Nähe wählen — alles, was Sie brauchen, damit
              der nächste Schritt wirklich ein Gespräch wird.
            </p>
            <Link
              href="/unternehmen"
              className="type-button mt-4 inline-flex items-center gap-1.5 text-[var(--color-accent)] hover:opacity-80"
            >
              Unternehmen ansehen
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative min-h-[18rem] overflow-hidden rounded-3xl shadow-market-lg ring-1 ring-zinc-900/5 lg:min-h-[22rem]">
            <Image
              src={B_IMG}
              alt="Konzentrierte Arbeitsstunde in einer Werkstatt"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
