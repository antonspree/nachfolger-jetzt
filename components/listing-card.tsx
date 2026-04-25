import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type ListingCardProps = {
  href: string;
  imageUrl: string;
  imageAlt: string;
  locationLine: string;
  title: string;
  teaser: string;
  meta?: string;
  className?: string;
  imageHoverColor?: boolean;
};

export function ListingCard({
  href,
  imageUrl,
  imageAlt,
  locationLine,
  title,
  teaser,
  meta,
  className,
  imageHoverColor = false,
}: ListingCardProps) {
  return (
    <Link href={href} className={cn("group block", className)}>
      <article className="card-hover-scale overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-sm ring-1 ring-zinc-900/5">
        <div
          className={cn(
            "relative aspect-[4/5] w-full overflow-hidden bg-zinc-100",
            imageHoverColor ? "image-bw-hover-color" : "image-bw",
          )}
        >
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="space-y-2 p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
            {locationLine}
          </p>
          <h3 className="text-lg font-semibold leading-snug text-[var(--color-text)] sm:text-xl">
            {title}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-zinc-600">
            {teaser}
          </p>
          {meta ? (
            <p className="pt-1 text-xs text-zinc-500">{meta}</p>
          ) : null}
          <span className="type-button inline-block pt-1 text-[var(--color-accent)]">
            Mehr erfahren →
          </span>
        </div>
      </article>
    </Link>
  );
}
