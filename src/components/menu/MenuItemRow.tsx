import type { MenuItem } from "@/data/menu";

/** One dish: name and price on a line, its printed description lines below. */
export function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <li className="break-inside-avoid py-3">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
        <h4 className="font-display text-[1.375rem] font-semibold leading-snug text-heritage-ink">{item.name}</h4>
        <p className="font-body text-base font-semibold tabular-nums whitespace-nowrap text-heritage-gold-ink">{item.price}</p>
      </div>
      {item.description?.map((line) => (
        <p key={line} className="mt-1 max-w-[46ch] text-base leading-7 text-heritage-ink">{line}</p>
      ))}
    </li>
  );
}
