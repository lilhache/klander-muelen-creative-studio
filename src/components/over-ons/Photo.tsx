import type { SiteImage } from "@/data/images";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

/**
 * A lazily loaded photo in a fine gold frame; its size is reserved so the page does not jump.
 * Desktop hover zooms the photo; mobile photos reveal independently while scrolling, without shadows.
 * `flush` drops the inner margin between frame and photo (used in the gallery grid).
 */
export function Photo({ image, sizes, flush = false, className }: { image: SiteImage; sizes: string; flush?: boolean; className?: string }) {
  const reveal = useReveal<HTMLDivElement>(true);
  return (
    <div
      ref={reveal}
      data-photo-frame
      className={cn(
        "group/photo border border-heritage-gold/40 transition-[scale,border-color,box-shadow] duration-[400ms] ease-out",
        "md:hover:border-heritage-gold md:hover:shadow-lg md:hover:shadow-heritage-contrast/25 motion-reduce:transition-none",
        flush ? "rounded-[var(--heritage-button-radius)]" : "p-2",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[var(--heritage-button-radius)]">
        <img
          src={image.src}
          {...(image.srcSet ? { srcSet: image.srcSet, sizes } : {})}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className="block aspect-[3/2] h-auto w-full object-cover transition-[scale] duration-[400ms] ease-out md:group-hover/photo:scale-105 motion-reduce:transition-none motion-reduce:group-hover/photo:scale-100"
        />
      </div>
    </div>
  );
}
