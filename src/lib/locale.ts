// The site's languages and the address of every page in each of them.
// Dutch pages live at the root, English pages under /en with the same page names.
export type Locale = "nl" | "en";

export const PAGE_PATHS = {
  nl: { home: "/", overOns: "/over-ons", menu: "/menu", reserveren: "/reserveren", contact: "/contact" },
  en: { home: "/en", overOns: "/en/over-ons", menu: "/en/menu", reserveren: "/en/reserveren", contact: "/en/contact" },
} as const;

export type PageKey = keyof (typeof PAGE_PATHS)["nl"];

const withoutTrailingSlash = (pathname: string) => (pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname);

/** "/en" and everything below it is English; every other address is Dutch. */
export function localeFromPath(pathname: string): Locale {
  const path = withoutTrailingSlash(pathname);
  return path === "/en" || path.startsWith("/en/") ? "en" : "nl";
}

/** Which page an address shows, in either language; unknown addresses count as the home page. */
export function pageKeyFromPath(pathname: string): PageKey {
  const path = withoutTrailingSlash(pathname);
  const pages = PAGE_PATHS[localeFromPath(path)];
  const keys = Object.keys(pages) as PageKey[];
  return keys.find((key) => pages[key] === path) ?? "home";
}

/** The same page in the other language, for the language switch. */
export function alternatePath<L extends Locale>(pathname: string, locale: L): (typeof PAGE_PATHS)[L][PageKey] {
  return PAGE_PATHS[locale][pageKeyFromPath(pathname)];
}
