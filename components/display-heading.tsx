import { cn } from "@/lib/utils";

type Level = "h1" | "h2" | "h3";

const levelClass: Record<Level, string> = {
  h1: "type-h1-hero",
  h2: "type-h2",
  h3: "type-h3",
};

export function DisplayHeading({
  as: Comp = "h2",
  level = "h2",
  italic,
  className,
  children,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  level?: Level;
  italic?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Comp
      className={cn(
        "font-sans text-[var(--color-text)]",
        levelClass[level],
        italic && "italic",
        className,
      )}
    >
      {children}
    </Comp>
  );
}
