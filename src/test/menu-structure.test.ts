import { existsSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { menuCards, menuContent, menuDocuments, menuReader } from "@/data/menu";
import { regularMenuColumns, sharingMenuColumns } from "@/lib/menu-data";

// Rule: the 2026 cards are complete in src/data/menu.ts: 64 dishes on the menu card, 37 on Sharing is caring.
describe("menu data structure", () => {
  it("holds every dish of both 2026 cards", () => {
    const count = (id: string) => menuCards.find((card) => card.id === id)?.categories.flatMap((category) => category.items).length;
    expect(menuCards.map((card) => card.categories.length)).toEqual([12, 9]);
    expect(count("menukaart")).toBe(64);
    expect(count("sharing")).toBe(37);
  });

  it("gives every category a unique id and every dish a name and a price", () => {
    const categories = menuCards.flatMap((card) => card.categories);
    expect(new Set(categories.map((category) => category.id)).size).toBe(categories.length);
    for (const item of categories.flatMap((category) => category.items)) {
      expect(item.name).not.toBe("");
      expect(item.price).toMatch(/€\d+[.,]\d{2}$/);
    }
  });

  it("keeps the serving notes and the allergy note", () => {
    const notes = menuCards.flatMap((card) => card.categories).filter((category) => category.description);
    expect(notes.map((category) => category.id)).toEqual(["lunchgerechten", "voorgerechten", "salades", "hoofdgerecht-vlees", "kindergerechten"]);
    expect(menuCards[1]?.serviceNote).toBe(menuContent.sharingServiceNote);
    expect(menuContent.allergy.lines).toHaveLength(2);
  });

  it("feeds the page columns from the same categories, in printed order", () => {
    expect(regularMenuColumns.map((column) => column.length)).toEqual([5, 7]);
    expect(sharingMenuColumns.map((column) => column.length)).toEqual([4, 5]);
    expect(regularMenuColumns.flat().map((section) => section.title)).toEqual(menuCards[0]?.categories.map((category) => category.title));
  });

  it("links both official PDFs and the combined reader file, all present in public", () => {
    expect(menuDocuments.menukaart.fileName).toBe("Menukaart_Restaurant_Klander_Muelen_2026.pdf");
    expect(menuDocuments.sharing.fileName).toBe("13_A3_Kaart_2026_Sharing_Is_Caring.pdf");
    for (const document of [menuDocuments.menukaart, menuDocuments.sharing, menuReader]) {
      expect(document.href).toBe(`/menukaarten/${document.fileName}`);
      expect(existsSync(`public${document.href}`)).toBe(true);
    }
  });
});
