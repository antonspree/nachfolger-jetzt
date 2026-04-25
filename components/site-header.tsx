import Link from "next/link";
import { Container } from "@/components/container";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/unternehmen", label: "Unternehmen" },
  { href: "/inserieren", label: "Inserieren" },
  { href: "/so-funktionierts", label: "So funktioniert’s" },
  { href: "/ueber", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
];

export function SiteHeader({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-[var(--color-border)] bg-white/80 backdrop-blur-md",
        className,
      )}
    >
      <Container className="flex h-14 items-center justify-between gap-4 md:h-16">
        <Link
          href="/"
          className="text-base font-bold tracking-[-0.02em] text-[var(--color-text)]"
        >
          nachfolger.jetzt
        </Link>
        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Hauptnavigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/anmelden"
            className="hidden text-sm font-semibold text-zinc-600 transition hover:text-zinc-900 sm:inline"
          >
            Anmelden
          </Link>
          <Link
            href="/registrieren"
            className="inline-flex h-9 items-center justify-center rounded-full bg-[var(--color-accent)] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--color-accent-hover)] sm:h-10 sm:px-5"
          >
            Registrieren
          </Link>
        </div>
      </Container>
    </header>
  );
}
