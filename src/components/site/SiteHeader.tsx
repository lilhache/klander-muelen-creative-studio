import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { LOGO } from "@/lib/site-links";
import { cn } from "@/lib/utils";
import { useContent } from "@/hooks/useContent";

import { LanguageSwitch } from "./LanguageSwitch";

// "clear" is the see-through state over a page's opening photo; every other state is the solid paper bar.
const linkClass =
  "inline-flex min-h-11 items-center px-3 font-body text-sm font-medium uppercase tracking-[0.04em] text-heritage-ink underline-offset-[6px] transition-colors hover:text-heritage-gold-ink hover:underline hover:decoration-heritage-gold aria-[current=page]:text-heritage-gold-ink aria-[current=page]:underline aria-[current=page]:decoration-heritage-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heritage-gold-ink group-data-[clear=true]/header:text-heritage-paper group-data-[clear=true]/header:hover:text-heritage-gold group-data-[clear=true]/header:focus-visible:outline-heritage-gold motion-reduce:transition-none";

type SiteHeaderProps = {
  /** Lies over the page's opening photo: see-through at the top, solid once the visitor scrolls. */
  overlay?: boolean;
};

export function SiteHeader({ overlay = false }: SiteHeaderProps) {
  const { siteContent, navigation, siteImages } = useContent();
  const links = [navigation.menu, navigation.overOns, navigation.contact] as const;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  const clear = overlay && !scrolled && !open;
  const Icon = open ? X : Menu;
  return (
    <header
      data-clear={clear}
      className={cn(
        "group/header top-0 z-40 border-b font-body transition-[background-color,border-color,box-shadow] duration-200 motion-reduce:transition-none",
        overlay ? "fixed inset-x-0" : "sticky",
        clear
          ? "border-transparent bg-linear-to-b from-heritage-contrast/75 to-transparent text-heritage-paper"
          : "border-heritage-gold bg-heritage-paper text-heritage-ink",
        scrolled && "shadow-heritage-header",
      )}
    >
      <div className="mx-auto flex min-h-[72px] max-w-[1240px] items-center justify-between gap-4 px-5 md:px-8">
        <Link to={navigation.home.to} rel="home" title={siteContent.name} className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-heritage-gold-ink group-data-[clear=true]/header:focus-visible:outline-heritage-gold">
          <img src={LOGO.src} width={LOGO.width} height={LOGO.height} alt={clear ? "" : siteContent.name} className={cn("h-14 w-auto", clear && "hidden")} />
          <img
            src={siteImages.logos.light.src}
            width={siteImages.logos.light.width}
            height={siteImages.logos.light.height}
            alt={clear ? siteContent.name : ""}
            className={cn("h-14 w-auto", !clear && "hidden")}
          />
        </Link>
        {/* Phones: the language choice sits just left of the menu button, which must stay directly before the nav. */}
        <div className="-mr-3 ml-auto min-[900px]:hidden">
          <LanguageSwitch />
        </div>
        <button
          ref={trigger}
          type="button"
          aria-label={open ? siteContent.header.closeNavigation : siteContent.header.openNavigation}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
          className="inline-flex size-11 items-center justify-center rounded-[var(--heritage-button-radius)] text-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heritage-gold-ink group-data-[clear=true]/header:focus-visible:outline-heritage-gold min-[900px]:hidden"
        >
          <Icon aria-hidden="true" className="size-6" />
        </button>
        <nav
          id="site-navigation"
          aria-label={siteContent.header.navigationTitle}
          className={cn(
            "max-[899px]:absolute max-[899px]:inset-x-0 max-[899px]:top-full max-[899px]:border-b max-[899px]:border-heritage-gold max-[899px]:bg-heritage-paper max-[899px]:px-5 max-[899px]:py-4 max-[899px]:shadow-heritage-header",
            open ? "max-[899px]:block" : "max-[899px]:hidden",
          )}
        >
          <ul className="flex flex-col gap-1 min-[900px]:flex-row min-[900px]:items-center min-[900px]:gap-2">
            {links.map((item) => (
              <li key={item.to}>
                <Link to={item.to} activeOptions={{ exact: true }} onClick={() => setOpen(false)} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="max-[899px]:hidden min-[900px]:ml-1">
              <LanguageSwitch />
            </li>
            <li className="max-[899px]:mt-2 min-[900px]:ml-2">
              <Link to={navigation.reserveren.to} onClick={() => setOpen(false)} className="heritage-btn-primary max-[899px]:w-full">
                {siteContent.header.reserveLabel}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
