"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";

export function InquiryCta({
  listingId,
  listingTitle,
}: {
  listingId: string;
  listingTitle: string;
}) {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<{ id: string } | null | undefined>(undefined);
  const [message, setMessage] = useState("");
  const [serious, setSerious] = useState(false);
  const [sending, setSending] = useState(false);
  const supabase = createClient();
  const path = usePathname();
  const next = encodeURIComponent(path);

  const checkUser = async () => {
    const {
      data: { user: u },
    } = await supabase.auth.getUser();
    setUser(u);
    setOpen(true);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 20) {
      toast.error("Bitte mindestens 20 Zeichen.");
      return;
    }
    if (message.length > 1500) {
      toast.error("Maximal 1500 Zeichen.");
      return;
    }
    if (!serious) {
      toast.error("Bitte bestätigen, dass Ihre Anfrage ernst gemeint ist.");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listingId, message }),
      });
      if (!res.ok) {
        const t = await res.text();
        toast.error(t || "Fehler");
        return;
      }
      toast.message("Ihre Anfrage wurde übermittelt.");
      setOpen(false);
      setMessage("");
      setSerious(false);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-6">
        <p className="type-eyebrow">Interesse bekunden</p>
        <p className="type-small-meta mt-2 text-[var(--color-text-secondary)]">
          Stellen Sie sich vor, warum dieses Unternehmen zu Ihnen passt. Die
          Inhaberin oder der Inhaber liest Ihre Worte, bevor es weitergeht.
        </p>
        <Button
          type="button"
          variant="default"
          className="mt-5 w-full"
          onClick={checkUser}
        >
          Anfrage senden
        </Button>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--color-border)]">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">
              {listingTitle}
            </DialogTitle>
          </DialogHeader>
          {user === undefined ? (
            <p className="type-body text-sm">Laden …</p>
          ) : !user ? (
            <div className="space-y-3">
              <p className="type-body text-sm text-[var(--color-text-secondary)]">
                Melden Sie sich an, damit Ihre Anfrage zugeordnet werden kann.
              </p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Link
                  href={`/anmelden?next=${next}`}
                  className={buttonVariants({ variant: "default", className: "h-10" })}
                >
                  Anmelden
                </Link>
                <Link
                  href={`/registrieren?next=${next}&role=buyer`}
                  className={buttonVariants({ variant: "outline", className: "h-10" })}
                >
                  Registrieren
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="type-small-meta text-[var(--color-text)]" htmlFor="m">
                  Nachricht
                </label>
                <Textarea
                  id="m"
                  className="mt-2 min-h-[160px] rounded-sm"
                  placeholder="Stellen Sie sich kurz vor und schreiben Sie, warum Sie sich für dieses Unternehmen interessieren."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <div className="flex items-start gap-2">
                <Checkbox
                  id="ser"
                  checked={serious}
                  onCheckedChange={(c) => setSerious(c === true)}
                />
                <Label htmlFor="ser" className="type-body text-sm font-normal">
                  Ich bestätige, dass meine Anfrage ernst gemeint ist.
                </Label>
              </div>
              <Button type="submit" className="w-full" disabled={sending}>
                Anfrage senden
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
