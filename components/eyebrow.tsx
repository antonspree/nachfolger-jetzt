import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  tone = "accent",
}: {
  children: React.ReactNode;
  className?: string;
  /** accent = Teal-Label, muted = dezenter Abschnittstitel */
  tone?: "accent" | "muted";
}) {
  return (
    <p
      className={cn(
        tone === "accent" ? "type-eyebrow" : "type-eyebrow-muted",
        className,
      )}
    >
      {children}
    </p>
  );
}
