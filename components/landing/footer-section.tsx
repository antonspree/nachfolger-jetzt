import Link from "next/link";
import { Container } from "@/components/container";
import { NewsletterForm } from "@/components/newsletter-form";

const cols = {
  plattform: {
    title: "Plattform",
    links: [
      { href: "/ueber", label: "Über uns" },
      { href: "/so-funktionierts", label: "So funktioniert’s" },
      { href: "/kontakt", label: "Kontakt" },
    ],
  },
  inhaber: {
    title: "Inhaber",
    links: [
      { href: "/inserieren", label: "Inserieren" },
      { href: "/dashboard", label: "Dashboard" },
    ],
  },
  nachfolger: {
    title: "Nachfolger",
    links: [
      { href: "/unternehmen", label: "Unternehmen" },
      { href: "/registrieren", label: "Registrieren" },
    ],
  },
  recht: {
    title: "Rechtliches",
    links: [
      { href: "/impressum", label: "Impressum" },
      { href: "/datenschutz", label: "Datenschutz" },
    ],
  },
} as const;

export function FooterSection() {
  return (
    <footer className="bg-[var(--color-surface-dark)] text-zinc-300">
      <Container className="section-y !pb-16 !pt-20">
        <div className="grid gap-12 border-b border-zinc-800 md:grid-cols-2 lg:grid-cols-4">
          {(
            [cols.plattform, cols.inhaber, cols.nachfolger, cols.recht] as const
          ).map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-white">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-zinc-400 transition hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 border-b border-zinc-800 pb-12">
          <p className="text-sm font-semibold text-white">Newsletter</p>
          <p className="type-small-meta mt-2 max-w-md text-zinc-400">
            Ehrliche Updates, keine lauten Versprechen. Tragen Sie sich ein, wenn
            Sie mitlesen wollen, wie Plattformen wachsen, die ernst bleiben.
          </p>
          <NewsletterForm variant="dark" className="max-w-lg" />
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} nachfolger.jetzt. Alle Rechte
            vorbehalten.
          </p>
          <p className="text-lg font-bold tracking-tight text-white">
            nachfolger.jetzt
          </p>
        </div>
      </Container>
    </footer>
  );
}
