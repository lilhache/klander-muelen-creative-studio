import { ParallaxImage } from "@/components/ParallaxImage";
import { useReveal } from "@/hooks/useReveal";
import { useContent } from "@/hooks/useContent";

/** Full-width highlighted quote over a parallax photo. */
export function QuoteSection() {
  const { overOnsContent, overOnsImages } = useContent();
  const { quote } = overOnsContent;
  const reveal = useReveal<HTMLElement>();
  return (
    <section id="citaat">
      <ParallaxImage src={overOnsImages.quote.src} alt={overOnsImages.quote.alt} className="min-h-[60svh]">
        <div className="flex min-h-[60svh] items-center justify-center bg-heritage-contrast/70 px-5 py-24">
          <figure ref={reveal} className="max-w-4xl text-center">
            <span aria-hidden="true" className="mx-auto mb-8 block h-px w-20 bg-heritage-gold" />
            <blockquote className="font-display text-[clamp(2rem,4.6vw,3.75rem)] font-medium italic leading-[1.15] text-balance text-heritage-paper">
              <p>{quote.text}</p>
            </blockquote>
            <figcaption className="heritage-eyebrow mt-8 text-heritage-gold">{quote.caption}</figcaption>
          </figure>
        </div>
      </ParallaxImage>
    </section>
  );
}
