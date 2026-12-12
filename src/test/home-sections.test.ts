import { describe, expect, it } from "vitest";

import { homeContent } from "@/data/home";

describe("home side dots", () => {
  it("offers one dot per home section, in page order", () => {
    expect(homeContent.sectionNav.items.map((item) => `${item.id}:${item.label}`)).toEqual([
      "welkom:Welkom",
      "reserveren:Reserveren",
      "locatie:Locatie",
    ]);
  });
});
