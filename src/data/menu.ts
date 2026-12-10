// Everything a visitor reads on /menu: page texts, both 2026 menu cards with every dish and price,
// and the allergy note. An English version mirrors these keys in menu.en.ts.
// Source: the owner's PDFs named in menuDocuments below; change a dish or price only from a new PDF.

export interface MenuItem {
  name: string;
  /** As printed on the card, e.g. "€9.95", "v.a. €12.95" or "p.p. €35.00". */
  price: string;
  /** One entry per printed line: ingredients, options and supplements. */
  description?: string[];
}

export interface MenuCategory {
  /** Stable key for anchors and links; unique across both cards and the same in every language. */
  id: string;
  title: string;
  /** Note printed under the category title, such as serving hours. */
  description?: string;
  /** Photo path for the category; none assigned yet. */
  image?: string;
  items: MenuItem[];
}

export interface MenuDocument {
  /** File name of the official PDF supplied by the owner. */
  fileName: string;
  /** Public address of the PDF once it is uploaded; null until then, so no download link is shown. */
  href: string | null;
  /** Text of the download link. */
  label: string;
}

export interface MenuCard {
  id: "menukaart" | "sharing";
  title: string;
  /** Note that applies to the whole card. */
  serviceNote?: string;
  document: MenuDocument;
  categories: MenuCategory[];
}

const regularTitle = "Menukaart";
const sharingTitle = "Sharing is caring";
const sharingServiceNote = "Alle sharing is caring gerechten zijn tot 21.30 uur te bestellen";

export const menuContent = {
  meta: {
    title: "Menu | Restaurant de Klandermuelen",
    description:
      "De menukaart van Restaurant de Klandermuelen in Dordrecht: lunch, voorgerechten, hoofdgerechten en sharing is caring.",
  },
  hero: { secondary: "Ontdek", primary: "Menu" },
  categoryNavLabel: "Categorieën",
  openAllLabel: "Alles openen",
  closeAllLabel: "Alles sluiten",
  reader: {
    title: "De originele menukaarten",
    text: "Bekijk beide kaarten zoals ze bij ons op tafel liggen.",
    label: "Bekijk beide menukaarten (pdf)",
    newTabHint: "opent in een nieuw tabblad",
  },
  regularTitle,
  sharingTitle,
  sharingServiceNote,
  allergy: {
    title: "Heeft u een voedselallergie?",
    lines: ["Niet alle ingrediënten staan op onze menukaart.", "Heeft u een allergie? Laat het ons weten!"],
  },
} as const;

// Official 2026 PDFs, stored in public/menukaarten. Replace the files there when the owner sends new cards.
export const menuDocuments = {
  menukaart: {
    fileName: "Menukaart_Restaurant_Klander_Muelen_2026.pdf",
    href: "/menukaarten/Menukaart_Restaurant_Klander_Muelen_2026.pdf",
    label: "Download de menukaart (pdf)",
  },
  sharing: {
    fileName: "13_A3_Kaart_2026_Sharing_Is_Caring.pdf",
    href: "/menukaarten/13_A3_Kaart_2026_Sharing_Is_Caring.pdf",
    label: "Download de Sharing is caring-kaart (pdf)",
  },
} satisfies Record<MenuCard["id"], MenuDocument>;

// Both official cards in one PDF, one after the other; opens in the browser's PDF reader.
// Rebuild this file whenever either card above is replaced.
export const menuReader = {
  fileName: "Klander_Muelen_Menukaarten_2026.pdf",
  href: "/menukaarten/Klander_Muelen_Menukaarten_2026.pdf",
} as const;

