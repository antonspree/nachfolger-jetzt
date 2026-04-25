import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
  narrow,
}: {
  className?: string;
  children: React.ReactNode;
  narrow?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-edition px-4 sm:px-6 lg:px-8",
        narrow && "max-w-content",
        className,
      )}
    >
      {children}
    </div>
  );
}
