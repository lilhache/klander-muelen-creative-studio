// Texts of the Over ons page. An English version mirrors these keys in over-ons.en.ts.
export const overOnsContent = {
  meta: {
    title: "Over ons",
    description: "Genieten in Dordrecht bij De Klander Muelen: ons verhaal, heerlijke gerechten en een unieke locatie.",
  },
  hero: {
    secondary: "We zijn open",
    primary: "De Klander Muelen",
    tagline: "genieten in Dordrecht",
    imageAlt: "De gevel en het terras van De Klander Muelen aan het Statenplein in Dordrecht.",
  },
  story: {
    secondary: "Ontdek",
    primary: "Ons verhaal",
    text: "De Klander Muelen bestaat al sinds 1976 en is gevestigd in een 17de-eeuws rijksmonument. Na 43 jaar heeft Han Elzerman besloten het stokje over te dragen aan Bianca, Linsey en Kenneth.",
    linkLabel: "Lees meer",
    imageAlt: "De entree van De Klander Muelen, met lantaarns aan weerszijden van de deur.",
  },
  dishesBanner: {
    secondary: "Heerlijke",
    primary: "Gerechten",
    imageAlt: "Stilleven met versgebakken brood en keukengerei.",
  },
  menu: {
    secondary: "Ontdek",
    primary: "Menu",
    text: "Voor iedereen die net als wij enorm kunnen genieten van heerlijk eten en gezellig borrelen is De Klander Muelen als karakteristiek restaurant de place to be. Ervaar onze optimale smaakbeleving en ontdek onze gevarieerde en toegankelijke menukaart.",
    linkLabel: "Bekijk de volledige menukaart",
    imageAlt: "Glazen pot met borrelnoten op de bar, met de tapkranen op de achtergrond.",
  },
  owners: {
    secondary: "De eigenaren",
    primary: "Bianca, Linsey en Kenneth",
    text: "Na 43 jaar droeg Han Elzerman De Klander Muelen over aan Bianca, Linsey en Kenneth. Samen met hun team zetten zij de gastvrije traditie van het restaurant voort.",
    imageAlt: "De eigenaren van De Klander Muelen voor het terras van het restaurant.",
  },
  locationBanner: {
    secondary: "Sfeervol",
    primary: "Genieten",
    imageAlt: "De bar van De Klander Muelen met warme verlichting en een zwart-witte tegelvloer.",
  },
  location: {
    secondary: "Unieke",
    primary: "Locatie",
    text: "Ons restaurant ligt centraal gelegen aan het Statenplein in een monumentaal pand. De ouderwetse en karakteristieke sferen van het pand zijn doorgevoerd in het restaurant. Naast de uitstraling en het eten zorgt de gastvrijheid van het personeel voor een bijzondere ervaring.",
    galleryLabel: "Foto’s van De Klander Muelen",
    galleryAlts: [
      "Het uithangbord van De Klander Muelen aan de gevel.",
      "Het monumentale pand en het terras van De Klander Muelen, gezien vanaf het Statenplein.",
      "Het team van De Klander Muelen onder een ballonnenboog voor het terras.",
      "Twee glazen bier op de bar.",
    ],
  },
} as const;

export interface SiteImage {
  src: string;
  width: number;
  height: number;
  /** Smaller versions of the same photo, for narrow screens. */
  srcSet?: string;
}

const a = (name: string) => `/site-assets/${name}.jpg`;
const sizes = (entries: [string, number][]) => entries.map(([name, width]) => `${a(name)} ${width}w`).join(", ");

// Photo files of the Over ons page. Language-independent: an English version reuses them.
interface OverOnsImages {
  hero: SiteImage;
  story: SiteImage;
  dishesBanner: SiteImage;
  menu: SiteImage;
  owners: SiteImage;
  locationBanner: SiteImage;
  gallery: SiteImage[];
}

export const overOnsImages: OverOnsImages = {
  hero: { src: a("79db2e2487524610"), width: 1899, height: 996 },
  story: {
    src: a("423188431bfd3517"),
    width: 2048,
    height: 1365,
    srcSet: sizes([["c2cd659e402c4010", 400], ["89f55f3c51fd7035", 768], ["ef94c8802d205be9", 1024], ["f95453a2a4364080", 1200], ["423188431bfd3517", 2048]]),
  },
  dishesBanner: { src: a("3ef4e246731c5598"), width: 1450, height: 679 },
  menu: { src: a("b5dcebed041752fb"), width: 2048, height: 1365 },
  owners: {
    src: a("b6e46b0900e95e9b"),
    width: 2048,
    height: 1365,
    srcSet: sizes([["f13b994f3add7495", 400], ["c5f2a09e0ea4947b", 768], ["6517c64ad5fef95d", 1024], ["09260d64e5320ca6", 1200], ["b6e46b0900e95e9b", 2048]]),
  },
  locationBanner: { src: a("e554652039a72f3f"), width: 2048, height: 1365 },
  gallery: [
    {
      src: a("62120a94dced86da"),
      width: 2048,
      height: 1365,
      srcSet: sizes([["4afab2b1923fc25b", 400], ["b5984bd9c41475ca", 768], ["469c1b43f36603b3", 1024], ["9e28f1a9ddab5b70", 1200], ["62120a94dced86da", 2048]]),
    },
    {
      src: a("94d82c2fdc6d6dce"),
      width: 2048,
      height: 1365,
      srcSet: sizes([["998bccb96ef91627", 400], ["b5986f9895868cb9", 768], ["fd88ee2c0b10687a", 1024], ["279518ae63c80947", 1200], ["94d82c2fdc6d6dce", 2048]]),
    },
    {
      src: a("c7d41db03cda9022"),
      width: 2048,
      height: 1365,
      srcSet: sizes([["e0881fbc054b9f45", 400], ["ee5e05071b63e41b", 768], ["6778898378b09b43", 1024], ["0c231b57d8481d4e", 1200], ["c7d41db03cda9022", 2048]]),
    },
    { src: a("f8ee9f43be1f9da9"), width: 2048, height: 1365 },
  ],
};