export const menuCards: MenuCard[] = [
  {
    id: "menukaart",
    title: regularTitle,
    document: menuDocuments.menukaart,
    categories: [
      {
        id: "lunchgerechten",
        title: "Lunchgerechten",
        description: "Alle lunchgerechten zijn van 11.30 uur tot 17.00 uur te bestellen",
        items: [
          {
            name: "Pannenkoek naturel",
            price: "€9.95",
            description: [
              "Extra toevoeging: ham, kaas of spek +€1.00 p/stuk",
            ],
          },
          {
            name: "Landbrood tosti XL",
            price: "€11.50",
            description: [
              "Ham, kaas (ook vegetarisch te bestellen)",
              "Saus: mayonaise, curry, ketchup of chilisaus +€0.50 p/stuk",
            ],
          },
          {
            name: "Landbrood tosti chorizo XL",
            price: "€12.50",
            description: [
              "Chorizo, kaas & kruidenkaas",
              "Saus: mayonaise, curry, ketchup of chilisaus +€0.50 p/stuk",
            ],
          },
          {
            name: "Uitsmijter",
            price: "€12.95",
            description: [
              "Extra toevoeging: ham, kaas of spek +€1.00 p/stuk",
              "Extra toevoeging zalm +€3.00",
            ],
          },
          {
            name: "Omelet",
            price: "€12.95",
            description: [
              "Extra toevoeging: ham, kaas of spek +€1.00 p/stuk",
              "Extra toevoeging zalm +€2.00",
            ],
          },
          {
            name: "Eggs Norwegian",
            price: "v.a. €12.95",
            description: [
              "Vegetarisch €12.95",
              "Beenham €15,95",
              "Zalm €15,95",
            ],
          },
          {
            name: "2 kroketten met brood",
            price: "€14.25",
            description: [
              "Rundvleeskroketten",
            ],
          },
          {
            name: "Twaalfuurtje",
            price: "€16.25",
            description: [
              "Boterham kroket, boterham carpaccio & tomatensoep",
            ],
          },
          {
            name: "Uitsmijter carpaccio",
            price: "€18.50",
            description: [
              "Dungesneden rundermuis, 3 eieren, truffelmayonaise, spekjes, pijnboompitten & parmezaanse kaas",
            ],
          },
        ],
      },
      {
        id: "broodjes",
        title: "Broodjes",
        items: [
          {
            name: "Broodje pikante kip",
            price: "€15.95",
            description: [
              "Ui, paprika, bosui, Spaanse peper & chilisaus",
            ],
          },
          {
            name: "Broodje carpaccio",
            price: "€16.25",
            description: [
              "Dun gesneden rundermuis, rucola, spekjes, zongedroogde tomaat, pijnboompitten, truffelmayonaise & parmezaanse kaas",
            ],
          },
          {
            name: "Broodje tonijnsalade",
            price: "€16.75",
            description: [
              "Huisgemaakte tonijnsalade & tuna tataki",
            ],
          },
          {
            name: "Broodje warm vlees",
            price: "€16.75",
            description: [
              "Fricandeau, paprika, ui, champignon & curry roomsaus",
            ],
          },
          {
            name: "Broodje Philly cheese",
            price: "€19.95",
            description: [
              "Diamanthaas, friet, ui, paprika & kaassaus",
            ],
          },
        ],
      },
      {
        id: "open-sandwiches",
        title: "Open Sandwiches",
        items: [
          {
            name: "Landbrood brie",
            price: "€15.25",
            description: [
              "Brie, walnoten & honing",
            ],
          },
          {
            name: "Landbrood geitenkaas",
            price: "€15.25",
            description: [
              "Geitenkaas, bietenhummes, walnoten & geroosterde groente",
            ],
          },
          {
            name: "Landbrood clubsandwich",
            price: "€17.50",
            description: [
              "Gegrilde kip, avocado spread, spek, tomaat, zoetzure groente & srirachamayonaise",
            ],
          },
          {
            name: "Landbrood steak sandwich",
            price: "€19.75",
            description: [
              "Getrancheerde bavette, truffelmayonaise, rucola, tomaat & parmezaanse kaas",
            ],
          },
          {
            name: "Landbrood schrimp",
            price: "€19.75",
            description: [
              "Gemarineerde gepeelde gamba's, avocado-spread, geroosterde paprika & bruschetta",
            ],
          },
        ],
      },
      {
        id: "voorgerechten",
        title: "Voorgerechten",
        description: "Alle voorgerechten zijn van 11.30 uur tot 21.30 uur te bestellen",
        items: [
          {
            name: "Tomatensoep",
            price: "€9.95",
            description: [
              "Crème fraîche, peterselie en breekbrood",
            ],
          },
          {
            name: "Broodplankje",
            price: "€10.75",
            description: [
              "Breekbrood met 3 smeersels",
            ],
          },
          {
            name: "Bruschetta",
            price: "€11.75",
            description: [
              "Canapé, tomaat, ui, basilicum & knoflook",
            ],
          },
          {
            name: "Vegetarisch drieluik",
            price: "€14.50",
            description: [
              "Burrata, tomatensoep & een loempia",
            ],
          },
          {
            name: "Loempia's",
            price: "€14.50",
            description: [
              "Munt, kropsla & chili dip",
            ],
          },
          {
            name: "Carpaccio",
            price: "€14.95",
            description: [
              "Dun gesneden rundermuis, rucola, spekjes, zongedroogde tomaat, pijnboompitten, truffelmayonaise & parmezaanse kaas",
            ],
          },
          {
            name: "Beef tataki",
            price: "€16.95",
            description: [
              "Diamanthaas, teriyakisaus, zoetzure groente, truffelmayonaise & furikake",
            ],
          },
          {
            name: "Gamba's chiliroom",
            price: "€17.95",
            description: [
              "6 stuks gepeelde gamba's in romige chilisaus",
            ],
          },
          {
            name: "Visplateau",
            price: "€17.95",
            description: [
              "Zalm, tonijn, gepeelde gamba's, zoetzure groente & kerriemayonaise",
            ],
          },
        ],
      },
      {
        id: "salades",
        title: "Salades",
        description: "Alle salades zijn van 11.30 uur tot 21.30 uur te bestellen en worden geserveerd met brood of friet",
        items: [
          {
            name: "Geitenkaas salade",
            price: "€19.50",
            description: [
              "Gemengde sla, warme geitenkaas, spekjes, zoetzure groenten, olijven, tomaat, honing & walnoten (ook vegetarisch te bestellen)",
            ],
          },
          {
            name: "Caesar salade met kip",
            price: "€19.95",
            description: [
              "Romaine sla, spek, zoetzure groenten, ansjovis, tomaat, ei, krokante kip & caesar dressing",
              "Extra optie: gamba's +€6.00",
            ],
          },
          {
            name: "Carpaccio salade",
            price: "€21.50",
            description: [
              "Dun gesneden rundermuis, truffelmayonaise, pijnboompitten, zoetzure groenten, spekjes & parmezaanse kaas",
            ],
          },
          {
            name: "Zee salade deluxe",
            price: "€25.50",
            description: [
              "Gemengde sla, zalm, tonijn, gamba's, zoetzure groente & miso mayonaise",
            ],
          },
        ],
      },
      {
        id: "hoofdgerecht-vlees",
        title: "Hoofdgerecht Vlees",
        description: "Alle hoofdgerechten zijn van 11.30 uur tot 21.30 uur te bestellen en worden geserveerd met friet en mayonaise (m.u.v flamkuchen rijst & pastagerechten)",
        items: [
          {
            name: "Chicken poké bowl",
            price: "€22.75",
            description: [
              "Sushirijst, crispy chicken pops, wakame, sojabonen, zoetzure groenten, sojasaus & srirachamayonaise",
            ],
          },
          {
            name: "Patatje stoofvlees",
            price: "€23.95",
            description: [
              "Stoofvlees, friet, mayonaise & zoetzure groenten",
            ],
          },
          {
            name: "Half kippetje Klander",
            price: "€24.50",
            description: [
              "Halve kip, friet, appelmoes, sla & mayonaise",
            ],
          },
          {
            name: "Saté van rund",
            price: "€25.50",
            description: [
              "Tomasu, pindasaus, kroepoek & atjar",
            ],
          },
          {
            name: "Spareribs",
            price: "€25.50",
            description: [
              "Keuze uit: zoet of pittig",
              "Geserveerd met een kleine salade",
            ],
          },
          {
            name: "Dubble smash burger (200 gram)",
            price: "€25.50",
            description: [
              "Rundvlees, sla, tomaat, ui, augurk, cheddar, bacon, smokey hot cocktailsaus",
              "Extra optie: extra burger +€4.00",
            ],
          },
          {
            name: "Klander schnitzel",
            price: "€25.95",
            description: [
              "Paprika, ui, spek, champignons & champignonroomsaus",
            ],
          },
          {
            name: "Diamanthaas spies",
            price: "€27.95",
            description: [
              "Diamanthaas, chimichurri & geroosterde groente",
              "Extra optie: gamba's +€4.00",
            ],
          },
          {
            name: "Bavette",
            price: "€27.95",
            description: [
              "Bavette, pesto, balsamico, parmezaanse kaas, tomaat, rucola & geroosterde groenten",
            ],
          },
        ],
      },
      {
        id: "hoofdgerecht-vis",
        title: "Hoofdgerecht Vis",
        items: [
          {
            name: "Poké bowl zalm en tonijn",
            price: "€24.95",
            description: [
              "Sushirijst, zalm filet, tuna tataki, wakame, sojabonen, zoetzure groenten, sriracha & sojasaus",
            ],
          },
          {
            name: "Zalmfilet",
            price: "€25.95",
            description: [
              "Zalmfilet met teriyakisaus & dagverse groenten",
            ],
          },
          {
            name: "Gamba's chiliroom",
            price: "€25.95",
            description: [
              "Gepeelde gamba's, geroosterde groenten en chimichurri",
            ],
          },
          {
            name: "Frutti di mare",
            price: "€26.95",
            description: [
              "Pasta gepeelde gamba's en een mix van schelp- en schaaldieren",
            ],
          },
        ],
      },
      {
        id: "hoofdgerecht-vega",
        title: "Hoofdgerecht Vega",
        items: [
          {
            name: "Flammkuchen geitenkaas",
            price: "€17.95",
            description: [
              "Geitenkaas, walnoten, crème fraîche, honing & rucola",
            ],
          },
          {
            name: "Poké bowl falafel",
            price: "€21.75",
            description: [
              "Sushirijst, falafel, wakame, sojabonen, zoetzure groenten, srirachamayonaise & sojasaus",
            ],
          },
          {
            name: "Truffel pasta",
            price: "€23.50",
            description: [
              "Pasta, truffelsaus, burrata, tomaat & rucola",
            ],
          },
        ],
      },
      {
        id: "sauzen",
        title: "Sauzen",
        items: [
          { name: "Jus", price: "€3.95" },
          { name: "Champignon-roomsaus", price: "€3.95" },
          { name: "Pepersaus", price: "€3.95" },
          { name: "Chimichurri", price: "€3.95" },
        ],
      },
      {
        id: "bijgerechten",
        title: "Bijgerechten",
        items: [
          { name: "Portie friet", price: "€4.50" },
          { name: "Bakje salade", price: "€4.50" },
          { name: "Bakje groenten", price: "€5.50" },
          {
            name: "Klanderfriet",
            price: "€11.50",
            description: [
              "Zoete aardappelfriet, sriracha mayonaise, parmezaanse kaas & spekjes",
            ],
          },
          {
            name: "Truffelfriet",
            price: "€9.95",
            description: [
              "Friet, truffel mayonaise & parmezaanse kaas",
            ],
          },
        ],
      },
      {
        id: "kindergerechten",
        title: "Kindergerechten",
        description: "Alle kindergerechten zijn t/m 12 jaar en inclusief kinderijsje + verrassing",
        items: [
          {
            name: "Frietjes met snack",
            price: "€12.95",
            description: [
              "Keuze uit: frikandel, kroket of kipnuggets",
              "Geserveerd met salade, appelmoes & mayonaise",
            ],
          },
          {
            name: "Pasta kip pesto",
            price: "€12.95",
            description: [
              "Pasta, kip & pestosaus",
            ],
          },
          {
            name: "Frietjes met vis",
            price: "€12.95",
            description: [
              "Zalmfilet geserveerd met salade, appelmoes & mayonaise",
            ],
          },
        ],
      },
      {
        id: "nagerechten",
        title: "Nagerechten",
        items: [
          {
            name: "Taartje met sorbetijs",
            price: "€10.95",
            description: [
              "Keuze uit: appeltaart, cheesecake & taartje van de maand geserveerd met vers fruit & slagroom",
            ],
          },
          {
            name: "Crème brûlée",
            price: "€10.95",
            description: [
              "IJs, vers fruit & slagroom",
            ],
          },
          {
            name: "Klander dame blanche",
            price: "€10.95",
            description: [
              "Vanille ijs, caramel- & chocoladesaus",
            ],
          },
          {
            name: "Pornstar martini dessert",
            price: "€10.95",
            description: [
              "Passievrucht pannacotta, pornstar martini ijs & meringue",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "sharing",
    title: sharingTitle,
    serviceNote: sharingServiceNote,
    document: menuDocuments.sharing,
    categories: [
      {
        id: "sharing-is-caring",
        title: "Sharing is caring",
        items: [
          { name: "Olijven", price: "€6.75" },
          {
            name: "Klander broodplankje",
            price: "€10.75",
            description: [
              "Breekbrood met 3 smeersels",
            ],
          },
          {
            name: "Bruchetta",
            price: "€11.75",
            description: [
              "Canape, tomaat, ui, basilicum & knoflook",
            ],
          },
          {
            name: "Taco's met pulled chicken (2 stuks)",
            price: "€12.50",
            description: [
              "Sla, kaas, tomatensalsa, guacamole & sriracha-mayonaise",
            ],
          },
          {
            name: "Loempia's (2 stuks)",
            price: "€14.50",
            description: [
              "Munt, kropsla & chili dip",
            ],
          },
          {
            name: "Taco's met tonijn (2 stuks)",
            price: "€14.95",
            description: [
              "Sla, tomatensalsa, guacamole & srirachamayonaise",
            ],
          },
          {
            name: "Carpaccio rolls",
            price: "€14.95",
            description: [
              "Truffelmayonaise, rucola, spekjes, pijnboompitten & parmezaanse kaas",
            ],
          },
          {
            name: "Beef truffel room",
            price: "€16.95",
            description: [
              "Truffelroomsaus",
            ],
          },
          {
            name: "Beef tataki",
            price: "€16.95",
            description: [
              "Truffelmayonaise, srirachamayonaise, teriyakisaus, zoetzure groenten, tomasu, furikake & sla",
            ],
          },
        ],
      },
      {
        id: "sharing-chicken",
        title: "Chicken",
        items: [
          {
            name: "Crispy chicken pops",
            price: "€14.50",
            description: [
              "Pittige zoet-zure saus, bosui, sesam & Spaanse peper",
            ],
          },
          {
            name: "Gyoza",
            price: "€14.50",
            description: [
              "Sla, sriracha mayonaise, furikake & tomasu",
            ],
          },
          {
            name: "Kip spiesjes (8 stuks)",
            price: "€14.75",
            description: [
              "Teriyakisaus, bosui & gebakken ui",
            ],
          },
          {
            name: "Quesadilla's",
            price: "€14.75",
            description: [
              "Gevouwen en gegrilde tortilla gevuld met pulled chicken, cheddar, crème fraîche",
            ],
          },
          {
            name: "Boa bun sticky chicken",
            price: "€14.75",
            description: [
              "Zoetzure groenten & siracha mayonaise",
            ],
          },
        ],
      },
      {
        id: "sharing-sushi-rol",
        title: "Sushi rol (8 stuks)",
        items: [
          {
            name: "Beef truffle",
            price: "€20.50",
            description: [
              "Sushirijst, nori, diamanthaas, komkommer, truffelmayonaise, furikake, teriyaki & tomasu",
            ],
          },
          {
            name: "Flamed salmon",
            price: "€20.50",
            description: [
              "Sushirijst, nori, licht geflambeerde zalm, komkommer, avocado, furikake, sriracha, teriyaki & tomasu",
            ],
          },
          {
            name: "Crispy chicken",
            price: "€20.50",
            description: [
              "Sushirijst, nori, crispy chicken, komkommer, avocado, furikake, kerrie mayonaise, teriyaki & tomasu",
            ],
          },
          {
            name: "Dragon rol",
            price: "€20.50",
            description: [
              "Sushirijst, nori, komkommer, ebi tempura, avocado, furikake, srirachamayonaise, teriyaki, tobiko & tomasu",
            ],
          },
        ],
      },
      {
        id: "sharing-nachos",
        title: "Nacho's",
        items: [
          {
            name: "Nacho's vegetarisch",
            price: "€14.50",
            description: [
              "Tomatensalsa, crème fraîche, guacamole & kaas",
            ],
          },
          {
            name: "Nacho's pulled chicken",
            price: "€19.50",
            description: [
              "Pulled chicken, tomatensalsa, crème fraîche, guacamole & kaas",
            ],
          },
        ],
      },
      {
        id: "sharing-flammkuchen",
        title: "Flammkuchen",
        items: [
          {
            name: "Flammkuchen spek",
            price: "€16.75",
            description: [
              "Crème fraîche, kaas, ui, spek & peterselie",
            ],
          },
          {
            name: "Flammkuchen geitenkaas",
            price: "€17.75",
            description: [
              "Crème fraîche, honing, kaas, geitenkaas, walnoten & rucola",
            ],
          },
          {
            name: "Flammkuchen tuna melt",
            price: "€18.75",
            description: [
              "Tonijnsalade, crème fraîche, kaas & ui",
            ],
          },
        ],
      },
      {
        id: "sharing-american-style",
        title: "American Style",
        items: [
          {
            name: "Chicken wings (8 stuks)",
            price: "€11.95",
            description: [
              "Chickenwings met barbecue- & ranchesaus",
            ],
          },
          {
            name: "Mini smash burger (2 stuks)",
            price: "€14.95",
            description: [
              "Runder smash burger, cheddar, ui, tomaat, augurk, bacon & hot cocktailsaus",
            ],
          },
          {
            name: "Sticky ribs",
            price: "€15.95",
            description: [
              "BBQ & ranch",
            ],
          },
        ],
      },
      {
        id: "sharing-platters",
        title: "Platters",
        items: [
          {
            name: "Tapasplank vegetarisch",
            price: "€30.00",
            description: [
              "Vegetarische tapasplank voor 2 personen",
            ],
          },
          {
            name: "Tapasplank",
            price: "€40.00",
            description: [
              "Tapasplank voor 2 personen",
            ],
          },
          {
            name: "Tapasplank deluxe",
            price: "p.p. €35.00",
            description: [
              "Luxe tapasplank met warme en koude gerechten",
              "Vanaf 2 personen",
            ],
          },
        ],
      },
      {
        id: "sharing-loaded-fries",
        title: "Loaded Fries",
        items: [
          {
            name: "Truffelfriet",
            price: "€9.95",
            description: [
              "Friet, truffel mayonaise & parmezaanse kaas",
            ],
          },
          {
            name: "Klanderfriet",
            price: "€11.50",
            description: [
              "Zoete aardappelfriet, sriracha mayonaise, spekjes en parmezaanse kaas",
            ],
          },
          {
            name: "Pulled chicken",
            price: "€14.50",
            description: [
              "Friet, pulled chicken, kaas, chili flakes & sriracha mayonaise",
            ],
          },
          {
            name: "Philly cheese fries",
            price: "€16.50",
            description: [
              "Friet, ui, paprika, kaassaus & diamanthaas",
            ],
          },
        ],
      },
      {
        id: "sharing-vegetarisch",
        title: "Vegetarisch",
        items: [
          { name: "Risottobitterballen", price: "€8.95" },
          { name: "Mini loempia's", price: "€9.95" },
          { name: "Groentekroketjes", price: "€9.95" },
          { name: "Groentegyoza", price: "€10.50" },
        ],
      },
    ],
  },
];

/** The card with the given id; throws when it is missing so a typo fails loudly. */
export function getMenuCard(id: MenuCard["id"]): MenuCard {
  const card = menuCards.find((candidate) => candidate.id === id);
  if (!card) throw new Error(`Unknown menu card: ${id}`);
  return card;
}
