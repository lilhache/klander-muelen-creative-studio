import { describe, expect, it } from "vitest";

import { getContent } from "@/data/content";
import { siteImages } from "@/data/images";
import { imageAltsEn } from "@/data/images.en";
import { menuCards } from "@/data/menu";
import { menuCardTexts, menuTranslationsEn } from "@/data/menu.en";
import { alternatePath, localeFromPath, pageKeyFromPath } from "@/lib/locale";

/** Every key path of a data object, with array positions, so two languages can be compared. */
function keyPaths(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") return [prefix];
  return Object.entries(value).flatMap(([key, entry]) => keyPaths(entry, `${prefix}/${key}`));
}

function altTexts(value: unknown): string[] {
  if (value === null || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, entry]) => (key === "alt" && typeof entry === "string" ? [entry] : altTexts(entry)));
}

describe("English version", () => {
  const nl = getContent("nl");
  const en = getContent("en");

  // Rule: the English site shows exactly the same pages, sections and dishes as the Dutch one.
  it("has every text, link and image the Dutch version has", () => {
    expect(keyPaths(en)).toEqual(keyPaths(nl));
  });

  it("translates every card title, note, dish and description line of the menu", () => {
    expect(menuCardTexts(menuCards).filter((text) => !(text in menuTranslationsEn))).toEqual([]);
  });

  it("keeps the prices, anchors and PDF files of the Dutch menu", () => {
    const facts = (locale: "nl" | "en") =>
      getContent(locale).menuCards.flatMap((card) => [
        card.document.href,
        ...card.categories.flatMap((category) => [category.id, ...category.items.map((item) => item.price.replace(/^(v\.a\.|from)/, ""))]),
      ]);
    expect(facts("en")).toEqual(facts("nl"));
    expect(en.menuCards[0]?.categories[0]?.items[5]?.price).toBe("from €12.95");
  });

  it("translates every image description", () => {
    expect(altTexts(siteImages).filter((alt) => !(alt in imageAltsEn))).toEqual([]);
  });

  it("keeps opening times and home section anchors identical in both languages", () => {
    expect(en.openingHours.days.map(({ opens, closes }) => [opens, closes])).toEqual(nl.openingHours.days.map(({ opens, closes }) => [opens, closes]));
    expect(en.openingHours.days[0]?.day).toBe("Monday");
    expect(en.homeContent.sectionNav.items.map((item) => item.id)).toEqual(nl.homeContent.sectionNav.items.map((item) => item.id));
  });
});

describe("language addresses", () => {
  it("reads the language from the address", () => {
    expect(localeFromPath("/")).toBe("nl");
    expect(localeFromPath("/menu")).toBe("nl");
    expect(localeFromPath("/en")).toBe("en");
    expect(localeFromPath("/en/")).toBe("en");
    expect(localeFromPath("/en/menu")).toBe("en");
    expect(localeFromPath("/energie")).toBe("nl");
  });

  it("switches language without leaving the page", () => {
    expect(alternatePath("/", "en")).toBe("/en");
    expect(alternatePath("/menu", "en")).toBe("/en/menu");
    expect(alternatePath("/en/over-ons", "nl")).toBe("/over-ons");
    expect(alternatePath("/en/", "nl")).toBe("/");
    expect(alternatePath("/en/reserveren/", "nl")).toBe("/reserveren");
    expect(pageKeyFromPath("/bestaat-niet")).toBe("home");
  });
});
