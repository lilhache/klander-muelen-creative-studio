import { describe, expect, it } from "vitest";

import { HERO_PARALLAX, PARALLAX_MEDIA_QUERY, heroParallaxOffset, parallaxOffset, parallaxTravel } from "@/lib/parallax";

// Rule: parallax photos travel 15-28% of their frame, and not at all on phones or with reduced motion.
describe("parallax", () => {
  it("keeps the travel between 15% and 28% of the frame", () => {
    expect(parallaxTravel(5)).toBe(0.15);
    expect(parallaxTravel(27)).toBe(0.27);
    expect(parallaxTravel(60)).toBe(0.28);
  });

  it("never moves the photo further than the 14% spare edge of a 128% image", () => {
    expect(parallaxOffset(0, 28, 500)).toBeCloseTo(-70, 6);
    expect(parallaxOffset(0.5, 28, 500)).toBe(0);
    expect(parallaxOffset(1, 28, 500)).toBeCloseTo(70, 6);
    expect(parallaxOffset(7, 28, 500)).toBeCloseTo(70, 6);
  });

  it("is limited to screens from 768px without reduced motion", () => {
    expect(PARALLAX_MEDIA_QUERY).toBe("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
  });

  // Rule: the home welcome photo follows the scroll at 0.28, stops at 140px and is enlarged to 1.08.
  it("moves the home welcome photo at 0.28 of the scroll, up to 140px", () => {
    expect(HERO_PARALLAX.scale).toBe(1.08);
    expect(heroParallaxOffset(-50)).toBe(0);
    expect(heroParallaxOffset(100)).toBeCloseTo(28, 6);
    expect(heroParallaxOffset(500)).toBe(140);
    expect(heroParallaxOffset(4000)).toBe(140);
  });
});
