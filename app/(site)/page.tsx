import { HeroSection } from "@/components/landing/hero-section";
import { ManifestSection } from "@/components/landing/manifest-section";
import { FeaturedSection } from "@/components/landing/featured-section";
import { StepsSection } from "@/components/landing/steps-section";
import { StatsSection } from "@/components/landing/stats-section";
import { EditorialSection } from "@/components/landing/editorial-section";
import { BuyersSection } from "@/components/landing/buyers-section";
import { TrustSection } from "@/components/landing/trust-section";
import { FinalCtaSection } from "@/components/landing/final-cta-section";
import { FooterSection } from "@/components/landing/footer-section";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <ManifestSection />
      <FeaturedSection />
      <StepsSection />
      <StatsSection />
      <EditorialSection />
      <BuyersSection />
      <TrustSection />
      <FinalCtaSection />
      <FooterSection />
    </div>
  );
}
