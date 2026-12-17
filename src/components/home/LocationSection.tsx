import { LocationContact } from "@/components/LocationContact";
import { useReveal } from "@/hooks/useReveal";
import { ADDRESS } from "@/lib/contact-links";
import { useContent } from "@/hooks/useContent";

export function LocationSection() {
  const { homeContent } = useContent();
  const ref = useReveal<HTMLDivElement>();
  const { location } = homeContent;

  return (
    <section id="locatie" className="home-location" aria-labelledby="home-location-title">
      <div ref={ref} className="home-location__inner">
        <div className="home-location__details">
          <span className="home-location__rule" aria-hidden="true" />
          <h2 id="home-location-title" className="home-location__title">{location.title}</h2>
          <p className="home-location__text">{location.description}</p>
          <address className="home-location__address">{ADDRESS.street}, {ADDRESS.postalCity}</address>
        </div>
        <div className="home-location__map-contact">
          <LocationContact callLabel={location.callLabel} whatsappLabel={location.whatsappLabel} directionsLabel={location.directionsLabel} />
        </div>
      </div>
    </section>
  );
}