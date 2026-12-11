import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { formatOpeningDay } from "@/data/opening-hours";

// Rule: every text a visitor reads comes from src/data, so the English version only needs a second set of data files.
const files = [
  "src/routes/__root.tsx",
  "src/routes/index.tsx",
  "src/routes/over-ons.tsx",
  "src/routes/menu.tsx",
  "src/routes/reserveren.tsx",
  "src/routes/contact.tsx",
  "src/components/LocationMap.tsx",
  "src/components/LocationContact.tsx",
  "src/components/FirstLetterText.tsx",
  "src/components/ParallaxImage.tsx",
  ...readdirSync("src/components/site").map((name) => `src/components/site/${name}`),
  ...readdirSync("src/components/menu").map((name) => `src/components/menu/${name}`),
  ...readdirSync("src/components/home").map((name) => `src/components/home/${name}`),
  ...readdirSync("src/components/over-ons").map((name) => `src/components/over-ons/${name}`),
];

const word = "[A-Za-zÀ-ÿ]{2,}";
const patterns = [
  new RegExp(`(?<!=)>[^<>{}=();]*${word}[^<>{}=();]*[<{]`), // text after a tag
  new RegExp(`\\}[^<>{}=();,]*${word}[^<>{}=();,]*<`), // text after an inserted value
  new RegExp(`^[^<>{}=();]*${word}[^<>{}=();]*<br />`), // text line ending in a line break
  new RegExp(`\\b(alt|title|aria-label|placeholder)="[^"]*${word}[^"]*"`), // readable attributes
];

function literalTexts(path: string): string[] {
  let source = readFileSync(path, "utf8");
  // The contact page keeps a frozen snapshot of Google's own map controls; that block is not site content.
  if (path.endsWith("contact.tsx")) {
    const start = source.indexOf("function ImportedHeader()");
    const end = source.indexOf("function ImportedFooter()");
    source = source.slice(0, start) + source.slice(end);
  }
  return source
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => !line.startsWith("//") && !line.startsWith("import ") && !line.includes("HTMLAttributes<"))
    .filter((line) => patterns.some((pattern) => pattern.test(line)));
}

describe("translatable content", () => {
  it.each(files)("%s contains no text written directly in the markup", (path) => {
    expect(literalTexts(path)).toEqual([]);
  });

  it("writes opening hours from structured day and time values", () => {
    expect(formatOpeningDay({ day: "Maandag", opens: "11:00", closes: "18:00" })).toBe("Maandag: 11:00 tot 18:00");
    expect(formatOpeningDay({ day: "Maandag" })).toBe("Maandag: Gesloten");
  });
});
