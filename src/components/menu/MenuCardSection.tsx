import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

import type { MenuCard } from "@/data/menu";

import { MenuItemRow } from "./MenuItemRow";

/** One menu card: its title, notes, optional PDF link and an accordion item per category. */
export function MenuCardSection({ card }: { card: MenuCard }) {
  return (
    <section id={card.id} aria-labelledby={`${card.id}-title`} className="scroll-mt-[150px]">
      <div className="text-center">
        <h2 id={`${card.id}-title`} className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold leading-[1.08] text-heritage-ink">
          {card.title}
        </h2>
        <span aria-hidden="true" className="mx-auto mt-6 block h-px w-20 bg-heritage-gold" />
        {card.serviceNote ? <p className="mt-6 text-base italic text-heritage-ink">{card.serviceNote}</p> : null}
        {card.document.href ? (
          <a href={card.document.href} target="_blank" rel="noopener" className="heritage-btn-secondary mt-6">{card.document.label}</a>
        ) : null}
      </div>
      <div className="mt-10 border-t border-heritage-gold/60">
        {card.categories.map((category) => (
          <Accordion.Item key={category.id} value={category.id} id={category.id} className="scroll-mt-[150px] border-b border-heritage-gold/60">
            <Accordion.Header asChild>
              <h3>
                <Accordion.Trigger
                  id={`${category.id}-trigger`}
                  className="group flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-display text-[1.75rem] font-semibold leading-tight text-heritage-ink transition-colors hover:text-heritage-gold-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heritage-gold-ink motion-reduce:transition-none"
                >
                  {category.title}
                  <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-heritage-gold-ink transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none" />
                </Accordion.Trigger>
              </h3>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down motion-reduce:animate-none">
              <div className="pb-8">
                {category.description ? <p className="mb-2 text-base italic leading-7 text-heritage-ink">{category.description}</p> : null}
                <ul className="md:columns-2 md:gap-x-16">
                  {category.items.map((item) => (
                    <MenuItemRow key={item.name} item={item} />
                  ))}
                </ul>
              </div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </div>
    </section>
  );
}
