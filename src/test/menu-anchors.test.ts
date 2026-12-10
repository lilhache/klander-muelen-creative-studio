import { describe, expect, it } from "vitest";

import { menuCards } from "@/data/menu";
import { openCategories, resolveMenuAnchor, toggleAllCategories } from "@/lib/menu-anchors";

// Rules: a link such as /menu#hoofdgerechten opens what it names; several categories can be open at once;
// the master button opens everything unless everything is already open.
describe("menu anchors", () => {
  it("opens a single category from its anchor", () => {
    expect(resolveMenuAnchor("#salades", menuCards)).toEqual({ target: "salades", open: ["salades"] });
    expect(resolveMenuAnchor("#Sharing-Platters", menuCards)).toEqual({ target: "sharing-platters", open: ["sharing-platters"] });
  });

  it("opens all three main-course categories for #hoofdgerechten", () => {
    expect(resolveMenuAnchor("#hoofdgerechten", menuCards)).toEqual({
      target: "hoofdgerecht-vlees",
      open: ["hoofdgerecht-vlees", "hoofdgerecht-vis", "hoofdgerecht-vega"],
    });
  });

  it("scrolls to a whole card without opening anything", () => {
    expect(resolveMenuAnchor("#sharing", menuCards)).toEqual({ target: "sharing", open: [] });
  });

  it("ignores unknown or empty anchors", () => {
    expect(resolveMenuAnchor("", menuCards)).toBeNull();
    expect(resolveMenuAnchor("#bestaat-niet", menuCards)).toBeNull();
    expect(resolveMenuAnchor("#%E0%A4%A", menuCards)).toBeNull();
  });

  it("keeps other categories open when one more is opened", () => {
    expect(openCategories(["salades"], ["sauzen", "salades"])).toEqual(["salades", "sauzen"]);
  });

  it("toggles everything with the master button", () => {
    const all = ["a", "b", "c"];
    expect(toggleAllCategories([], all)).toEqual(all);
    expect(toggleAllCategories(["b"], all)).toEqual(all);
    expect(toggleAllCategories(["c", "a", "b"], all)).toEqual([]);
  });
});
