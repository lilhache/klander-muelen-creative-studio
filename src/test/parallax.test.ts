import { describe, expect, it } from "vitest";

import { PARALLAX_MEDIA_QUERY, parallaxOffset, parallaxTravel } from "@/lib/parallax";

// Rule: parallax photos travel 15-20% of their frame, and not at all on phones or with reduced motion.
describe("parallax", () => {
  it("keeps the travel between 15% and 20% of the frame", () => {
    expect(parallaxTravel(5)).toBe(0.15);
    expect(parallaxTravel(18)).toBe(0.18);
    expect(parallaxTravel(60)).toBe(0.2);
  });

  it("never moves the photo further than the 10% spare edge of a 120% image", () => {
    expect(parallaxOffset(0, 20, 500)).toBe(-50);
    expect(parallaxOffset(0.5, 20, 500)).toBe(0);
    expect(parallaxOffset(1, 20, 500)).toBe(50);
    expect(parallaxOffset(7, 20, 500)).toBe(50);
  });

  it("is limited to screens from 768px without reduced motion", () => {
    expect(PARALLAX_MEDIA_QUERY).toBe("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
  });
});
