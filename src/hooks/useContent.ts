import { useLocation } from "@tanstack/react-router";

import { getContent, type Content } from "@/data/content";
import { localeFromPath, type Locale } from "@/lib/locale";

/** The language of the page being shown, read from its address ("/en/..." is English). */
export function useLocale(): Locale {
  return useLocation({ select: (location) => localeFromPath(location.pathname) });
}

/** All texts, navigation links and image descriptions in the language of the current page. */
export function useContent(): Content {
  return getContent(useLocale());
}
