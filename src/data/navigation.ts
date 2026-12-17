import { PAGE_PATHS } from "@/lib/locale";

// The single list of main navigation links, used by every header and footer.
export const navigation = {
  home: { to: PAGE_PATHS.nl.home, label: "Home" },
  overOns: { to: PAGE_PATHS.nl.overOns, label: "Over ons" },
  menu: { to: PAGE_PATHS.nl.menu, label: "Menu" },
  reserveren: { to: PAGE_PATHS.nl.reserveren, label: "Reserveren" },
  contact: { to: PAGE_PATHS.nl.contact, label: "Contact" },
} as const;

export const navigationItems = Object.values(navigation);
