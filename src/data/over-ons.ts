// Texts of the Over ons page. An English version mirrors these keys in over-ons.en.ts.
// Photo paths and their alt texts live in src/data/images.ts.
export const overOnsContent = {
  meta: {
    title: "Over ons",
    description: "Genieten in Dordrecht bij De Klander Muelen: ons verhaal, heerlijke gerechten en een unieke locatie.",
  },
  hero: {
    secondary: "We zijn open",
    primary: "De Klander Muelen",
    tagline: "genieten in Dordrecht",
  },
  story: {
    secondary: "Ontdek",
    primary: "Ons verhaal",
    text: "De Klander Muelen bestaat al sinds 1976 en is gevestigd in een 17de-eeuws rijksmonument. Na 43 jaar heeft Han Elzerman besloten het stokje over te dragen aan Bianca, Linsey en Kenneth.",
    linkLabel: "Lees meer",
  },
  dishesBanner: {
    secondary: "Heerlijke",
    primary: "Gerechten",
  },
  menu: {
    secondary: "Ontdek",
    primary: "Menu",
    text: "Voor iedereen die net als wij enorm kan genieten van heerlijk eten en gezellig borrelen, is De Klander Muelen als karakteristiek restaurant de place to be. Ervaar onze optimale smaakbeleving en ontdek onze gevarieerde en toegankelijke menukaart.",
    linkLabel: "Bekijk de volledige menukaart",
  },
  owners: {
    secondary: "De eigenaren",
    primary: "Bianca, Linsey en Kenneth",
    text: "Na 43 jaar droeg Han Elzerman De Klander Muelen over aan Bianca, Linsey en Kenneth. Samen met hun team zetten zij de gastvrije traditie van het restaurant voort.",
  },
  timeline: {
    secondary: "Door de eeuwen heen",
    primary: "Onze geschiedenis",
    // Shown beside milestones the owner still has to confirm; remove once every item is confirmed.
    pendingLabel: "[POR CONFIRMAR]",
    items: [
      {
        year: "1646",
        title: "De gevelsteen",
        text: "In de gevel zit een steen met het opschrift ‘In de Klander Muelen 1646’. Hij toont een klandermolen: een met steen beladen bak op rollen, waarmee Dordts laken werd geglansd. Klanderen betekent ‘glanzend maken’.",
        confirmed: true,
      },
      {
        year: "Eind 17e eeuw",
        title: "Van werkplaats tot woonhuis",
        text: "De klandermolen wordt gesloten en het pand wordt als woonhuis ingericht. In de negentiende eeuw wonen er tientallen mensen onder één dak.",
        confirmed: false,
      },
      {
        year: "1966",
        title: "Rijksmonument",
        text: "Het hoekpand aan het Statenplein, met zijn gevel van het Dordtse type, wordt ingeschreven in het rijksmonumentenregister.",
        confirmed: true,
      },
      {
        year: "1976",
        title: "De taveerne opent",
        text: "Han Elzerman opent taveerne In de Klander Muelen. Ruim veertig jaar lang is hij het gezicht van de zaak.",
        confirmed: true,
      },
      {
        year: "2019",
        title: "Een nieuwe generatie",
        text: "Na 43 jaar draagt Han Elzerman het stokje over aan Bianca, Linsey en Kenneth, die ook restaurant ’t Bevertje runnen.",
        confirmed: true,
      },
      {
        year: "2024",
        title: "Linsey en Kenneth",
        text: "Bianca neemt afscheid; Linsey en Kenneth zetten De Klander Muelen samen voort.",
        confirmed: false,
      },
    ],
  },
  quote: {
    text: "Een pand met een rijk verleden, een tafel voor vandaag.",
    caption: "De Klander Muelen · Statenplein, Dordrecht",
  },
  locationBanner: {
    secondary: "Sfeervol",
    primary: "Genieten",
  },
  location: {
    secondary: "Unieke",
    primary: "Locatie",
    text: "Ons restaurant ligt centraal aan het Statenplein, in een monumentaal pand. De ouderwetse, karakteristieke sfeer van het pand is doorgevoerd in het restaurant. Naast de uitstraling en het eten zorgt de gastvrijheid van het personeel voor een bijzondere ervaring.",
    galleryLabel: "Foto’s van De Klander Muelen",
  },
} as const;
