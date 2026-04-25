"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "nachfolger-cookie-dismissed";

export function CookieBar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (typeof window === "undefined") return;
      setOpen(!localStorage.getItem(STORAGE_KEY));
    } catch {
      setOpen(true);
    }
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[90] border-t border-[var(--color-border)] bg-white/95 shadow-market backdrop-blur-md"
      role="region"
      aria-label="Hinweis zu Cookies"
    >
      <div className="mx-auto flex max-w-edition items-start gap-4 px-4 py-3 sm:items-center sm:px-6 lg:px-8">
        <p className="type-small-meta flex-1 text-zinc-600">
          Wir verwenden notwendige Cookies für die Anmeldung und die Sicherheit
          der Plattform. Sie können den Hinweis schliessen, wenn Sie fortfahren.
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="outline"
            className="type-button h-8 rounded-sm px-3"
            onClick={() => {
              try {
                localStorage.setItem(STORAGE_KEY, "1");
              } catch {
                /* ignore */
              }
              setOpen(false);
            }}
          >
            Schliessen
          </Button>
          <button
            type="button"
            onClick={() => {
              try {
                localStorage.setItem(STORAGE_KEY, "1");
              } catch {
                /* ignore */
              }
              setOpen(false);
            }}
            className={cn(
              "text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]",
            )}
            aria-label="Hinweis schliessen"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
