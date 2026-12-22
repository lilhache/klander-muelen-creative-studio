import { menuCards, type MenuCard } from "./menu";

// English version of /menu. Page texts mirror menuContent in menu.ts; dishes are translated through the table
// below, keyed by the Dutch text, so prices and the order of dishes exist only once, in menu.ts.
export const menuContentEn = {
  meta: {
    title: "Menu | Restaurant de Klandermuelen",
    description:
      "The menu of Restaurant de Klandermuelen in Dordrecht: lunch, starters, main courses and sharing is caring.",
  },
  hero: { secondary: "Discover", primary: "Menu" },
  categoryNavLabel: "Categories",
  openAllLabel: "Open all",
  closeAllLabel: "Close all",
  reader: {
    title: "The original menus",
    text: "View both menus just as they appear on our tables (in Dutch).",
    label: "View both menus (PDF)",
    newTabHint: "opens in a new tab",
  },
  regularTitle: "Menu",
  sharingTitle: "Sharing is caring",
  sharingServiceNote: "All sharing is caring dishes can be ordered until 9.30 pm",
  allergy: {
    title: "Do you have a food allergy?",
    lines: ["Not all ingredients are listed on our menu.", "Do you have an allergy? Please let us know!"],
  },
} as const;

/** Dutch text from menu.ts (card and category titles, notes, dish names, description lines, link labels) to English. */
export const menuTranslationsEn: Record<string, string> = {
  // Cards and download links
  Menukaart: "Menu",
  "Sharing is caring": "Sharing is caring",
  "Alle sharing is caring gerechten zijn tot 21.30 uur te bestellen": "All sharing is caring dishes can be ordered until 9.30 pm",
  "Download de menukaart (pdf)": "Download the menu (PDF, in Dutch)",
  "Download de Sharing is caring-kaart (pdf)": "Download the Sharing is caring menu (PDF, in Dutch)",

  // Category titles
  Lunchgerechten: "Lunch dishes",
  Broodjes: "Sandwiches",
  "Open Sandwiches": "Open sandwiches",
  Voorgerechten: "Starters",
  Salades: "Salads",
  "Hoofdgerecht Vlees": "Main courses: meat",
  "Hoofdgerecht Vis": "Main courses: fish",
  "Hoofdgerecht Vega": "Main courses: vegetarian",
  Sauzen: "Sauces",
  Bijgerechten: "Side dishes",
  Kindergerechten: "Children’s dishes",
  Nagerechten: "Desserts",
  Chicken: "Chicken",
  "Sushi rol (8 stuks)": "Sushi roll (8 pieces)",
  "Nacho's": "Nachos",
  Flammkuchen: "Flammkuchen",
  "American Style": "American Style",
  Platters: "Platters",
  "Loaded Fries": "Loaded Fries",
  Vegetarisch: "Vegetarian",

  // Category notes
  "Alle lunchgerechten zijn van 11.30 uur tot 17.00 uur te bestellen": "All lunch dishes can be ordered from 11.30 am to 5.00 pm",
  "Alle voorgerechten zijn van 11.30 uur tot 21.30 uur te bestellen": "All starters can be ordered from 11.30 am to 9.30 pm",
  "Alle salades zijn van 11.30 uur tot 21.30 uur te bestellen en worden geserveerd met brood of friet":
    "All salads can be ordered from 11.30 am to 9.30 pm and are served with bread or fries",
  "Alle hoofdgerechten zijn van 11.30 uur tot 21.30 uur te bestellen en worden geserveerd met friet en mayonaise (m.u.v flamkuchen rijst & pastagerechten)":
    "All main courses can be ordered from 11.30 am to 9.30 pm and are served with fries and mayonnaise (except Flammkuchen, rice and pasta dishes)",
  "Alle kindergerechten zijn t/m 12 jaar en inclusief kinderijsje + verrassing":
    "All children’s dishes are for children up to the age of 12 and include ice cream for children and a surprise",

  // Lunch dishes
  "Pannenkoek naturel": "Dutch-style pancake",
  "Extra toevoeging: ham, kaas of spek +€1.00 p/stuk": "Add ham, cheese or bacon: +€1.00 each",
  "Landbrood tosti XL": "XL farmhouse bread toastie",
  "Ham, kaas (ook vegetarisch te bestellen)": "Ham and cheese (also available as a vegetarian option)",
  "Saus: mayonaise, curry, ketchup of chilisaus +€0.50 p/stuk": "Sauce: mayonnaise, curry ketchup, ketchup or chilli sauce, +€0.50 each",
  "Landbrood tosti chorizo XL": "XL farmhouse bread chorizo toastie",
  "Chorizo, kaas & kruidenkaas": "Chorizo, cheese & herb cream cheese",
  Uitsmijter: "Dutch-style open sandwich with fried eggs (uitsmijter)",
  "Extra toevoeging zalm +€3.00": "Add salmon: +€3.00",
  Omelet: "Omelette",
  "Extra toevoeging zalm +€2.00": "Add salmon: +€2.00",
  "Eggs Norwegian": "Eggs Norwegian",
  "Vegetarisch €12.95": "Vegetarian €12.95",
  "Beenham €15,95": "Ham off the bone €15.95",
  "Zalm €15,95": "Salmon €15.95",
  "2 kroketten met brood": "2 croquettes with bread",
  Rundvleeskroketten: "Beef croquettes",
  Twaalfuurtje: "Dutch lunch platter (twaalfuurtje)",
  "Boterham kroket, boterham carpaccio & tomatensoep": "Bread with a croquette, bread with carpaccio & tomato soup",
  "Uitsmijter carpaccio": "Carpaccio uitsmijter (Dutch-style open sandwich)",
  "Dungesneden rundermuis, 3 eieren, truffelmayonaise, spekjes, pijnboompitten & parmezaanse kaas":
    "Thinly sliced beef, 3 eggs, truffle mayonnaise, bacon bits, pine nuts & Parmesan",

  // Sandwiches
  "Broodje pikante kip": "Spicy chicken sandwich",
  "Ui, paprika, bosui, Spaanse peper & chilisaus": "Onion, bell pepper, spring onion, chilli pepper & chilli sauce",
  "Broodje carpaccio": "Carpaccio sandwich",
  "Dun gesneden rundermuis, rucola, spekjes, zongedroogde tomaat, pijnboompitten, truffelmayonaise & parmezaanse kaas":
    "Thinly sliced beef, rocket, bacon bits, sun-dried tomato, pine nuts, truffle mayonnaise & Parmesan",
  "Broodje tonijnsalade": "Tuna salad sandwich",
  "Huisgemaakte tonijnsalade & tuna tataki": "Homemade tuna salad & tuna tataki",
  "Broodje warm vlees": "Warm roast pork sandwich",
  "Fricandeau, paprika, ui, champignon & curry roomsaus": "Roast pork (fricandeau), bell pepper, onion, mushroom & creamy curry sauce",
  "Broodje Philly cheese": "Philly cheesesteak sandwich",
  "Diamanthaas, friet, ui, paprika & kaassaus": "Beef shoulder tender (diamanthaas), fries, onion, bell pepper & cheese sauce",

  // Open sandwiches
  "Landbrood brie": "Rustic bread with brie",
  "Brie, walnoten & honing": "Brie, walnuts & honey",
  "Landbrood geitenkaas": "Rustic bread with goat’s cheese",
  "Geitenkaas, bietenhummes, walnoten & geroosterde groente": "Goat’s cheese, beetroot hummus, walnuts & roasted vegetables",
  "Landbrood clubsandwich": "Rustic bread club sandwich",
  "Gegrilde kip, avocado spread, spek, tomaat, zoetzure groente & srirachamayonaise":
    "Grilled chicken, avocado spread, bacon, tomato, pickled vegetables & sriracha mayonnaise",
  "Landbrood steak sandwich": "Rustic bread steak sandwich",
  "Getrancheerde bavette, truffelmayonaise, rucola, tomaat & parmezaanse kaas":
    "Sliced bavette, truffle mayonnaise, rocket, tomato & Parmesan",
  "Landbrood schrimp": "Rustic bread with prawns",
  "Gemarineerde gepeelde gamba's, avocado-spread, geroosterde paprika & bruschetta":
    "Marinated peeled prawns, avocado spread, roasted bell pepper & bruschetta",

  // Starters
  Tomatensoep: "Tomato soup",
  "Crème fraîche, peterselie en breekbrood": "Crème fraîche, parsley and tear-and-share bread",
  Broodplankje: "Bread platter",
  "Breekbrood met 3 smeersels": "Tear-and-share bread with three dips",
  Bruschetta: "Bruschetta",
  "Canapé, tomaat, ui, basilicum & knoflook": "Bruschetta with tomato, onion, basil and garlic",
  "Vegetarisch drieluik": "Vegetarian tasting trio",
  "Burrata, tomatensoep & een loempia": "Burrata, tomato soup & a spring roll",
  "Loempia's": "Spring rolls",
  "Munt, kropsla & chili dip": "Mint, butterhead lettuce & chilli dip",
  Carpaccio: "Carpaccio",
  "Beef tataki": "Beef tataki",
  "Diamanthaas, teriyakisaus, zoetzure groente, truffelmayonaise & furikake":
    "Beef shoulder tender (diamanthaas), teriyaki sauce, pickled vegetables, truffle mayonnaise & furikake",
  "Gamba's chiliroom": "Prawns in chilli cream",
  "6 stuks gepeelde gamba's in romige chilisaus": "6 peeled prawns in a creamy chilli sauce",
  Visplateau: "Seafood platter",
  "Zalm, tonijn, gepeelde gamba's, zoetzure groente & kerriemayonaise":
    "Salmon, tuna, peeled prawns, pickled vegetables & curry mayonnaise",

  // Salads
  "Geitenkaas salade": "Warm goat’s cheese salad",
  "Gemengde sla, warme geitenkaas, spekjes, zoetzure groenten, olijven, tomaat, honing & walnoten (ook vegetarisch te bestellen)":
    "Mixed leaves, warm goat’s cheese, bacon bits, pickled vegetables, olives, tomato, honey & walnuts (also available as a vegetarian option)",
  "Caesar salade met kip": "Chicken Caesar salad",
  "Romaine sla, spek, zoetzure groenten, ansjovis, tomaat, ei, krokante kip & caesar dressing":
    "Romaine lettuce, bacon, pickled vegetables, anchovies, tomato, egg, crispy chicken & Caesar dressing",
  "Extra optie: gamba's +€6.00": "Optional extra: prawns +€6.00",
  "Carpaccio salade": "Carpaccio salad",
  "Dun gesneden rundermuis, truffelmayonaise, pijnboompitten, zoetzure groenten, spekjes & parmezaanse kaas":
    "Thinly sliced beef, truffle mayonnaise, pine nuts, pickled vegetables, bacon bits & Parmesan",
  "Zee salade deluxe": "Deluxe seafood salad",
  "Gemengde sla, zalm, tonijn, gamba's, zoetzure groente & miso mayonaise":
    "Mixed leaves, salmon, tuna, prawns, pickled vegetables & miso mayonnaise",

  // Main courses: meat
  "Chicken poké bowl": "Chicken poké bowl",
  "Sushirijst, crispy chicken pops, wakame, sojabonen, zoetzure groenten, sojasaus & srirachamayonaise":
    "Sushi rice, crispy chicken pops, wakame, soya beans, pickled vegetables, soya sauce & sriracha mayonnaise",
  "Patatje stoofvlees": "Dutch beef stew with fries",
  "Stoofvlees, friet, mayonaise & zoetzure groenten": "Beef stew, fries, mayonnaise & pickled vegetables",
  "Half kippetje Klander": "Klander half roast chicken",
  "Halve kip, friet, appelmoes, sla & mayonaise": "Half a chicken, fries, apple sauce, lettuce & mayonnaise",
  "Saté van rund": "Beef satay",
  "Tomasu, pindasaus, kroepoek & atjar": "Tomasu soya sauce, peanut sauce, prawn crackers & atjar (pickled vegetables)",
  Spareribs: "Spare ribs",
  "Keuze uit: zoet of pittig": "Choice of: sweet or spicy",
  "Geserveerd met een kleine salade": "Served with a small salad",
  "Dubble smash burger (200 gram)": "Double smash burger (200 g)",
  "Rundvlees, sla, tomaat, ui, augurk, cheddar, bacon, smokey hot cocktailsaus":
    "Beef, lettuce, tomato, onion, gherkin, cheddar, bacon, smoky hot cocktail sauce",
  "Extra optie: extra burger +€4.00": "Optional extra: extra burger +€4.00",
  "Klander schnitzel": "Klander schnitzel",
  "Paprika, ui, spek, champignons & champignonroomsaus": "Bell pepper, onion, bacon, mushrooms & creamy mushroom sauce",
  "Diamanthaas spies": "Beef shoulder tender skewer",
  "Diamanthaas, chimichurri & geroosterde groente": "Beef shoulder tender (diamanthaas), chimichurri & roasted vegetables",
  "Extra optie: gamba's +€4.00": "Optional extra: prawns +€4.00",
  Bavette: "Bavette",
  "Bavette, pesto, balsamico, parmezaanse kaas, tomaat, rucola & geroosterde groenten":
    "Bavette, pesto, balsamic, Parmesan, tomato, rocket & roasted vegetables",

  // Main courses: fish
  "Poké bowl zalm en tonijn": "Salmon and tuna poké bowl",
  "Sushirijst, zalm filet, tuna tataki, wakame, sojabonen, zoetzure groenten, sriracha & sojasaus":
    "Sushi rice, salmon fillet, tuna tataki, wakame, soya beans, pickled vegetables, sriracha & soya sauce",
  Zalmfilet: "Salmon fillet",
  "Zalmfilet met teriyakisaus & dagverse groenten": "Salmon fillet with teriyaki sauce & fresh vegetables of the day",
  "Gepeelde gamba's, geroosterde groenten en chimichurri": "Peeled prawns, roasted vegetables and chimichurri",
  "Frutti di mare": "Frutti di mare",
  "Pasta gepeelde gamba's en een mix van schelp- en schaaldieren": "Pasta, peeled prawns and a mix of shellfish and crustaceans",

  // Main courses: vegetarian
  "Flammkuchen geitenkaas": "Goat’s cheese Flammkuchen",
  "Geitenkaas, walnoten, crème fraîche, honing & rucola": "Goat’s cheese, walnuts, crème fraîche, honey & rocket",
  "Poké bowl falafel": "Falafel poké bowl",
  "Sushirijst, falafel, wakame, sojabonen, zoetzure groenten, srirachamayonaise & sojasaus":
    "Sushi rice, falafel, wakame, soya beans, pickled vegetables, sriracha mayonnaise & soya sauce",
  "Truffel pasta": "Truffle pasta",
  "Pasta, truffelsaus, burrata, tomaat & rucola": "Pasta, truffle sauce, burrata, tomato & rocket",

  // Sauces and side dishes
  Jus: "Gravy",
  "Champignon-roomsaus": "Creamy mushroom sauce",
  Pepersaus: "Pepper sauce",
  Chimichurri: "Chimichurri",
  "Portie friet": "Fries",
  "Bakje salade": "Side salad",
  "Bakje groenten": "Vegetables",
  Klanderfriet: "Klander fries",
  "Zoete aardappelfriet, sriracha mayonaise, parmezaanse kaas & spekjes": "Sweet potato fries, sriracha mayonnaise, Parmesan & bacon bits",
  Truffelfriet: "Truffle fries",
  "Friet, truffel mayonaise & parmezaanse kaas": "Fries, truffle mayonnaise & Parmesan",

  // Children's dishes
  "Frietjes met snack": "Fries with a snack",
  "Keuze uit: frikandel, kroket of kipnuggets": "Choice of: frikandel (Dutch-style sausage), croquette or chicken nuggets",
  "Geserveerd met salade, appelmoes & mayonaise": "Served with salad, apple sauce & mayonnaise",
  "Pasta kip pesto": "Chicken pesto pasta",
  "Pasta, kip & pestosaus": "Pasta, chicken & pesto sauce",
  "Frietjes met vis": "Fries with fish",
  "Zalmfilet geserveerd met salade, appelmoes & mayonaise": "Salmon fillet served with salad, apple sauce & mayonnaise",

  // Desserts
  "Taartje met sorbetijs": "Cake with sorbet ice cream",
  "Keuze uit: appeltaart, cheesecake & taartje van de maand geserveerd met vers fruit & slagroom":
    "Choice of: apple pie, cheesecake or cake of the month, served with fresh fruit & whipped cream",
  "Crème brûlée": "Crème brûlée",
  "IJs, vers fruit & slagroom": "Ice cream, fresh fruit & whipped cream",
  "Klander dame blanche": "Klander Dame Blanche",
  "Vanille ijs, caramel- & chocoladesaus": "Vanilla ice cream with caramel and chocolate sauce",
  "Pornstar martini dessert": "Pornstar Martini dessert",
  "Passievrucht pannacotta, pornstar martini ijs & meringue": "Passion fruit panna cotta, Pornstar Martini ice cream and meringue",

  // Sharing is caring
  Olijven: "Olives",
  "Klander broodplankje": "Klander bread platter",
  Bruchetta: "Bruschetta",
  "Canape, tomaat, ui, basilicum & knoflook": "Bruschetta with tomato, onion, basil and garlic",
  "Taco's met pulled chicken (2 stuks)": "Pulled chicken tacos (2)",
  "Sla, kaas, tomatensalsa, guacamole & sriracha-mayonaise": "Lettuce, cheese, tomato salsa, guacamole & sriracha mayonnaise",
  "Loempia's (2 stuks)": "Spring rolls (2)",
  "Taco's met tonijn (2 stuks)": "Tuna tacos (2)",
  "Sla, tomatensalsa, guacamole & srirachamayonaise": "Lettuce, tomato salsa, guacamole & sriracha mayonnaise",
  "Carpaccio rolls": "Carpaccio rolls",
  "Truffelmayonaise, rucola, spekjes, pijnboompitten & parmezaanse kaas": "Truffle mayonnaise, rocket, bacon bits, pine nuts & Parmesan",
  "Beef truffel room": "Beef in creamy truffle sauce",
  Truffelroomsaus: "Truffle cream sauce",
  "Truffelmayonaise, srirachamayonaise, teriyakisaus, zoetzure groenten, tomasu, furikake & sla":
    "Truffle mayonnaise, sriracha mayonnaise, teriyaki sauce, pickled vegetables, tomasu soya sauce, furikake & lettuce",

  // Chicken
  "Crispy chicken pops": "Crispy chicken pops",
  "Pittige zoet-zure saus, bosui, sesam & Spaanse peper": "Spicy sweet-and-sour sauce, spring onion, sesame & chilli pepper",
  Gyoza: "Gyoza",
  "Sla, sriracha mayonaise, furikake & tomasu": "Lettuce, sriracha mayonnaise, furikake & tomasu soya sauce",
  "Kip spiesjes (8 stuks)": "Chicken skewers (8)",
  "Teriyakisaus, bosui & gebakken ui": "Teriyaki sauce, spring onion & fried onion",
  "Quesadilla's": "Quesadillas",
  "Gevouwen en gegrilde tortilla gevuld met pulled chicken, cheddar, crème fraîche":
    "Folded and grilled tortilla filled with pulled chicken, cheddar and crème fraîche",
  "Boa bun sticky chicken": "Sticky chicken bao bun",
  "Zoetzure groenten & siracha mayonaise": "Pickled vegetables & sriracha mayonnaise",

  // Sushi rolls
  "Beef truffle": "Beef and truffle roll",
  "Sushirijst, nori, diamanthaas, komkommer, truffelmayonaise, furikake, teriyaki & tomasu":
    "Sushi rice, nori, beef shoulder tender (diamanthaas), cucumber, truffle mayonnaise, furikake, teriyaki & tomasu soya sauce",
  "Flamed salmon": "Flame-seared salmon",
  "Sushirijst, nori, licht geflambeerde zalm, komkommer, avocado, furikake, sriracha, teriyaki & tomasu":
    "Sushi rice, nori, lightly flame-seared salmon, cucumber, avocado, furikake, sriracha, teriyaki & tomasu soya sauce",
  "Crispy chicken": "Crispy chicken",
  "Sushirijst, nori, crispy chicken, komkommer, avocado, furikake, kerrie mayonaise, teriyaki & tomasu":
    "Sushi rice, nori, crispy chicken, cucumber, avocado, furikake, curry mayonnaise, teriyaki & tomasu soya sauce",
  "Dragon rol": "Dragon roll",
  "Sushirijst, nori, komkommer, ebi tempura, avocado, furikake, srirachamayonaise, teriyaki, tobiko & tomasu":
    "Sushi rice, nori, cucumber, ebi tempura, avocado, furikake, sriracha mayonnaise, teriyaki, tobiko & tomasu soya sauce",

  // Nachos and Flammkuchen
  "Nacho's vegetarisch": "Vegetarian nachos",
  "Tomatensalsa, crème fraîche, guacamole & kaas": "Tomato salsa, crème fraîche, guacamole & cheese",
  "Nacho's pulled chicken": "Pulled chicken nachos",
  "Pulled chicken, tomatensalsa, crème fraîche, guacamole & kaas": "Pulled chicken, tomato salsa, crème fraîche, guacamole & cheese",
  "Flammkuchen spek": "Bacon Flammkuchen",
  "Crème fraîche, kaas, ui, spek & peterselie": "Crème fraîche, cheese, onion, bacon & parsley",
  "Crème fraîche, honing, kaas, geitenkaas, walnoten & rucola": "Crème fraîche, honey, cheese, goat’s cheese, walnuts & rocket",
  "Flammkuchen tuna melt": "Tuna melt Flammkuchen",
  "Tonijnsalade, crème fraîche, kaas & ui": "Tuna salad, crème fraîche, cheese & onion",

  // American Style
  "Chicken wings (8 stuks)": "Chicken wings (8)",
  "Chickenwings met barbecue- & ranchesaus": "Chicken wings with barbecue & ranch sauce",
  "Mini smash burger (2 stuks)": "Mini smash burgers (2)",
  "Runder smash burger, cheddar, ui, tomaat, augurk, bacon & hot cocktailsaus":
    "Beef smash burger, cheddar, onion, tomato, gherkin, bacon & hot cocktail sauce",
  "Sticky ribs": "Sticky ribs",
  "BBQ & ranch": "BBQ & ranch",

  // Platters
  "Tapasplank vegetarisch": "Vegetarian tapas platter",
  "Vegetarische tapasplank voor 2 personen": "Vegetarian tapas platter for 2 people",
  Tapasplank: "Tapas platter",
  "Tapasplank voor 2 personen": "Tapas platter for 2 people",
  "Tapasplank deluxe": "Deluxe tapas platter",
  "Luxe tapasplank met warme en koude gerechten": "Deluxe tapas platter with hot and cold dishes",
  "Vanaf 2 personen": "Serves two or more",

  // Loaded fries
  "Zoete aardappelfriet, sriracha mayonaise, spekjes en parmezaanse kaas": "Sweet potato fries, sriracha mayonnaise, bacon bits and Parmesan",
  "Pulled chicken": "Pulled chicken",
  "Friet, pulled chicken, kaas, chili flakes & sriracha mayonaise": "Fries, pulled chicken, cheese, chilli flakes & sriracha mayonnaise",
  "Philly cheese fries": "Philly cheese fries",
  "Friet, ui, paprika, kaassaus & diamanthaas": "Fries, onion, bell pepper, cheese sauce & beef shoulder tender (diamanthaas)",

  // Vegetarian
  Risottobitterballen: "Risotto bitterballen",
  "Mini loempia's": "Mini spring rolls",
  Groentekroketjes: "Vegetable croquettes",
  Groentegyoza: "Vegetable gyoza",
};

