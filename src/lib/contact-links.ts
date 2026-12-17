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
/** WhatsApp link to the restaurant with the opening message already typed, in the visitor's language. */
export const whatsappHref = (message: string) => `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
export const WHATSAPP_HREF = whatsappHref(siteContent.whatsappMessage);

// Position returned by Google's geocoder for Statenplein 149-150, Dordrecht.
export const RESTAURANT_POSITION = { lat: 51.8148969, lng: 4.6693147 };
export const MAPS_HREF = "https://www.google.com/maps/dir/?api=1&destination=Statenplein+149-150,+3311+NH+Dordrecht";

// Address and e-mail are the same in every language.
export const ADDRESS = { street: "Statenplein 149-150", postalCity: "3311 NH Dordrecht" };
export const EMAIL = "info@klandermuelen.nl";
