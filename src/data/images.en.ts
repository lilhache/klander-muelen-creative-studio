import { siteImages } from "./images";

// English alt texts, keyed by the Dutch alt text in images.ts. Paths and sizes stay in images.ts.
export const imageAltsEn: Record<string, string> = {
  "De Klander Muelen": "De Klander Muelen",
  "De sfeervolle bar van De Klander Muelen met warme verlichting, houten krukken en een klassieke zwart-witte tegelvloer.":
    "The atmospheric bar of De Klander Muelen with warm lighting, wooden stools and a classic black-and-white tiled floor.",
  Contact: "Contact",
  "De gevel en het terras van De Klander Muelen aan het Statenplein in Dordrecht.":
    "The façade and terrace of De Klander Muelen on Statenplein in Dordrecht.",
  "De entree van De Klander Muelen, met lantaarns aan weerszijden van de deur.":
    "The entrance of De Klander Muelen, with lanterns on either side of the door.",
  "Stilleven met versgebakken brood en keukengerei.": "Still life with freshly baked bread and kitchen utensils.",
  "Glazen pot met borrelnoten op de bar, met de tapkranen op de achtergrond.":
    "Glass jar of bar nuts on the counter, with the beer taps in the background.",
  "De eigenaren van De Klander Muelen voor het terras van het restaurant.":
    "The owners of De Klander Muelen in front of the restaurant’s terrace.",
  "De bar van De Klander Muelen met warme verlichting en een zwart-witte tegelvloer.":
    "The bar of De Klander Muelen with warm lighting and a black-and-white tiled floor.",
  "Het monumentale pand van De Klander Muelen aan het Statenplein.":
    "The listed building of De Klander Muelen on Statenplein.",
  "Het uithangbord van De Klander Muelen aan de gevel.": "The hanging sign of De Klander Muelen on the façade.",
  "Het monumentale pand en het terras van De Klander Muelen, gezien vanaf het Statenplein.":
    "The listed building and terrace of De Klander Muelen, seen from Statenplein.",
  "Het team van De Klander Muelen onder een ballonnenboog voor het terras.":
    "The De Klander Muelen team under a balloon arch in front of the terrace.",
  "Twee glazen bier op de bar.": "Two glasses of beer on the bar.",
  "Sfeervol historisch restaurantinterieur met houten balken, bakstenen muren en warme verlichting.":
    "Atmospheric historic restaurant interior with wooden beams, brick walls and warm lighting.",
  "Elegant gedekte tafels met wit linnen, glaswerk en warme kaarsverlichting in een monumentaal restaurant.":
    "Elegantly laid tables with white linen, glassware and warm candlelight in a historic restaurant.",
  "Traditionele Nederlandse hachee met aardappelpuree en rode kool, geserveerd op klassiek servies.":
    "Traditional Dutch hachee (beef and onion stew) with mashed potatoes and red cabbage, served on classic tableware.",
};

/** A copy of the image registry with every alt text replaced by its English version. */
function withEnglishAlts<T>(value: T): T {
  if (Array.isArray(value)) return value.map((entry) => withEnglishAlts(entry)) as T;
  if (value && typeof value === "object") {
    const copy: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value)) {
      copy[key] = key === "alt" && typeof entry === "string" ? (imageAltsEn[entry] ?? entry) : withEnglishAlts(entry);
    }
    return copy as T;
  }
  return value;
}

export const siteImagesEn = withEnglishAlts(siteImages);
