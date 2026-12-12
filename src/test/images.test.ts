import { existsSync, readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { placeholderImages, siteImages } from "@/data/images";

describe("central image registry", () => {
  it("keeps all three provisional images marked and stored under the required prefix", () => {
    expect(placeholderImages).toHaveLength(3);
    for (const image of placeholderImages) {
      expect(image.isPlaceholder).toBe(true);
      expect(image.src).toMatch(/^\/placeholders\/ai-placeholder-.*\.jpg$/);
      expect(image.alt.length).toBeGreaterThan(20);
      expect(existsSync(`public${image.src}`)).toBe(true);
    }
  });

  it("keeps the real client photo on the home hero", () => {
    expect(siteImages.home.hero.src).toBe("/site-assets/e554652039a72f3f.jpg");
    expect(siteImages.home.hero.isPlaceholder).toBe(false);
    expect(siteImages.home.hero.src).not.toContain("/placeholders/");
  });

  it("marks every placeholder with the replacement instruction", () => {
    const source = readFileSync("src/data/images.ts", "utf8");
    expect(source.match(/REEMPLAZAR POR FOTO DEL CLIENTE/g)).toHaveLength(3);
  });
});
