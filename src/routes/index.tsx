import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import repairCSS from "../styles/import-repairs.css?raw";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Home | Restaurant de Klandermuelen" },
      { name: "description", content: "Welkom bij Restaurant de Klandermuelen in Dordrecht." },
      { property: "og:title", content: "Home | Restaurant de Klandermuelen" },
      { property: "og:description", content: "Welkom bij Restaurant de Klandermuelen in Dordrecht." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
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

  return (
    <>
      <style>{capturedCSS}</style>
      <style>{repairCSS}</style>
      <div id="page" className="page">
        <div className="site-header header--inversed js-header">
          <div className="container">
            <div className="flexbox">
              <div className="flexbox__item">
                <button
                  ref={menuTrigger}
                  aria-label={menuOpen ? "Sluit navigatie" : "Open navigatie"}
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
                    <Link className="site-logo site-logo--image" to="/" rel="home" title="Restaurant de Klandermuelen">
                      <img className="site-logo-img--light" src="/site-assets/d648204973de2c5d.png" alt="Restaurant de Klandermuelen" />
                      <img className="site-logo-img--dark" src="/site-assets/646dfdb65bb6c89b.png" alt="Restaurant de Klandermuelen" />
                    </Link>
                  </h1>
                </div>
              </div>
              <div className="flexbox__item">
                <nav className="navigation navigation--main" id="js-navigation--main">
                  <h2 className="accessibility">Primary Navigation</h2>
                  <ul id="menu-main-menu-2" className="nav nav--main nav--items-menu">
                    <li id="menu-item-727" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-home current-menu-item page_item page-item-5 current_page_item menu-item-727">
                      <Link aria-current="page" to="/">Home</Link>
                    </li>
                    <li id="menu-item-over-ons" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-over-ons">
                      <Link to="/over-ons">Over ons</Link>
                    </li>
                    <li id="menu-item-963" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-963">
                      <Link to="/menu">Menu</Link>
                    </li>
                    <li id="menu-item-reserveren" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-reserveren">
                      <Link to="/reserveren">Reserveren</Link>
                    </li>
                    <li id="menu-item-730" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-730">
                      <Link to="/contact">Contact</Link>
                    </li>
                  </ul>
                  <ul id="menu-social-links" className="nav--main nav--items-social nav">
                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-685">
                      <a href="https://www.facebook.com/pages/category/Bar/De-Klander-Muelen-2407513679293358/" rel="noopener" target="_blank">
                        <span className="screen-reader-text">facebook</span>
                      </a>
                    </li>
                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-686">
                      <a href="https://www.tripadvisor.nl/Restaurant_Review-g188627-d8500590-Reviews-In_de_Klander_Muelen-Dordrecht_South_Holland_Province.html" rel="noopener" target="_blank">
                        <span className="screen-reader-text">tripadvisor</span>
                      </a>
                    </li>
                  </ul>
                </nav>
                <div className="nav-overlay" onClick={() => setMenuOpen(false)} />
              </div>
            </div>
          </div>
        </div>

        <main className="article--page article--main border-simple page type-page hentry imported-menu">
          <section className="article__content">
            <div className="container">
              <section className="page__content cf">
                <hgroup className="pixcode pixcode--heading article__headline">
                  <h1 className="headline__primary">Welkom bij De Klander Muelen</h1>
                </hgroup>
                <div className="pixcode pixcode--separator separator separator--flower separator_color--color">✻</div>
                <p style={{ textAlign: "center" }}>Deze pagina wordt binnenkort vernieuwd.</p>
              </section>
            </div>
          </section>
        </main>

        <ImportedFooter />
      </div>
    </>
  );
}

function ImportedFooter() {
  return (
    <footer className="site-footer">
      <aside className="sidebar sidebar--footer sidebar--footer__accent">
        <div className="container">
          <div className="footer-widget-area col-3">
            <aside className="sidebar">
              <div id="nav_menu-3" className="widget widget--menu widget_nav_menu">
                <h4 className="widget__title widget--menu__title">Volg ons</h4>
                <div className="menu-social-links-container">
                  <ul id="menu-social-links-1" className="menu">
                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-685">
                      <a href="https://www.facebook.com/pages/category/Bar/De-Klander-Muelen-2407513679293358/" rel="noopener" target="_blank">facebook</a>
                    </li>
                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-686">
                      <a href="https://www.tripadvisor.nl/Restaurant_Review-g188627-d8500590-Reviews-In_de_Klander_Muelen-Dordrecht_South_Holland_Province.html" rel="noopener" target="_blank">tripadvisor</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div id="text-7" className="widget widget--menu widget_text">
                <h4 className="widget__title widget--menu__title">Contact</h4>
                <div className="textwidget">
                  <p>Statenplein 149-150<br />3311 NH Dordrecht<br />078 635 6338</p>
                </div>
              </div>
              <div id="text-8" className="widget widget--menu widget_text">
                <h4 className="widget__title widget--menu__title">Links</h4>
                <div className="textwidget">
                  <p><Link to="/over-ons">Over ons</Link></p>
                  <p><a href="http://www.restauranthetbevertje.nl/">Restaurant ’t Bevertje</a></p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </aside>
      <div className="copyright-area copyright-area__dark">
        <div className="container">
          <div className="footer-container">
            <div className="copyright-text">© Klandermuelen</div>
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
