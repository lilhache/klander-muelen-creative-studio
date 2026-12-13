import { useEffect, useRef } from "react";

/**
 * Fades an element in once, the first time it scrolls into view (styles: [data-reveal] in src/styles.css).
 * Content already on screen, reduced-motion users and browsers without IntersectionObserver see it at once.
 */
export function useReveal<T extends HTMLElement>(mobileOnly = false) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    if (mobileOnly && !window.matchMedia("(max-width: 767px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.dataset["reveal"] = "pending";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          element.dataset["reveal"] = "shown";
          observer.disconnect();
        }
      },
      { rootMargin: mobileOnly ? "0px 0px -20% 0px" : "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset["reveal"];
    };
  }, [mobileOnly]);

  return ref;
}
