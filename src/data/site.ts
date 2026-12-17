// Texts shared by every page. An English version mirrors these keys in site.en.ts.
export const siteContent = {
  name: "Restaurant de Klandermuelen",
  restaurantName: "De Klander Muelen",
  description: "Restaurant De Klander Muelen in Dordrecht",
  header: {
    navigationTitle: "Hoofdnavigatie",
    reserveLabel: "Reserveer",
    openNavigation: "Open navigatie",
    closeNavigation: "Sluit navigatie",
    languageLabel: "Taal",
  },
  social: {
    facebook: "Facebook",
    tripadvisor: "Tripadvisor",
  },
  footer: {
    followTitle: "Volg ons",
    contactTitle: "Contact",
    linksTitle: "Links",
    partnerLabel: "Restaurant ’t Bevertje",
    backToTop: "Naar boven",
    copyright: "© Klandermuelen",
  },
  map: {
    regionLabel: "Kaart met de locatie van De Klander Muelen",
    markerTitle: "De Klander Muelen",
    loadError: "De kaart kan nu niet worden geladen.",
    openInMaps: "Open in Google Maps",
  },
  whatsappMessage: "Hallo, ik wil graag een tafel reserveren bij De Klander Muelen.",
  notFound: {
    title: "Pagina niet gevonden",
    text: "De pagina die u zoekt bestaat niet of is verplaatst.",
    homeLabel: "Naar de homepage",
  },
  error: {
    title: "Deze pagina kon niet worden geladen",
    text: "Er ging iets mis aan onze kant. Probeer het opnieuw of ga terug naar de homepage.",
    retryLabel: "Opnieuw proberen",
    homeLabel: "Naar de homepage",
  },
} as const;
