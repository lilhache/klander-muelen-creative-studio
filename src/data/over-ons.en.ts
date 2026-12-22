// English mirror of over-ons.ts.
export const overOnsContentEn = {
  meta: {
    title: "About us",
    description: "Discover De Klander Muelen in Dordrecht: our story, delicious dishes and a unique location.",
  },
  hero: {
    secondary: "We are open",
    primary: "De Klander Muelen",
    tagline: "The taste of Dordrecht",
  },
  story: {
    secondary: "Discover",
    primary: "Our story",
    text: "De Klander Muelen has been welcoming guests since 1976 and is housed in a seventeenth-century national monument. After 43 years, Han Elzerman decided to hand over the reins to Bianca, Linsey and Kenneth.",
    linkLabel: "Read more",
  },
  dishesBanner: {
    secondary: "Delicious",
    primary: "Dishes",
  },
  menu: {
    secondary: "Discover",
    primary: "Menu",
    text: "If you enjoy delicious food and relaxing over drinks in good company, De Klander Muelen is the perfect place to visit. This characterful restaurant offers a welcoming atmosphere, excellent flavours and a varied menu to suit different tastes.",
    linkLabel: "View the full menu",
  },
  owners: {
    secondary: "The owners",
    primary: "Bianca, Linsey and Kenneth",
    text: "After 43 years, Han Elzerman handed De Klander Muelen over to Bianca, Linsey and Kenneth. Together with their team, they carry on the restaurant’s tradition of hospitality.",
  },
  timeline: {
    secondary: "Through the centuries",
    primary: "Our history",
    // Shown beside milestones the owner still has to confirm; remove once every item is confirmed.
    pendingLabel: "[POR CONFIRMAR]",
    items: [
      {
        year: "1646",
        title: "The gable stone",
        text: "Set into the façade is a stone inscribed ‘In de Klander Muelen 1646’. It shows a klandermolen, or calender mill: a stone-laden box on rollers that gave Dordrecht cloth its sheen. The Dutch word klanderen means ‘to make glossy’.",
        confirmed: true,
      },
      {
        year: "Late 17th century",
        title: "From workshop to home",
        text: "The calender mill closes and the building is converted into a home. In the nineteenth century, dozens of people live here under one roof.",
        confirmed: false,
      },
      {
        year: "1966",
        title: "National monument",
        text: "The corner building on Statenplein, with its Dordrecht-style façade, is entered in the national register of monuments.",
        confirmed: true,
      },
      {
        year: "1976",
        title: "The tavern opens",
        text: "Han Elzerman opens the tavern In de Klander Muelen. For more than forty years, he was the familiar face of the restaurant.",
        confirmed: true,
      },
      {
        year: "2019",
        title: "A new generation",
        text: "After 43 years, Han Elzerman hands over the reins to Bianca, Linsey and Kenneth, who also run restaurant ’t Bevertje.",
        confirmed: true,
      },
      {
        year: "2024",
        title: "Linsey and Kenneth",
        text: "Bianca says farewell; Linsey and Kenneth continue De Klander Muelen together.",
        confirmed: false,
      },
    ],
  },
  quote: {
    text: "A rich history, a warm welcome and a table waiting for you.",
    caption: "De Klander Muelen · Statenplein, Dordrecht",
  },
  locationBanner: {
    secondary: "Atmospheric",
    primary: "Dining",
  },
  location: {
    secondary: "Unique",
    primary: "Location",
    text: "Our restaurant is centrally located on Statenplein, in a listed building. The building’s traditional atmosphere and distinctive character carry through into the restaurant. Alongside the setting and the food, the hospitality of our staff makes for a memorable dining experience.",
    galleryLabel: "Photos of De Klander Muelen",
  },
} as const;
