import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/useReveal";
import { useContent } from "@/hooks/useContent";

export function ReservationSection() {
  const { navigation, homeContent } = useContent();
  const ref = useReveal<HTMLDivElement>();
  const { reservation } = homeContent;

  return (
    <section id="reserveren" className="home-reservation" aria-labelledby="home-reservation-title">
      <div ref={ref} className="home-reservation__inner">
        <span className="home-reservation__rule" aria-hidden="true" />
        <h2 id="home-reservation-title" className="home-reservation__title">{reservation.title}</h2>
        <p className="home-reservation__text">{reservation.description}</p>
        <Button asChild variant="ghost" className="heritage-btn-primary home-reservation__button">
          <Link to={navigation.reserveren.to}>{reservation.buttonLabel}</Link>
        </Button>
      </div>
    </section>
  );
}