import { homeContent } from "@/data/home";
import { placeholderImages } from "@/data/images";
import { useReveal } from "@/hooks/useReveal";

export function PlaceholderGallery() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="home-placeholders" aria-label={homeContent.placeholders.galleryLabel}>
      <div ref={ref} className="home-placeholders__grid">
        {placeholderImages.map((image) => (
          <figure key={image.src} className="home-placeholders__figure">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              className="home-placeholders__image"
            />
            <figcaption className="home-placeholders__caption">
              {homeContent.placeholders.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}