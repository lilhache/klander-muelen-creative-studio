// The single list of main navigation links, used by every header and footer.
export const navigation = {
  home: { to: "/", label: "Home" },
  overOns: { to: "/over-ons", label: "Over ons" },
  menu: { to: "/menu", label: "Menu" },
  reserveren: { to: "/reserveren", label: "Reserveren" },
  contact: { to: "/contact", label: "Contact" },
} as const;

export const navigationItems = Object.values(navigation);
