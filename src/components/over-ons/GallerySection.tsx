import { SectionHeading } from "@/components/site/SectionHeading";
import { useReveal } from "@/hooks/useReveal";
import { overOnsImages } from "@/data/images";
import { overOnsContent } from "@/data/over-ons";

import { Photo } from "./Photo";

export function GallerySection() {
  const { location } = overOnsContent;
  const reveal = useReveal<HTMLUListElement>();
  return (
    <section id="locatie" className="bg-heritage-paper px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading eyebrow={location.secondary} title={location.primary} />
          <p className="mt-8 text-lg leading-8 text-heritage-ink">{location.text}</p>
        </div>
        <ul ref={reveal} aria-label={location.galleryLabel} className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overOnsImages.gallery.map((image, index) => (
            <li key={image.src} className="group overflow-hidden rounded-[var(--heritage-button-radius)] border border-heritage-gold/50">
              <Photo
                image={image}
                alt={location.galleryAlts[index] ?? ""}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="rounded-none transition-transform duration-500 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
