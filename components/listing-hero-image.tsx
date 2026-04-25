"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function ListingHeroImage({ src, alt }: { src: string; alt: string }) {
  const [down, setDown] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setDown(window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const extra = Math.min(1, down / 400);
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg-muted)]">
      <Image
        src={src}
        alt={alt}
        fill
        className={cn("object-cover transition-[filter] duration-300 image-bw-hover-color")}
        style={{ filter: `grayscale(${100}%) contrast(${1 + extra * 0.08})` }}
        priority
        sizes="100vw"
      />
    </div>
  );
}
