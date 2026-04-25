import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { DisplayHeading } from "@/components/display-heading";
import { ListingCard } from "@/components/listing-card";
import { featuredListings } from "@/lib/featured-mock";

export function FeaturedSection() {
  return (
    <section className="section-y border-b border-[var(--color-border)] section-muted">
      <Container>
        <div className="reveal max-w-2xl">
          <Eyebrow tone="muted" className="reveal-stagger-1">
            Aktuell zur Übergabe
          </Eyebrow>
          <DisplayHeading
            as="h2"
            level="h2"
            className="reveal-stagger-2 mt-2 text-balance"
          >
            In einem Blick, was zählt.
          </DisplayHeading>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {featuredListings.map((item) => (
            <ListingCard
              key={item.slug}
              href={`/unternehmen/${item.slug}`}
              imageUrl={item.imageUrl}
              imageAlt={item.imageAlt}
              locationLine={item.locationLine}
              title={item.title}
              teaser={item.teaser}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
