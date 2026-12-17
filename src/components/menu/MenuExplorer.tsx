import * as Accordion from "@radix-ui/react-accordion";
import { useCallback, useEffect, useMemo, useState } from "react";

import { SectionHeading } from "@/components/site/SectionHeading";
import { menuReader } from "@/data/menu";
import { openCategories, resolveMenuAnchor, toggleAllCategories } from "@/lib/menu-anchors";

import { MenuCardSection } from "./MenuCardSection";
import { MenuCategoryNav } from "./MenuCategoryNav";
import { useContent } from "@/hooks/useContent";

/** Scrolls to an element once the accordion has laid out, smoothly unless the visitor prefers reduced motion. */
function scrollToElement(id: string, focusTrigger: boolean) {
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById(id)?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
      if (focusTrigger) document.getElementById(`${id}-trigger`)?.focus({ preventScroll: true });
    });
  });
}

/** The interactive menu: category row, master button and one accordion over both cards. */
export function MenuExplorer() {
  const { menuContent, menuCards } = useContent();
  const allIds = useMemo(() => menuCards.flatMap((card) => card.categories.map((category) => category.id)), [menuCards]);
  const [open, setOpen] = useState<string[]>(() => allIds.slice(0, 1));

  const goTo = useCallback((hash: string, focusTrigger: boolean) => {
    const anchor = resolveMenuAnchor(hash, menuCards);
    if (!anchor) return;
    setOpen((current) => openCategories(current, anchor.open));
    scrollToElement(anchor.target, focusTrigger);
  }, [menuCards]);

  // Anchor links: /menu#salades on arrival and in-page links afterwards.
  useEffect(() => {
    const onHash = () => goTo(window.location.hash, false);
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [goTo]);

  const select = (categoryId: string) => {
    window.history.replaceState(window.history.state, "", `#${categoryId}`);
    goTo(categoryId, true);
  };

  const allOpen = allIds.every((id) => open.includes(id));
  return (
    <main className="pb-24">
      <div className="px-5 pb-12 pt-16 md:px-8 md:pt-24">
        <SectionHeading as="h1" eyebrow={menuContent.hero.secondary} title={menuContent.hero.primary} animateRule />
      </div>
      <MenuCategoryNav
        cards={menuCards}
        label={menuContent.categoryNavLabel}
        open={open}
        onSelect={select}
        allLabel={allOpen ? menuContent.closeAllLabel : menuContent.openAllLabel}
        onToggleAll={() => setOpen((current) => toggleAllCategories(current, allIds))}
      />
      <Accordion.Root type="multiple" value={open} onValueChange={setOpen} className="mx-auto max-w-[1040px] space-y-24 px-5 pt-16 md:px-8">
        {menuCards.map((card) => (
          <MenuCardSection key={card.id} card={card} />
        ))}
      </Accordion.Root>
      <aside className="mx-auto mt-20 max-w-[720px] px-5 text-center md:px-8">
        <div className="border border-heritage-gold px-6 py-8">
          <h2 className="heritage-eyebrow text-heritage-gold-ink">{menuContent.allergy.title}</h2>
          {menuContent.allergy.lines.map((line) => (
            <p key={line} className="mt-3 text-lg leading-8 text-heritage-ink">{line}</p>
          ))}
        </div>
        <div id="pdf" className="mt-16 scroll-mt-[150px]">
          <h2 className="font-display text-[2rem] font-semibold leading-tight text-heritage-ink">{menuContent.reader.title}</h2>
          <p className="mt-3 text-lg leading-8 text-heritage-ink">{menuContent.reader.text}</p>
          <a href={menuReader.href} target="_blank" rel="noopener" className="heritage-btn-primary mt-6">
            {menuContent.reader.label}
            <span className="sr-only">{" "}{menuContent.reader.newTabHint}</span>
          </a>
        </div>
      </aside>
    </main>
  );
}
