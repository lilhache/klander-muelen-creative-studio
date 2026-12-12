// Central image registry: replace a path here to update every page that uses it.
// Dutch alt texts will be mirrored for the English version together with the other content data.
export interface SiteImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Smaller versions of the same photo, for narrow screens. */
  srcSet?: string;
  isPlaceholder: boolean;
}

const asset = (name: string, extension: "jpg" | "png" = "jpg") => `/site-assets/${name}.${extension}`;
const srcSet = (entries: [string, number][]) => entries.map(([name, width]) => `${asset(name)} ${width}w`).join(", ");

export const siteImages = {
  logos: {
    light: {
      src: asset("d648204973de2c5d", "png"),
      alt: "De Klander Muelen",
      width: 200,
      height: 109,
      isPlaceholder: false,
    },
    dark: {
      src: asset("646dfdb65bb6c89b", "png"),
      alt: "De Klander Muelen",
      width: 200,
      height: 109,
      isPlaceholder: false,
    },
  },
  home: {
    // Real client photo: never replace this entry with an AI placeholder for the welcome hero.
    hero: {
      src: asset("e554652039a72f3f"),
      alt: "De sfeervolle bar van De Klander Muelen met warme verlichting, houten krukken en een klassieke zwart-witte tegelvloer.",
      width: 2048,
      height: 1365,
      isPlaceholder: false,
    },
  },
  contact: {
    hero: {
      src: asset("a1a3ca39883dd410"),
      alt: "Contact",
      width: 1453,
      height: 1027,
      isPlaceholder: false,
    },
  },
  overOns: {
    hero: {
      src: asset("79db2e2487524610"),
      alt: "De gevel en het terras van De Klander Muelen aan het Statenplein in Dordrecht.",
      width: 1899,
      height: 996,
      isPlaceholder: false,
    },
    story: {
      src: asset("423188431bfd3517"),
      alt: "De entree van De Klander Muelen, met lantaarns aan weerszijden van de deur.",
      width: 2048,
      height: 1365,
      srcSet: srcSet([["c2cd659e402c4010", 400], ["89f55f3c51fd7035", 768], ["ef94c8802d205be9", 1024], ["f95453a2a4364080", 1200], ["423188431bfd3517", 2048]]),
      isPlaceholder: false,
    },
    dishesBanner: {
      src: asset("3ef4e246731c5598"),
      alt: "Stilleven met versgebakken brood en keukengerei.",
      width: 1450,
      height: 679,
      isPlaceholder: false,
    },
    menu: {
      src: asset("b5dcebed041752fb"),
      alt: "Glazen pot met borrelnoten op de bar, met de tapkranen op de achtergrond.",
      width: 2048,
      height: 1365,
      isPlaceholder: false,
    },
    owners: {
      src: asset("b6e46b0900e95e9b"),
      alt: "De eigenaren van De Klander Muelen voor het terras van het restaurant.",
      width: 2048,
      height: 1365,
      srcSet: srcSet([["f13b994f3add7495", 400], ["c5f2a09e0ea4947b", 768], ["6517c64ad5fef95d", 1024], ["09260d64e5320ca6", 1200], ["b6e46b0900e95e9b", 2048]]),
      isPlaceholder: false,
    },
    locationBanner: {
      src: asset("e554652039a72f3f"),
      alt: "De bar van De Klander Muelen met warme verlichting en een zwart-witte tegelvloer.",
      width: 2048,
      height: 1365,
      isPlaceholder: false,
    },
    quote: {
      src: asset("94d82c2fdc6d6dce"),
      alt: "Het monumentale pand van De Klander Muelen aan het Statenplein.",
      width: 2048,
      height: 1365,
      isPlaceholder: false,
    },
    gallery: [
      {
        src: asset("62120a94dced86da"),
        alt: "Het uithangbord van De Klander Muelen aan de gevel.",
        width: 2048,
        height: 1365,
        srcSet: srcSet([["4afab2b1923fc25b", 400], ["b5984bd9c41475ca", 768], ["469c1b43f36603b3", 1024], ["9e28f1a9ddab5b70", 1200], ["62120a94dced86da", 2048]]),
        isPlaceholder: false,
      },
      {
        src: asset("94d82c2fdc6d6dce"),
        alt: "Het monumentale pand en het terras van De Klander Muelen, gezien vanaf het Statenplein.",
        width: 2048,
        height: 1365,
        srcSet: srcSet([["998bccb96ef91627", 400], ["b5986f9895868cb9", 768], ["fd88ee2c0b10687a", 1024], ["279518ae63c80947", 1200], ["94d82c2fdc6d6dce", 2048]]),
        isPlaceholder: false,
      },
      {
        src: asset("c7d41db03cda9022"),
        alt: "Het team van De Klander Muelen onder een ballonnenboog voor het terras.",
        width: 2048,
        height: 1365,
        srcSet: srcSet([["e0881fbc054b9f45", 400], ["ee5e05071b63e41b", 768], ["6778898378b09b43", 1024], ["0c231b57d8481d4e", 1200], ["c7d41db03cda9022", 2048]]),
        isPlaceholder: false,
      },
      {
        src: asset("f8ee9f43be1f9da9"),
        alt: "Twee glazen bier op de bar.",
        width: 2048,
        height: 1365,
        isPlaceholder: false,
      },
    ],
  },
  placeholders: {
    historicInterior: {
      // REEMPLAZAR POR FOTO DEL CLIENTE
      src: "/placeholders/ai-placeholder-historisch-interieur.jpg",
      alt: "Sfeervol historisch restaurantinterieur met houten balken, bakstenen muren en warme verlichting.",
      width: 1536,
      height: 1024,
      isPlaceholder: true,
    },
    elegantTables: {
      // REEMPLAZAR POR FOTO DEL CLIENTE
      src: "/placeholders/ai-placeholder-elegante-tafels.jpg",
      alt: "Elegant gedekte tafels met wit linnen, glaswerk en warme kaarsverlichting in een monumentaal restaurant.",
      width: 1536,
      height: 1024,
      isPlaceholder: true,
    },
    dutchCuisine: {
      // REEMPLAZAR POR FOTO DEL CLIENTE
      src: "/placeholders/ai-placeholder-nederlandse-keuken.jpg",
      alt: "Traditionele Nederlandse hachee met aardappelpuree en rode kool, geserveerd op klassiek servies.",
      width: 1536,
      height: 1024,
      isPlaceholder: true,
    },
  },
} as const;

export const overOnsImages = siteImages.overOns;
export const placeholderImages = Object.values(siteImages.placeholders);
