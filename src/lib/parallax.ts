/** Total travel of a parallax photo, as a share of its frame height: kept between 15% and 20%. */
export function parallaxTravel(shiftPercent: number): number {
  return Math.min(Math.max(shiftPercent, 15), 20) / 100;
}

/**
 * Vertical offset in pixels for a photo that is 120% of its frame and centred in it.
 * progress runs from 0 (frame enters at the bottom of the screen) to 1 (frame leaves at the top).
 */
export function parallaxOffset(progress: number, shiftPercent: number, frameHeight: number): number {
  const clamped = Math.min(Math.max(progress, 0), 1);
  return (clamped - 0.5) * parallaxTravel(shiftPercent) * frameHeight;
}

/** Parallax runs only on screens from 768px wide whose user has not asked for reduced motion. */
export const PARALLAX_MEDIA_QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
