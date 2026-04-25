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

const DEFAULT_NEXT = "/dashboard";

export function LoginForm({ next }: { next?: string | null }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const supabase = createClient();
  const target = safeAuthRedirect(next, DEFAULT_NEXT);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    router.refresh();
    router.push(target);
  }

  return (
    <Container className="section-y max-w-md">
      <Eyebrow>Konto</Eyebrow>
      <DisplayHeading as="h1" level="h1" italic className="mt-2">
        Anmelden
      </DisplayHeading>
      <p className="type-body mt-4 text-[var(--color-text-secondary)]">
        Mit E-Mail und Passwort — gleiche Ruhe, gleiche Seite, nur in einem
        anderen Modus.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4">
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
            autoComplete="current-password"
            className="mt-2 rounded-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Wird geprüft …" : "Anmelden"}
        </Button>
      </form>
      <p className="type-small-meta mt-6 text-center text-[var(--color-text-secondary)]">
        Noch kein Konto?{" "}
        <Link
          href={`/registrieren?next=${encodeURIComponent(target)}`}
          className="text-[var(--color-text)] underline underline-offset-4"
        >
          Registrieren
        </Link>
      </p>
    </Container>
  );
}
