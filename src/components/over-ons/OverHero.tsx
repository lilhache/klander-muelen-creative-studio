import { ParallaxImage } from "@/components/ParallaxImage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { useContent } from "@/hooks/useContent";

export function OverHero() {
  const { overOnsContent, overOnsImages } = useContent();
  const { hero } = overOnsContent;
  return (
    <ParallaxImage src={overOnsImages.hero.src} alt={overOnsImages.hero.alt} priority className="min-h-[calc(100svh-73px)]">
      <div className="flex min-h-[calc(100svh-73px)] items-center justify-center bg-heritage-contrast/60 px-5 py-24">
        <div className="max-w-3xl text-center">
          <SectionHeading as="h1" animateRule tone="dark" eyebrow={hero.secondary} title={hero.primary} />
          <p className="heritage-eyebrow mt-6 text-heritage-paper">{hero.tagline}</p>
        </div>
      </div>
    </ParallaxImage>
  );
}
