import { describe, expect, it } from "vitest";
import { MAPS_HREF, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/contact-links";

describe("contact links", () => {
  it("call and WhatsApp both use the restaurant number 078 635 6338", () => {
    expect(PHONE_DISPLAY).toBe("078 635 6338");
    expect(PHONE_HREF).toBe("tel:+31786356338");
    expect(WHATSAPP_HREF.startsWith("https://wa.me/31786356338?")).toBe(true);
  });

  it("directions link points to Google Maps directions for Statenplein 149-150, 3311 NH Dordrecht", () => {
    expect(MAPS_HREF).toBe("https://www.google.com/maps/dir/?api=1&destination=Statenplein+149-150,+3311+NH+Dordrecht");
  });
});
