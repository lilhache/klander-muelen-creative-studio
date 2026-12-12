import { createFileRoute } from "@tanstack/react-router";

import { EigenarenSection } from "@/components/over-ons/EigenarenSection";
import { GallerySection } from "@/components/over-ons/GallerySection";
import { MenuTeaserSection } from "@/components/over-ons/MenuTeaserSection";
import { OverHero } from "@/components/over-ons/OverHero";
import { QuoteSection } from "@/components/over-ons/QuoteSection";
import { TimelineSection } from "@/components/over-ons/TimelineSection";
import { ParallaxBanner } from "@/components/over-ons/ParallaxBanner";
import { VerhaalSection } from "@/components/over-ons/VerhaalSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { overOnsImages } from "@/data/images";
import { overOnsContent } from "@/data/over-ons";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/over-ons")({
  head: () => ({ meta: pageMeta(overOnsContent.meta, "summary_large_image") }),
  component: OverOns,
});

function OverOns() {
  const { dishesBanner, locationBanner } = overOnsContent;
  return (
    <div id="top" className="min-h-screen bg-heritage-paper font-body text-heritage-ink">
      <SiteHeader />
      <main>
        <OverHero />
        <VerhaalSection />
        <EigenarenSection />
        <TimelineSection />
        <ParallaxBanner id="gerechten" image={overOnsImages.dishesBanner} alt={dishesBanner.imageAlt} eyebrow={dishesBanner.secondary} title={dishesBanner.primary} />
        <MenuTeaserSection />
        <ParallaxBanner id="sfeer" image={overOnsImages.locationBanner} alt={locationBanner.imageAlt} eyebrow={locationBanner.secondary} title={locationBanner.primary} />
        <GallerySection />
        <QuoteSection />
      </main>
      <SiteFooter />
    </div>
  );
}
