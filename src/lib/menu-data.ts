// Compatibility layer for the current /menu page: the dishes live in src/data/menu.ts.
// It reshapes the categories into the two printed columns the page lays out.
import { getMenuCard, type MenuCard, type MenuItem } from "@/data/menu";

export type MenuItemData = MenuItem;

export interface MenuSectionData {
  title: string;
  note?: string;
  items: MenuItemData[];
}

export type MenuColumnsData = [MenuSectionData[], MenuSectionData[]];

/** Number of categories in the left column of each card, as on the printed cards. */
const LEFT_COLUMN_SIZE: Record<MenuCard["id"], number> = { menukaart: 5, sharing: 4 };

function toColumns(id: MenuCard["id"]): MenuColumnsData {
  const sections = getMenuCard(id).categories.map(
    (category): MenuSectionData => ({
      title: category.title,
      ...(category.description ? { note: category.description } : {}),
      items: category.items,
    }),
  );
  const split = LEFT_COLUMN_SIZE[id];
  return [sections.slice(0, split), sections.slice(split)];
}

export const regularMenuColumns: MenuColumnsData = toColumns("menukaart");
export const sharingMenuColumns: MenuColumnsData = toColumns("sharing");
