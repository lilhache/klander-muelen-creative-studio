/** Total travel of a parallax photo, as a share of its frame height: kept between 15% and 28%. */
export function parallaxTravel(shiftPercent: number): number {
  return Math.min(Math.max(shiftPercent, 15), 28) / 100;
}

/**
 * Vertical offset in pixels for a photo that is 128% of its frame and centred in it.
 * progress runs from 0 (frame enters at the bottom of the screen) to 1 (frame leaves at the top).
 */
export function parallaxOffset(progress: number, shiftPercent: number, frameHeight: number): number {
  const clamped = Math.min(Math.max(progress, 0), 1);
  return (clamped - 0.5) * parallaxTravel(shiftPercent) * frameHeight;
}

/** Parallax runs only on screens from 768px wide whose user has not asked for reduced motion. */
export const PARALLAX_MEDIA_QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

/** Home welcome photo: it follows the scroll at 28% of the distance, up to 140px, enlarged to 1.08 so no edge shows. */
export const HERO_PARALLAX = { factor: 0.28, maxOffset: 140, scale: 1.08 } as const;

/** Offset in pixels of the home welcome photo once the page has scrolled `scrolled` pixels past its top. */
export function heroParallaxOffset(scrolled: number): number {
  return Math.min(HERO_PARALLAX.maxOffset, Math.max(0, scrolled * HERO_PARALLAX.factor));
}
