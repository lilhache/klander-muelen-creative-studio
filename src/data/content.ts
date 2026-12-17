import type { Locale } from "@/lib/locale";

import { contactContent } from "./contact";
import { contactContentEn } from "./contact.en";
import { homeContent } from "./home";
import { homeContentEn } from "./home.en";
import { siteImages } from "./images";
import { siteImagesEn } from "./images.en";
import { menuCards, menuContent, type MenuCard } from "./menu";
import { menuCardsEn, menuContentEn } from "./menu.en";
import { navigation } from "./navigation";
import { navigationEn } from "./navigation.en";
import { openingHours } from "./opening-hours";
import { openingHoursEn } from "./opening-hours.en";
import { overOnsContent } from "./over-ons";
import { overOnsContentEn } from "./over-ons.en";
import { reserverenContent } from "./reserveren";
import { reserverenContentEn } from "./reserveren.en";
import { siteContent } from "./site";
import { siteContentEn } from "./site.en";

/** The shape of a data file without its Dutch wording, so the English file must have the same keys. */
type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer Item)[]
        ? readonly Widen<Item>[]
        : T extends object
          ? { readonly [Key in keyof T]: Widen<T[Key]> }
          : T;

type SiteImages = Widen<typeof siteImages>;

/** Everything a visitor reads, in one language. Components get it from useContent(). */
export interface Content {
  siteContent: Widen<typeof siteContent>;
  // Page addresses stay exact so links are checked against the existing pages.
  navigation: typeof navigation | typeof navigationEn;
  homeContent: Widen<typeof homeContent>;
  overOnsContent: Widen<typeof overOnsContent>;
  contactContent: Widen<typeof contactContent>;
  reserverenContent: Widen<typeof reserverenContent>;
  menuContent: Widen<typeof menuContent>;
  menuCards: MenuCard[];
  openingHours: typeof openingHours;
  siteImages: SiteImages;
  overOnsImages: SiteImages["overOns"];
  placeholderImages: SiteImages["placeholders"][keyof SiteImages["placeholders"]][];
}

const content: Record<Locale, Content> = {
  nl: {
    siteContent,
    navigation,
    homeContent,
    overOnsContent,
    contactContent,
    reserverenContent,
    menuContent,
    menuCards,
    openingHours,
    siteImages,
    overOnsImages: siteImages.overOns,
    placeholderImages: Object.values(siteImages.placeholders),
  },
  en: {
    siteContent: siteContentEn,
    navigation: navigationEn,
    homeContent: homeContentEn,
    overOnsContent: overOnsContentEn,
    contactContent: contactContentEn,
    reserverenContent: reserverenContentEn,
    menuContent: menuContentEn,
    menuCards: menuCardsEn,
    openingHours: openingHoursEn,
    siteImages: siteImagesEn,
    overOnsImages: siteImagesEn.overOns,
    placeholderImages: Object.values(siteImagesEn.placeholders),
  },
};

export function getContent(locale: Locale): Content {
  return content[locale];
}
