"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { safeAuthRedirect } from "@/lib/auth/redirect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { DisplayHeading } from "@/components/display-heading";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const DEFAULT_NEXT = "/dashboard";

type Role = "owner" | "buyer";

export function RegisterForm({
  next,
  initialRole,
}: {
  next?: string | null;
  initialRole: Role;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [role, setRole] = useState<Role>(initialRole);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const supabase = createClient();
  const target = safeAuthRedirect(next, DEFAULT_NEXT);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 6) {
      toast.error("Passwort mindestens 6 Zeichen.");
      return;
    }
    setBusy(true);
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          display_name: displayName.trim() || null,
          role,
        },
      },
    });
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    if (data.session) {
      router.refresh();
      router.push(target);
      return;
    }
    toast.message(
      "Bitte bestätigen Sie Ihre E-Mail, falls in Ihrem Konto vorgesehen. Danach können Sie sich anmelden.",
    );
  }

  return (
    <Container className="section-y max-w-md">
      <Eyebrow>Konto</Eyebrow>
      <DisplayHeading as="h1" level="h1" italic className="mt-2">
        Registrieren
      </DisplayHeading>
      <p className="type-body mt-4 text-[var(--color-text-secondary)]">
        Wählen Sie, ob Sie ein Lebenswerk anbieten oder eines suchen. Sie können
        Ihr Profil später jederzeit ergänzen.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <div>
          <p className="type-eyebrow mb-2">Ich bin</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setRole("owner")}
              className={cn(
                "type-button border px-3 py-3 text-left transition-colors",
                role === "owner"
                  ? "border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-text-inverse)]"
                  : "border-[var(--color-border)] bg-transparent",
              )}
            >
              Inhaberin / Inhaber
            </button>
            <button
              type="button"
              onClick={() => setRole("buyer")}
              className={cn(
                "type-button border px-3 py-3 text-left transition-colors",
                role === "buyer"
                  ? "border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-text-inverse)]"
                  : "border-[var(--color-border)] bg-transparent",
              )}
            >
              Interessent / -in
            </button>
          </div>
        </div>
        <div>
          <Label htmlFor="name">Name (optional)</Label>
          <Input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            className="mt-2 rounded-sm"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Wie dürfen wir Sie nennen"
          />
        </div>
        <div>
          <Label htmlFor="email">E-Mail</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className="mt-2 rounded-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="password">Passwort</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            className="mt-2 rounded-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Wird angelegt …" : "Konto erstellen"}
        </Button>
      </form>
      <p className="type-small-meta mt-6 text-center text-[var(--color-text-secondary)]">
        Schon dabei?{" "}
        <Link
          href={`/anmelden?next=${encodeURIComponent(target)}`}
          className="text-[var(--color-text)] underline underline-offset-4"
        >
          Anmelden
        </Link>
      </p>
    </Container>
  );
}
