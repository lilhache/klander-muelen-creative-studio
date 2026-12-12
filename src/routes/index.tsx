import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ReservationSection } from "@/components/home/ReservationSection";
import { LocationSection } from "@/components/home/LocationSection";
import { PlaceholderGallery } from "@/components/home/PlaceholderGallery";
import { siteContent } from "@/data/site";
import { navigation } from "@/data/navigation";
import { pageMeta } from "@/lib/page-meta";
import { ADDRESS, PHONE_DISPLAY } from "@/lib/contact-links";
import { siteImages } from "@/data/images";
import { homeContent } from "../data/home";
import repairCSS from "../styles/import-repairs.css?raw";
import capturedCSS from "../styles/pages/index.css?raw";
import homeCSS from "../styles/pages/home.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: pageMeta(homeContent.meta, "summary_large_image") }),
  staticData: {
    importedDocument: {
      html: { className: "video supports flexbox is--loaded", lang: "nl" },
      body: { className: "home page header--sticky", "data-color": "#C59D5F", "data-smoothscrolling": "" },
    },
  },
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const hero = useRef<HTMLElement>(null);
  const heroImage = useRef<HTMLImageElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("navigation--is-visible", menuOpen);
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuTrigger.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => {
      document.documentElement.classList.remove("navigation--is-visible");
      document.removeEventListener("keydown", close);
    };
  }, [menuOpen]);

  useImportedLayout();
  useHeroParallax(hero, heroImage);

  return (
    <>
      <style>{capturedCSS}</style>
      <style>{repairCSS}</style>
      <style>{homeCSS}</style>
      <div id="page" className="page">
        <div className="site-header header--inversed js-header">
          <div className="container">
            <div className="flexbox">
              <div className="flexbox__item">
                <button
                  ref={menuTrigger}
                  aria-label={menuOpen ? siteContent.header.closeNavigation : siteContent.header.openNavigation}
                  aria-expanded={menuOpen}
                  aria-controls="js-navigation--main"
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="nav-trigger js-nav-trigger"
                >
                  <span className="nav-icon" />
                </button>
              </div>
              <div className="flexbox__item branding-container">
                <div className="site-header__branding">
                  <h1 className="site-title site-title--image">
                    <Link className="site-logo site-logo--image" to="/" rel="home" title={siteContent.name}>
                      <img className="site-logo-img--light" src={siteImages.logos.light.src} alt={siteContent.name} />
                      <img className="site-logo-img--dark" src={siteImages.logos.dark.src} alt={siteContent.name} />
                    </Link>
                  </h1>
                </div>
              </div>
              <div className="flexbox__item">
                <nav className="navigation navigation--main" id="js-navigation--main">
                  <h2 className="accessibility">{siteContent.header.navigationTitle}</h2>
                  <ul id="menu-main-menu-2" className="nav nav--main nav--items-menu">
                    <li id="menu-item-727" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-home current-menu-item page_item page-item-5 current_page_item menu-item-727">
                      <Link aria-current="page" to="/">{navigation.home.label}</Link>
                    </li>
                    <li id="menu-item-over-ons" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-over-ons">
                      <Link to="/over-ons">{navigation.overOns.label}</Link>
                    </li>
                    <li id="menu-item-963" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-963">
                      <Link to="/menu">{navigation.menu.label}</Link>
                    </li>
                    <li id="menu-item-reserveren" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-reserveren">
                      <Link to="/reserveren">{navigation.reserveren.label}</Link>
                    </li>
                    <li id="menu-item-730" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-730">
                      <Link to="/contact">{navigation.contact.label}</Link>
                    </li>
                  </ul>
                  <ul id="menu-social-links" className="nav--main nav--items-social nav">
                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-685">
                      <a href="https://www.facebook.com/pages/category/Bar/De-Klander-Muelen-2407513679293358/" rel="noopener" target="_blank">
                        <span className="screen-reader-text">{siteContent.social.facebook}</span>
                      </a>
                    </li>
                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-686">
                      <a href="https://www.tripadvisor.nl/Restaurant_Review-g188627-d8500590-Reviews-In_de_Klander_Muelen-Dordrecht_South_Holland_Province.html" rel="noopener" target="_blank">
                        <span className="screen-reader-text">{siteContent.social.tripadvisor}</span>
                      </a>
                    </li>
                  </ul>
                </nav>
                <div className="nav-overlay" onClick={() => setMenuOpen(false)} />
              </div>
            </div>
          </div>
        </div>

        <main className="article--page article--main page type-page hentry">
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
              <h2 id="home-hero-title" className="home-hero__title home-reveal home-reveal--two">{homeContent.title}</h2>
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
            <div className="home-story__inner">
              <p className="home-story__eyebrow">{homeContent.storyEyebrow}</p>
              <h2 id="home-story-title" className="home-story__title">{homeContent.storyTitle}</h2>
              <p className="home-story__text">{homeContent.storyText}</p>
              <Link className="home-story__link" to="/over-ons">{homeContent.storyLinkLabel}</Link>
            </div>
          </section>
          <PlaceholderGallery />
        </main>

        <ImportedFooter />
      </div>
    </>
  );
}

function useHeroParallax(
  hero: React.RefObject<HTMLElement | null>,
  image: React.RefObject<HTMLImageElement | null>,
) {
  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!hero.current || !image.current || !media.matches) {
        image.current?.style.removeProperty("transform");
        return;
      }
      const distance = Math.min(56, Math.max(0, -hero.current.getBoundingClientRect().top * 0.1));
      image.current.style.transform = `translate3d(0, ${distance}px, 0) scale(1.02)`;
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

function ImportedFooter() {
  return (
    <footer className="site-footer">
      <aside className="sidebar sidebar--footer sidebar--footer__accent">
        <div className="container">
          <div className="footer-widget-area col-3">
            <aside className="sidebar">
              <div id="nav_menu-3" className="widget widget--menu widget_nav_menu">
                <h4 className="widget__title widget--menu__title">{siteContent.footer.followTitle}</h4>
                <div className="menu-social-links-container">
                  <ul id="menu-social-links-1" className="menu">
                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-685">
                      <a href="https://www.facebook.com/pages/category/Bar/De-Klander-Muelen-2407513679293358/" rel="noopener" target="_blank">{siteContent.social.facebook}</a>
                    </li>
                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-686">
                      <a href="https://www.tripadvisor.nl/Restaurant_Review-g188627-d8500590-Reviews-In_de_Klander_Muelen-Dordrecht_South_Holland_Province.html" rel="noopener" target="_blank">{siteContent.social.tripadvisor}</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div id="text-7" className="widget widget--menu widget_text">
                <h4 className="widget__title widget--menu__title">{siteContent.footer.contactTitle}</h4>
                <div className="textwidget">
                  <p>{ADDRESS.street}<br />{ADDRESS.postalCity}<br />{PHONE_DISPLAY}</p>
                </div>
              </div>
              <div id="text-8" className="widget widget--menu widget_text">
                <h4 className="widget__title widget--menu__title">{siteContent.footer.linksTitle}</h4>
                <div className="textwidget">
                  <p><Link to="/over-ons">{navigation.overOns.label}</Link></p>
                  <p><a href="http://www.restauranthetbevertje.nl/">{siteContent.footer.partnerLabel}</a></p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </aside>
      <div className="copyright-area copyright-area__dark">
        <div className="container">
          <div className="footer-container">
            <div className="copyright-text">{siteContent.footer.copyright}</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function useImportedLayout() {
  useEffect(() => {
    const sync = () => document.querySelector(".site-header")?.classList.toggle("headroom--not-top", window.innerWidth >= 900);
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);
}
