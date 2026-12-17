import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { formatOpeningDay } from "@/data/opening-hours";

// Rule: every text a visitor reads comes from src/data, so the English version only needs a second set of data files.
const files = [
  "src/routes/__root.tsx",
  ...readdirSync("src/routes").filter((name) => name.endsWith(".tsx")).map((name) => `src/routes/${name}`),
  ...readdirSync("src/routes/en").map((name) => `src/routes/en/${name}`),
  "src/components/LocationMap.tsx",
  "src/components/LocationContact.tsx",
  "src/components/FirstLetterText.tsx",
  "src/components/ParallaxImage.tsx",
  ...["pages", "site", "menu", "home", "over-ons"].flatMap((folder) =>
    readdirSync(`src/components/${folder}`).map((name) => `src/components/${folder}/${name}`),
  ),
].filter((path, index, all) => all.indexOf(path) === index);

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
  if (path.endsWith("ContactPage.tsx")) {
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
