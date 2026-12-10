import type { MenuCard } from "@/data/menu";
import { cn } from "@/lib/utils";

interface MenuCategoryNavProps {
  cards: MenuCard[];
  label: string;
  open: string[];
  onSelect: (categoryId: string) => void;
  allLabel: string;
  onToggleAll: () => void;
}

/** Sticky row of category links plus the open-all / close-all button. */
export function MenuCategoryNav({ cards, label, open, onSelect, allLabel, onToggleAll }: MenuCategoryNavProps) {
  return (
    <div className="sticky top-[73px] z-30 border-b border-heritage-gold bg-heritage-paper">
      <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-2 md:px-8">
        <nav aria-label={label} className="min-w-0">
          <ul className="flex gap-2 overflow-x-auto py-1 [scrollbar-width:thin]">
            {cards.map((card, cardIndex) =>
              card.categories.map((category, index) => (
                <li key={category.id} className={cn("shrink-0", cardIndex > 0 && index === 0 && "ml-2 border-l border-heritage-gold pl-4")}>
                  <a
                    href={`#${category.id}`}
                    data-open={open.includes(category.id)}
                    onClick={(event) => {
                      event.preventDefault();
                      onSelect(category.id);
                    }}
                    className="inline-flex min-h-11 items-center rounded-[var(--heritage-button-radius)] border border-heritage-gold/60 px-3 text-sm font-medium whitespace-nowrap text-heritage-ink transition-colors hover:bg-heritage-ink hover:text-heritage-paper focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-heritage-gold-ink data-[open=true]:border-heritage-gold data-[open=true]:bg-heritage-gold motion-reduce:transition-none"
                  >
                    {category.title}
                  </a>
                </li>
              )),
            )}
          </ul>
        </nav>
        <button type="button" onClick={onToggleAll} className="heritage-btn-secondary min-h-11 px-3 py-2 text-xs md:px-5 md:text-sm">
          {allLabel}
        </button>
      </div>
    </div>
  );
}
