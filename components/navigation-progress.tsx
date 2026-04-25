"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Thin top progress bar on route change (no spinner).
 */
export function NavigationProgress() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    setActive(true);
    setKey((k) => k + 1);
    const t = window.setTimeout(() => setActive(false), 200);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-[100] h-px w-full overflow-hidden"
      aria-hidden
    >
      {active && (
        <div
          key={key}
          className="h-0.5 w-full origin-left bg-[var(--color-accent)] animate-nav-progress"
        />
      )}
    </div>
  );
}
