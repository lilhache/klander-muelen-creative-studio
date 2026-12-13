import { homeContent } from "@/data/home";
import { placeholderImages, type SiteImage } from "@/data/images";
import { useReveal } from "@/hooks/useReveal";

export function PlaceholderGallery() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className="home-placeholders" aria-label={homeContent.placeholders.galleryLabel}>
      <div ref={ref} className="home-placeholders__grid">
        {placeholderImages.map((image) => (
          <PlaceholderPhoto key={image.src} image={image} />
        ))}
      </div>
    </section>
  );
}

function PlaceholderPhoto({ image }: { image: SiteImage }) {
  const ref = useReveal<HTMLDivElement>(true);
  return (
          <figure className="home-placeholders__figure">
            <div ref={ref} className="home-placeholders__frame" data-photo-frame>
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                className="home-placeholders__image"
              />
            </div>
            <figcaption className="home-placeholders__caption">
              {homeContent.placeholders.label}
            </figcaption>
          </figure>
  );
}