import { useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ReservationSection } from "@/components/home/ReservationSection";
import { LocationSection } from "@/components/home/LocationSection";
import { PlaceholderGallery } from "@/components/home/PlaceholderGallery";
import { SectionDots } from "@/components/home/SectionDots";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { useReveal } from "@/hooks/useReveal";
import { pageMeta } from "@/lib/page-meta";
import { HERO_PARALLAX, PARALLAX_MEDIA_QUERY, heroParallaxOffset } from "@/lib/parallax";
import { siteImages } from "@/data/images";
import { homeContent } from "../data/home";
import repairCSS from "../styles/import-repairs.css?raw";
import homeCSS from "../styles/pages/home.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: pageMeta(homeContent.meta, "summary_large_image") }),
  component: Index,
});

function Index() {
  const hero = useRef<HTMLElement>(null);
  const heroImage = useRef<HTMLImageElement>(null);
  const story = useReveal<HTMLDivElement>();

  useHeroParallax(hero, heroImage);

  return (
    <>
      <style>{repairCSS}</style>
      <style>{homeCSS}</style>
      <div id="page" className="page">
        <SiteHeader overlay />
        <SectionDots />

        <main>
          <section ref={hero} id="welkom" className="home-hero min-h-[100svh]" aria-labelledby="home-hero-title">
            <img
              ref={heroImage}
              className="home-hero__image"
              src={siteImages.home.hero.src}
              alt={siteImages.home.hero.alt}
              loading="eager"
              fetchPriority="high"
            />
            <div className="home-hero__overlay" aria-hidden="true" />
            <div className="home-hero__content">
              <p className="home-hero__eyebrow home-reveal home-reveal--one">{homeContent.eyebrow}</p>
              <h1 id="home-hero-title" className="home-hero__title home-reveal home-reveal--two">{homeContent.title}</h1>
              <hr className="home-hero__rule home-reveal home-reveal--three" />
              <p className="home-hero__description home-reveal home-reveal--three">{homeContent.description}</p>
              <div className="home-hero__action home-reveal home-reveal--four">
                <Link className="home-hero__button" to="/menu">{homeContent.menuLabel}</Link>
              </div>
            </div>
            <a className="home-scroll" href="#reserveren" aria-label={homeContent.scrollLabel}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 4v15M6 13l6 6 6-6" />
              </svg>
            </a>
          </section>

          <ReservationSection />
          <LocationSection />

          <section id="verhaal" className="home-story" aria-labelledby="home-story-title">
            <div ref={story} className="home-story__inner">
              <p className="home-story__eyebrow">{homeContent.storyEyebrow}</p>
              <h2 id="home-story-title" className="home-story__title">{homeContent.storyTitle}</h2>
              <p className="home-story__text">{homeContent.storyText}</p>
              <Link className="home-story__link" to="/over-ons">{homeContent.storyLinkLabel}</Link>
            </div>
          </section>
          <PlaceholderGallery />
        </main>

        <SiteFooter />
      </div>
    </>
  );
}

function useHeroParallax(
  hero: React.RefObject<HTMLElement | null>,
  image: React.RefObject<HTMLImageElement | null>,
) {
  useEffect(() => {
    const media = window.matchMedia(PARALLAX_MEDIA_QUERY);
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!hero.current || !image.current || !media.matches) {
        image.current?.style.removeProperty("transform");
        return;
      }
      const distance = heroParallaxOffset(-hero.current.getBoundingClientRect().top);
      image.current.style.transform = `translate3d(0, ${distance.toFixed(1)}px, 0) scale(${HERO_PARALLAX.scale})`;
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    media.addEventListener("change", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      media.removeEventListener("change", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      image.current?.style.removeProperty("transform");
    };
  }, [hero, image]);
}
