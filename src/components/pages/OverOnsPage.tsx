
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
import { useContent } from "@/hooks/useContent";


export function OverOnsPage() {
  const { overOnsContent, overOnsImages } = useContent();
  const { dishesBanner, locationBanner } = overOnsContent;
  return (
    <div id="top" className="min-h-screen bg-heritage-paper font-body text-heritage-ink">
      <SiteHeader />
      <main>
        <OverHero />
        <VerhaalSection />
        <EigenarenSection />
        <TimelineSection />
        <ParallaxBanner id="gerechten" image={overOnsImages.dishesBanner} eyebrow={dishesBanner.secondary} title={dishesBanner.primary} />
        <MenuTeaserSection />
        <ParallaxBanner id="sfeer" image={overOnsImages.locationBanner} eyebrow={locationBanner.secondary} title={locationBanner.primary} />
        <GallerySection />
        <QuoteSection />
      </main>
      <SiteFooter />
    </div>
  );
}
