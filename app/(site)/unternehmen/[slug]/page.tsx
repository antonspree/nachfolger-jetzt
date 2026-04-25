import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { DisplayHeading } from "@/components/display-heading";
import { ListingCard } from "@/components/listing-card";
import { ListingHeroImage } from "@/components/listing-hero-image";
import { InquiryCta } from "@/components/inquiry-cta";
import { fetchListingBySlug, fetchRelatedListings } from "@/lib/listings/queries";
import {
  formatBranchId,
  formatEmployeeRange,
  formatHandover,
  formatRevenueRange,
  formatStateCode,
} from "@/lib/format-listing";
import { recordListingView } from "./actions";

export const dynamic = "force-dynamic";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = await fetchListingBySlug(params.slug);
  if (!listing) return { title: "Nicht gefunden" };
  return {
    title: listing.business_name,
    description: listing.teaser,
  };
}

export default async function ListingPage({ params }: Props) {
  const listing = await fetchListingBySlug(params.slug);
  if (!listing) notFound();

  await recordListingView(listing.id);

  const related = await fetchRelatedListings(listing.id, listing.state, 3);
  const storyParas = listing.story.split("\n\n").filter(Boolean);
  const first = storyParas[0] ?? "";
  const second = storyParas[1];
  const pull = storyParas[2];
  const restStory = storyParas.slice(3);

  return (
    <article>
      {listing.hero_image_url ? (
        <ListingHeroImage
          src={listing.hero_image_url}
          alt={listing.business_name}
        />
      ) : null}
      <Container className="section-y !pt-10">
        <p className="type-eyebrow">
          {listing.city.toUpperCase()} · {formatBranchId(listing.branch).toUpperCase()}
          {listing.founded_year ? ` · Seit ${listing.founded_year}` : null}
        </p>
        <DisplayHeading
          as="h1"
          level="h1"
          italic
          className="mt-3 max-w-4xl text-balance"
        >
          {listing.business_name}
        </DisplayHeading>
        <p className="type-lead mt-4 max-w-2xl">{listing.teaser}</p>
        <div className="mt-8 grid border border-[var(--color-border)] sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Mitarbeiter", value: formatEmployeeRange(listing.employee_range) },
            { label: "Umsatz", value: formatRevenueRange(listing.revenue_range) },
            { label: "Region", value: formatStateCode(listing.state) },
            { label: "Übergabe", value: formatHandover(listing.handover_timeframe) },
          ].map((row) => (
            <div
              key={row.label}
              className="border-b border-[var(--color-border)] p-4 sm:border-b-0 sm:border-r sm:last:border-r-0"
            >
              <p className="type-eyebrow">{row.label}</p>
              <p className="mt-2 font-display text-2xl text-[var(--color-text)]">
                {row.value}
              </p>
            </div>
          ))}
        </div>
      </Container>
      <div className="border-t border-[var(--color-border)]">
        <Container className="section-y !py-0">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 lg:border-r lg:border-[var(--color-border)] lg:pr-12">
              <div className="content-narrow section-y !px-0">
                <Eyebrow>Die Geschichte</Eyebrow>
                {first ? (
                  <p className="type-body drop-cap mt-6 text-[17px] leading-[1.7]">
                    {first}
                  </p>
                ) : null}
                {second ? (
                  <p className="type-body mt-4 text-[17px] leading-[1.7]">{second}</p>
                ) : null}
                {pull ? (
                <blockquote className="my-8 border-l-2 border-[var(--color-text)] pl-6 font-display text-2xl italic leading-snug text-[var(--color-text)]">
                  {pull}
                </blockquote>
                ) : null}
                {restStory.map((p) => (
                  <p
                    key={p.slice(0, 32)}
                    className="type-body mt-4 text-[17px] leading-[1.7]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-4">
              <div className="section-y py-0 lg:sticky lg:top-28 lg:py-0">
                <InquiryCta
                  listingId={listing.id}
                  listingTitle={listing.business_name}
                />
              </div>
            </div>
          </div>
        </Container>
      </div>
      {listing.gallery_image_urls?.length ? (
        <Container className="section-y !pt-0">
          <div className="grid gap-2 md:grid-cols-2">
            <div className="image-bw relative min-h-[280px] md:row-span-2 md:min-h-[480px]">
              <Image
                src={listing.gallery_image_urls[0]}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {listing.gallery_image_urls.slice(1, 3).map((u) => (
              <div
                key={u}
                className="image-bw relative min-h-[200px] md:min-h-[234px]"
              >
                <Image src={u} alt="" fill className="object-cover" sizes="50vw" />
              </div>
            ))}
          </div>
        </Container>
      ) : null}
      <Container className="section-y">
        <Eyebrow>Gesucht</Eyebrow>
        <DisplayHeading as="h2" level="h3" className="mt-2">
          Was uns bei einer Nachfolge wichtig ist
        </DisplayHeading>
        <div className="type-body mt-4 max-w-content space-y-3 text-[17px] leading-[1.7]">
          {listing.successor_wishes
            ?.split("\n\n")
            .map((p) => <p key={p.slice(0, 12)}>{p}</p>)}
        </div>
      </Container>
      {related.length > 0 ? (
        <Container className="section-y border-t border-[var(--color-border)]">
          <DisplayHeading as="h2" level="h2" className="mb-10">
            Weitere Unternehmen
          </DisplayHeading>
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {related.map((L) => (
              <ListingCard
                key={L.id}
                href={`/unternehmen/${L.slug}`}
                imageUrl={L.hero_image_url ?? ""}
                imageAlt=""
                locationLine={`${L.city} · ${formatBranchId(L.branch)}`}
                title={L.business_name}
                teaser={L.teaser}
                imageHoverColor
              />
            ))}
          </div>
        </Container>
      ) : null}
    </article>
  );
}
