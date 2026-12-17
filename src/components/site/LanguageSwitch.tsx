import { Link, useLocation } from "@tanstack/react-router";

import { languages } from "@/data/languages";
import { useContent, useLocale } from "@/hooks/useContent";
import { alternatePath, type Locale } from "@/lib/locale";
import { cn } from "@/lib/utils";

const locales: Locale[] = ["nl", "en"];
const itemClass =
  "inline-flex min-h-11 min-w-9 items-center justify-center px-1.5 font-body text-sm font-medium uppercase tracking-[0.04em]";

/** NL / EN choice in the header: the current language is marked, the other one opens the same page in that language. */
export function LanguageSwitch() {
  const { siteContent } = useContent();
  const current = useLocale();
  const pathname = useLocation({ select: (location) => location.pathname });

  return (
    <ul data-language-switch aria-label={siteContent.header.languageLabel} className="flex items-center">
      {locales.map((locale, index) => (
        <li key={locale} className={cn("flex items-center", index > 0 && "before:h-4 before:w-px before:bg-heritage-gold before:content-['']")}>
          {locale === current ? (
            <span
              lang={locale}
              aria-current="true"
              aria-label={languages[locale].name}
              className={cn(itemClass, "text-heritage-gold-ink underline decoration-heritage-gold underline-offset-[6px] group-data-[clear=true]/header:text-heritage-gold")}
            >
              {languages[locale].code}
            </span>
          ) : (
            <Link
              to={alternatePath(pathname, locale)}
              lang={locale}
              hrefLang={locale}
              aria-label={languages[locale].name}
              className={cn(
                itemClass,
                "text-heritage-ink underline-offset-[6px] transition-colors hover:text-heritage-gold-ink hover:underline hover:decoration-heritage-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heritage-gold-ink group-data-[clear=true]/header:text-heritage-paper group-data-[clear=true]/header:hover:text-heritage-gold group-data-[clear=true]/header:focus-visible:outline-heritage-gold motion-reduce:transition-none",
              )}
            >
              {languages[locale].code}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
