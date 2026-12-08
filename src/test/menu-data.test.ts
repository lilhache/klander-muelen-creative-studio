import { describe, expect, it } from "vitest";

import {
  regularMenuColumns,
  sharingMenuColumns,
  type MenuColumnsData,
} from "@/lib/menu-data";

function findItem(columns: MenuColumnsData, sectionTitle: string, itemName: string) {
  const section = columns.flat().find((candidate) => candidate.title === sectionTitle);
  return section?.items.find((item) => item.name === itemName);
}

describe("2026 menu content", () => {
  it("uses the current Sharing is caring prices", () => {
    expect(findItem(sharingMenuColumns, "Sharing is caring", "Olijven")?.price).toBe("€6.75");
    expect(findItem(sharingMenuColumns, "Chicken", "Crispy chicken pops")?.price).toBe("€14.50");
    expect(findItem(sharingMenuColumns, "Loaded Fries", "Philly cheese fries")?.price).toBe("€16.50");
  });

  it("includes the new Sharing is caring dishes and vegetarian section", () => {
    expect(findItem(sharingMenuColumns, "Chicken", "Quesadilla's")?.price).toBe("€14.75");
    expect(findItem(sharingMenuColumns, "Chicken", "Empanada")).toBeUndefined();
    expect(findItem(sharingMenuColumns, "Vegetarisch", "Groentegyoza")?.price).toBe("€10.50");
  });

  it("uses the current lunch dishes and prices", () => {
    expect(findItem(regularMenuColumns, "Lunchgerechten", "Pannenkoek naturel")?.price).toBe("€9.95");
    expect(findItem(regularMenuColumns, "Lunchgerechten", "Landbrood tosti XL")?.price).toBe("€11.50");
    expect(findItem(regularMenuColumns, "Broodjes", "Broodje Philly cheese")?.price).toBe("€19.95");
  });

  it("includes all current dinner, side dish and dessert sections", () => {
    expect(findItem(regularMenuColumns, "Hoofdgerecht Vlees", "Dubble smash burger (200 gram)")?.price).toBe("€25.50");
    expect(findItem(regularMenuColumns, "Sauzen", "Chimichurri")?.price).toBe("€3.95");
    expect(findItem(regularMenuColumns, "Bijgerechten", "Bakje groenten")?.price).toBe("€5.50");
    expect(findItem(regularMenuColumns, "Nagerechten", "Pornstar martini dessert")?.price).toBe("€10.95");
  });
});
