import { useEffect, useRef, type ReactNode } from "react";

import { PARALLAX_MEDIA_QUERY, parallaxOffset } from "@/lib/parallax";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  srcSet?: string | undefined;
  sizes?: string;
  /** Total travel as a percentage of the frame height; kept between 15 and 28. */
  shift?: number;
  /** True for the first photo of a page: loads at once instead of lazily. */
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  children?: ReactNode;
}

/**
 * A clipped frame whose photo is 128% tall and drifts with the scroll position.
 * On phones and with reduced motion the photo fills the frame and stays still.
 */
export function ParallaxImage({ src, alt, srcSet, sizes = "100vw", shift = 27, priority = false, className, imgClassName, children }: ParallaxImageProps) {
  const frame = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const box = frame.current;
    const img = image.current;
    if (!box || !img) return;
    const media = window.matchMedia(PARALLAX_MEDIA_QUERY);
    let request = 0;
    let listening = false;

    const update = () => {
      request = 0;
      const rect = box.getBoundingClientRect();
      const viewport = window.innerHeight;
      if (rect.bottom < 0 || rect.top > viewport) return;
      const progress = (viewport - rect.top) / (viewport + rect.height);
      img.style.transform = `translate3d(0, ${parallaxOffset(progress, shift, rect.height).toFixed(1)}px, 0)`;
    };
    const schedule = () => {
      if (!request) request = window.requestAnimationFrame(update);
    };
    const stop = () => {
      if (listening) {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        listening = false;
      }
      if (request) window.cancelAnimationFrame(request);
      request = 0;
      img.style.transform = "";
      box.removeAttribute("data-parallax");
    };
    const sync = () => {
      stop();
      if (!media.matches) return;
      box.setAttribute("data-parallax", "on");
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      listening = true;
      update();
    };

    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      stop();
    };
  }, [shift]);

  return (
    <div ref={frame} className={cn("relative isolate overflow-hidden bg-heritage-contrast", className)}>
      <img
        ref={image}
        src={src}
        {...(srcSet ? { srcSet, sizes } : {})}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={cn(
          "absolute left-0 top-0 -z-10 h-full w-full max-w-none object-cover",
          "md:motion-safe:top-[-14%] md:motion-safe:h-[128%] md:motion-safe:will-change-transform",
          imgClassName,
        )}
      />
      {children}
    </div>
  );
}
