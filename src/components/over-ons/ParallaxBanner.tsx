import { ParallaxImage } from "@/components/ParallaxImage";
import { SectionHeading } from "@/components/site/SectionHeading";
import type { SiteImage } from "@/data/over-ons";

/** A wide photo between two sections, with a short two-line caption. */
export function ParallaxBanner({ id, image, alt, eyebrow, title }: { id: string; image: SiteImage; alt: string; eyebrow: string; title: string }) {
  return (
    <section id={id} aria-label={title}>
      <ParallaxImage src={image.src} alt={alt} className="min-h-[56svh]">
        <div className="flex min-h-[56svh] items-center justify-center bg-heritage-contrast/55 px-5 py-20">
          <SectionHeading tone="dark" eyebrow={eyebrow} title={title} />
        </div>
      </ParallaxImage>
    </section>
  );
}
