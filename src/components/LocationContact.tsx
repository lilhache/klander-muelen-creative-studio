import { LocationMap } from "@/components/LocationMap";
import { useContent } from "@/hooks/useContent";
import { PHONE_DISPLAY, PHONE_HREF, whatsappHref, MAPS_HREF } from "@/lib/contact-links";

type LocationContactProps = {
  callLabel: string;
  whatsappLabel: string;
  directionsLabel?: string;
};

// Keep the original reservation markup and classes so extracting it changes no existing layout.
export function LocationContact({ callLabel, whatsappLabel, directionsLabel }: LocationContactProps) {
  const { siteContent } = useContent();
  return (
    <>
                <LocationMap />
                <div className={"reserve__contact"}>
                  <a className={"btn reserve__btn reserve__btn--call"} href={PHONE_HREF}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8z" /></svg>
                    <span>{callLabel} {PHONE_DISPLAY}</span>
                  </a>
                  <a className={"btn reserve__btn reserve__btn--whatsapp"} href={whatsappHref(siteContent.whatsappMessage)} target="_blank" rel="noopener noreferrer">
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.46-.72-1.68-.8-.23-.08-.4-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-1.98-1.22 7.4 7.4 0 0 1-1.37-1.7c-.14-.25 0-.38.1-.5.12-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.3-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.42h-.48c-.16 0-.43.06-.65.3-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.16 1.74 2.65 4.2 3.72.6.25 1.05.4 1.4.52.6.19 1.13.16 1.56.1.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28z" /></svg>
                    <span>{whatsappLabel} {PHONE_DISPLAY}</span>
                  </a>
                  {directionsLabel ? <a className="btn reserve__btn reserve__btn--directions" href={MAPS_HREF} target="_blank" rel="noopener noreferrer">{directionsLabel}</a> : null}
                </div>
    </>
  );
}
