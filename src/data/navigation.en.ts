import { PAGE_PATHS } from "@/lib/locale";

// English mirror of navigation.ts.
export const navigationEn = {
  home: { to: PAGE_PATHS.en.home, label: "Home" },
  overOns: { to: PAGE_PATHS.en.overOns, label: "About us" },
  menu: { to: PAGE_PATHS.en.menu, label: "Menu" },
  reserveren: { to: PAGE_PATHS.en.reserveren, label: "Reservations" },
  contact: { to: PAGE_PATHS.en.contact, label: "Contact" },
} as const;
