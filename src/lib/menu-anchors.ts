import type { MenuCard } from "@/data/menu";

/** Extra anchors that open several categories at once, e.g. /menu#hoofdgerechten. Keys are URL parts, not copy. */
export const MENU_ANCHOR_GROUPS: Record<string, string[]> = {
  hoofdgerechten: ["hoofdgerecht-vlees", "hoofdgerecht-vis", "hoofdgerecht-vega"],
};

export interface MenuAnchorTarget {
  /** id of the element to scroll to. */
  target: string;
  /** Category ids that must be open. */
  open: string[];
}

/** What a URL anchor on /menu points at: a category, a group of categories or a whole card. Null when unknown. */
export function resolveMenuAnchor(hash: string, cards: MenuCard[]): MenuAnchorTarget | null {
  let key = hash.replace(/^#/, "");
  try {
    key = decodeURIComponent(key);
  } catch {
    return null;
  }
  key = key.toLowerCase();
  if (!key) return null;

  const categoryIds = cards.flatMap((card) => card.categories.map((category) => category.id));
  if (categoryIds.includes(key)) return { target: key, open: [key] };

  const group = MENU_ANCHOR_GROUPS[key]?.filter((id) => categoryIds.includes(id));
  const first = group?.[0];
  if (group && first) return { target: first, open: group };

  if (cards.some((card) => card.id === key)) return { target: key, open: [] };
  return null;
}

/** Open categories after adding some, without duplicates and keeping what was already open. */
export function openCategories(current: string[], add: string[]): string[] {
  return [...current, ...add.filter((id) => !current.includes(id))];
}

/** The master button: closes everything when every category is open, otherwise opens everything. */
export function toggleAllCategories(current: string[], all: string[]): string[] {
  return all.every((id) => current.includes(id)) ? [] : [...all];
}
