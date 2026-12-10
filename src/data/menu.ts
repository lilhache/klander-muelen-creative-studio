// Page texts for /menu. Dishes, prices and section notes live in src/lib/menu-data.ts.
export const menuContent = {
  meta: {
    title: "Menu | Restaurant de Klandermuelen",
    description:
      "De menukaart van Restaurant de Klandermuelen in Dordrecht: lunch, voorgerechten, hoofdgerechten en sharing is caring.",
  },
  regularTitle: "Menukaart",
  sharingTitle: "Sharing is caring",
  sharingServiceNote: "Alle sharing is caring gerechten zijn tot 21.30 uur te bestellen",
  allergy: {
    title: "Heeft u een voedselallergie?",
    lines: ["Niet alle ingrediënten staan op onze menukaart.", "Heeft u een allergie? Laat het ons weten!"],
  },
} as const;
