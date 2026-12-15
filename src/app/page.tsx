import { EndCtaSection } from "@/components/sections/end-cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HomeHero } from "@/components/sections/home-hero";
import { IntegrationsSection } from "@/components/sections/integrations-section";
import { LogosSection } from "@/components/sections/logos-section";
import { MobileAppSection } from "@/components/sections/mobile-app-section";
import { PlatformSection } from "@/components/sections/platform-section";
import { ReviewsPreviewSection } from "@/components/sections/reviews-preview-section";
import { VehicleJourneySection } from "@/components/sections/vehicle-journey-section";

export default function HomePage() {
  return (
    <main id="main">
      <HomeHero />
      <LogosSection />
      <VehicleJourneySection />
      <PlatformSection />
      <MobileAppSection />
      <ReviewsPreviewSection />
      <IntegrationsSection />
      <FaqSection />
      <EndCtaSection
        heading="See ZOP at work."
        description="Walk through the tools that matter most to your dealership."
      />
    </main>
  );
}
