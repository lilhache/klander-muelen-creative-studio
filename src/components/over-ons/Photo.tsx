import type { SiteImage } from "@/data/images";
import { cn } from "@/lib/utils";

/** A lazily loaded photo with a fine gold frame; its size is reserved so the page does not jump. */
export function Photo({ image, sizes, className }: { image: SiteImage; sizes: string; className?: string }) {
  return (
    <img
      src={image.src}
      {...(image.srcSet ? { srcSet: image.srcSet, sizes } : {})}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading="lazy"
      decoding="async"
      className={cn("block aspect-[3/2] h-auto w-full rounded-[var(--heritage-button-radius)] object-cover", className)}
    />
  );
}
