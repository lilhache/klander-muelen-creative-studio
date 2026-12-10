import { siteContent } from "@/data/site";

// One phone number feeds the visible label, the call link and the WhatsApp link, so they can never drift apart.
export const PHONE_DISPLAY = "078 635 6338";

/** Dutch national number ("078 635 6338") to international digits ("31786356338"). */
export function toInternationalDigits(national: string): string {
  return "31" + national.replace(/\D/g, "").replace(/^0/, "");
}

/** "+31(0)78 635 6338", the international way of writing the same number. */
export const PHONE_INTERNATIONAL_DISPLAY = `+31(0)${PHONE_DISPLAY.replace(/^0/, "")}`;

const digits = toInternationalDigits(PHONE_DISPLAY);
export const PHONE_HREF = `tel:+${digits}`;
export const WHATSAPP_HREF = `https://wa.me/${digits}?text=${encodeURIComponent(siteContent.whatsappMessage)}`;

// Position returned by Google's geocoder for Statenplein 149-150, Dordrecht.
export const RESTAURANT_POSITION = { lat: 51.8148969, lng: 4.6693147 };
export const MAPS_HREF = "https://www.google.com/maps/search/?api=1&query=De%20Klander%20Muelen%2C%20Statenplein%20149-150%2C%20Dordrecht";

// Address and e-mail are the same in every language.
export const ADDRESS = { street: "Statenplein 149-150", postalCity: "3311 NH Dordrecht" };
export const EMAIL = "info@klandermuelen.nl";
