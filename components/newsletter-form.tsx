"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function NewsletterForm({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const dark = variant === "dark";
  return (
    <form
      className={cn(
        "mt-6 flex max-w-md flex-col gap-3 sm:flex-row",
        className,
      )}
      onSubmit={(e) => e.preventDefault()}
      aria-label="Newsletter (MVP, noch nicht angebunden)"
    >
      <Input
        type="email"
        name="email"
        placeholder="E-Mail"
        className={cn(
          "h-11 flex-1 rounded-full border",
          dark
            ? "border-zinc-700 bg-zinc-900 text-zinc-100 placeholder:text-zinc-500"
            : "border-[var(--color-border)] bg-white",
        )}
      />
      <Button
        type="submit"
        variant="default"
        className="h-11 shrink-0 sm:w-auto"
      >
        Abonnieren
      </Button>
    </form>
  );
}
