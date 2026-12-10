import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { navigation } from "@/data/navigation";
import { siteContent } from "@/data/site";
import { LOGO } from "@/lib/site-links";
import { cn } from "@/lib/utils";

const plainLinks = [navigation.home, navigation.overOns, navigation.menu] as const;
const linkClass =
  "inline-flex min-h-11 items-center px-3 font-body text-sm font-medium uppercase tracking-[0.04em] text-heritage-ink underline-offset-[6px] transition-colors hover:text-heritage-gold-ink hover:underline hover:decoration-heritage-gold aria-[current=page]:text-heritage-gold-ink aria-[current=page]:underline aria-[current=page]:decoration-heritage-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heritage-gold-ink";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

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

  const Icon = open ? X : Menu;
  return (
    <header className="sticky top-0 z-40 border-b border-heritage-gold bg-heritage-paper font-body text-heritage-ink">
      <div className="mx-auto flex min-h-[72px] max-w-[1240px] items-center justify-between gap-4 px-5 md:px-8">
        <Link to="/" rel="home" title={siteContent.name} className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-heritage-gold-ink">
          <img src={LOGO.src} width={LOGO.width} height={LOGO.height} alt={siteContent.name} className="h-14 w-auto" />
        </Link>
        <button
          ref={trigger}
          type="button"
          aria-label={open ? siteContent.header.closeNavigation : siteContent.header.openNavigation}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
          className="inline-flex size-11 items-center justify-center rounded-[var(--heritage-button-radius)] text-heritage-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heritage-gold-ink min-[900px]:hidden"
        >
          <Icon aria-hidden="true" className="size-6" />
        </button>
        <nav
          id="site-navigation"
          aria-label={siteContent.header.navigationTitle}
          className={cn(
            "max-[899px]:absolute max-[899px]:inset-x-0 max-[899px]:top-full max-[899px]:border-b max-[899px]:border-heritage-gold max-[899px]:bg-heritage-paper max-[899px]:px-5 max-[899px]:py-4",
            open ? "max-[899px]:block" : "max-[899px]:hidden",
          )}
        >
          <ul className="flex flex-col gap-1 min-[900px]:flex-row min-[900px]:items-center min-[900px]:gap-2">
            {plainLinks.map((item) => (
              <li key={item.to}>
                <Link to={item.to} activeOptions={{ exact: true }} onClick={() => setOpen(false)} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="max-[899px]:mt-2">
              <Link to={navigation.reserveren.to} onClick={() => setOpen(false)} className="heritage-btn-primary max-[899px]:w-full">
                {navigation.reserveren.label}
              </Link>
            </li>
            <li className="max-[899px]:mt-2">
              <Link to={navigation.contact.to} onClick={() => setOpen(false)} className="heritage-btn-secondary max-[899px]:w-full">
                {navigation.contact.label}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