/** Price prefixes printed on the Dutch card ("v.a." = from); "p.p." reads the same in English. */
const translatePrice = (price: string) => price.replace(/^v\.a\./, "from");

const translate = (text: string) => menuTranslationsEn[text] ?? text;

/** Every Dutch text a card shows, so a test can check that none is left untranslated. */
export function menuCardTexts(cards: MenuCard[]): string[] {
  return cards.flatMap((card) => [
    card.title,
    ...(card.serviceNote ? [card.serviceNote] : []),
    card.document.label,
    ...card.categories.flatMap((category) => [
      category.title,
      ...(category.description ? [category.description] : []),
      ...category.items.flatMap((item) => [item.name, ...(item.description ?? [])]),
    ]),
  ]);
}

export const menuCardsEn: MenuCard[] = menuCards.map((card) => ({
  ...card,
  title: translate(card.title),
  ...(card.serviceNote ? { serviceNote: translate(card.serviceNote) } : {}),
  document: { ...card.document, label: translate(card.document.label) },
  categories: card.categories.map((category) => ({
    ...category,
    title: translate(category.title),
    ...(category.description ? { description: translate(category.description) } : {}),
    items: category.items.map((item) => ({
      ...item,
      name: translate(item.name),
      price: translatePrice(item.price),
      ...(item.description ? { description: item.description.map(translate) } : {}),
    })),
  })),
}));
