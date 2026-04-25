"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LISTINGS_PAGE_SIZE } from "@/lib/listings/pagination";

export function LoadMoreListings({
  hasMore,
  currentLimit,
}: {
  hasMore: boolean;
  currentLimit: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  if (!hasMore) return null;

  return (
    <div className="mt-12 flex justify-center">
      <Button
        type="button"
        variant="outline"
        className="h-11 rounded-sm px-8"
        onClick={() => {
          const next = new URLSearchParams(sp.toString());
          next.set("limit", String(currentLimit + LISTINGS_PAGE_SIZE));
          router.push(`${pathname}?${next.toString()}`);
        }}
      >
        Mehr laden
      </Button>
    </div>
  );
}
