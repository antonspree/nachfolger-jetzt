import { Suspense } from "react";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { DisplayHeading } from "@/components/display-heading";
import { FilterBar } from "@/components/filter-bar";
import { ListingCard } from "@/components/listing-card";
import { LoadMoreListings } from "@/components/load-more-listings";
import {
  countLiveListings,
  fetchLiveListings,
} from "@/lib/listings/queries";
import { parseListingSearchParams } from "@/lib/listings/search-params";
import {
  formatBranchId,
  formatEmployeeRange,
  formatHandover,
} from "@/lib/format-listing";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Unternehmen entdecken",
  description:
    "Lebenswerke durchstöbern — kuratiert, ruhig, ohne tabellarische Kälte.",
};

export const dynamic = "force-dynamic";

export default async function UnternehmenPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const { filters, limit } = parseListingSearchParams(searchParams);
  const listings = await fetchLiveListings(filters, limit);
  const total = await countLiveListings(filters);
  const hasMore = total > limit;
  const showEmpty = listings.length === 0;

  return (
    <div>
      <Container className="section-y !pt-10 !pb-8">
        <Eyebrow tone="muted">Zur Übergabe</Eyebrow>
        <DisplayHeading as="h1" level="h1" className="mt-2">
          Unternehmen entdecken
        </DisplayHeading>
        <p className="type-lead mt-4 max-w-2xl">
          Filtern, vergleichen, Geschichten lesen — schnell den Überblick, ruhig
          ins Detail, wenn es passt.
        </p>
      </Container>
      <Suspense fallback={<div className="h-32 border-b border-[var(--color-border)]" />}>
        <FilterBar />
      </Suspense>
      <Container className="section-y !pt-12">
        {showEmpty ? (
          <p className="text-center text-lg font-medium text-zinc-500">
            Keine Unternehmen gefunden. Versuchen Sie weniger Filter.
          </p>
        ) : (
          <>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {listings.map((L) => (
                <ListingCard
                  key={L.id}
                  href={`/unternehmen/${L.slug}`}
                  imageUrl={L.hero_image_url ?? ""}
                  imageAlt=""
                  locationLine={`${L.city.toUpperCase()} · ${formatBranchId(L.branch).toUpperCase()}`}
                  title={L.business_name}
                  teaser={L.teaser}
                  meta={[
                    L.founded_year ? `Seit ${L.founded_year}` : null,
                    formatEmployeeRange(L.employee_range),
                    formatHandover(L.handover_timeframe),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                  imageHoverColor
                />
              ))}
            </div>
            <LoadMoreListings hasMore={hasMore} currentLimit={limit} />
          </>
        )}
      </Container>
    </div>
  );
}
