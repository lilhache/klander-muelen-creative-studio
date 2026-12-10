import { useEffect, useState, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import repairCSS from "../styles/import-repairs.css?raw";
import capturedCSS from "../styles/pages/index.css?raw";
import { regularMenuColumns, sharingMenuColumns, type MenuColumnsData, type MenuSectionData } from "@/lib/menu-data";

export const Route = createFileRoute("/menu")({
  head: () => ({ meta: [{ title: "Menu | Restaurant de Klandermuelen" }, { name: "description", content: "De menukaart van Restaurant de Klandermuelen in Dordrecht: lunch, voorgerechten, hoofdgerechten en sharing is caring." }, { property: "og:title", content: "Menu | Restaurant de Klandermuelen" }, { property: "og:description", content: "De menukaart van Restaurant de Klandermuelen in Dordrecht: lunch, voorgerechten, hoofdgerechten en sharing is caring." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  staticData: { importedDocument: { html: { "className": "video supports flexbox is--loaded", "lang": "nl" }, body: { "className": "page header--sticky", "data-color": "#C59D5F", "data-smoothscrolling": "" } } },
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.documentElement.classList.toggle("navigation--is-visible", menuOpen);
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuTrigger.current?.focus(); } };
    document.addEventListener("keydown", close);
    return () => { document.documentElement.classList.remove("navigation--is-visible"); document.removeEventListener("keydown", close); };
  }, [menuOpen]);
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <style>{repairCSS}</style>
      <div id="page" className={"page"}>
        <div className={"site-header header--inversed js-header"}>
          <div className={"\x63ontainer"}>
            <div className={"flexbox"}>
              <div className={"flexbox__item"}>
                <button ref={menuTrigger} aria-label={menuOpen ? "Sluit navigatie" : "Open navigatie"} aria-expanded={menuOpen} aria-controls="js-navigation--main" onClick={() => setMenuOpen(!menuOpen)} className={"nav-trigger  js-nav-trigger"}>
                  <span className={"nav-icon"} />
                </button>
              </div>
              <div className={"flexbox__item  branding-container"}>
                <div className={"site-header__branding"}>
                  <h1 className={"site-title site-title--image"}>
                    <a className={"site-logo  site-logo--image"} href="/" rel="home" title="Restaurant de Klandermuelen">{"\n\t\t\t\t"}<img className={"site-logo-img--light"} src="/site-assets/d648204973de2c5d.png" alt="Restaurant de Klandermuelen" {...({ rel: "logo" } as any)} />{"\n\t\t\t\t\t\t\t\t\t"}<img className={"site-logo-img--dark"} src="/site-assets/646dfdb65bb6c89b.png" alt="Restaurant de Klandermuelen" {...({ rel: "logo" } as any)} />{"\n\t\t\t\t\t\t\t"}</a>
                  </h1>
                </div>
              </div>
              <div className={"flexbox__item"}>
                <nav className={"navigation  navigation--main"} id="js-navigation--main">
                  <h2 className={"accessibility"}>Primary Navigation</h2>
                  <ul id="menu-main-menu-2" className={"nav  nav--main  nav--items-menu"}>
                    <li id="menu-item-727" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-home menu-item-727"}>
                      <a href="/">Home</a>
                    </li>
                    <li id="menu-item-over-ons" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-over-ons"}>
                      <a href="/over-ons">Over ons</a>
                    </li>
                    <li id="menu-item-963" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-963"}>
                      <a aria-current="page" href="/menu">Menu</a>
                    </li>
                    <li id="menu-item-reserveren" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-reserveren"}>
                      <a href="/reserveren">Reserveren</a>
                    </li>
                    <li id="menu-item-730" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-730"}>
                      <a href="/contact">Contact</a>
                    </li>
                  </ul>
                  <ul id="menu-social-links" className={"nav--main  nav--items-social  nav"}>
                    <li id="menu-item-685" className={"menu-item menu-item-type-custom menu-item-object-custom menu-item-685"}>
                      <a href="https://www.facebook.com/pages/category/Bar/De-Klander-Muelen-2407513679293358/" rel="noopener" target="_blank">
                        <span className={"screen-reader-text"}>facebook</span>
                      </a>
                    </li>
                    <li id="menu-item-686" className={"menu-item menu-item-type-custom menu-item-object-custom menu-item-686"}>
                      <a href="https://www.tripadvisor.nl/Restaurant_Review-g188627-d8500590-Reviews-In_de_Klander_Muelen-Dordrecht_South_Holland_Province.html" rel="noopener" target="_blank">
                        <span className={"screen-reader-text"}>tripadvisor</span>
                      </a>
                    </li>
                  </ul>
                </nav>
                <div className={"nav-overlay"} onClick={() => setMenuOpen(false)} />
              </div>
            </div>
          </div>
        </div>
        <article className={"article--page article--main \x62order-simple page type-page hentry imported-menu"}>
          <section className={"article__content"}>
            <div className={"\x63ontainer"}>
              <section className={"page__content  cf"}>
                <MenuDocument title="Menukaart" columns={regularMenuColumns} />
                <MenuDocument
                  title="Sharing is caring"
                  columns={sharingMenuColumns}
                  serviceNote="Alle sharing is caring gerechten zijn tot 21.30 uur te bestellen"
                />
              </section>
            </div>
          </section>
        </article>
        <ImportedFooter />
      </div>
    </>
  );
}

function MenuDocument({
  title,
  columns,
  serviceNote,
}: {
  title: string;
  columns: MenuColumnsData;
  serviceNote?: string;
}) {
  return (
    <>
      <hgroup className={"pixcode  pixcode--heading article__headline"}>
        <h1 className={"headline__primary"}>{title}</h1>
      </hgroup>
      <div className={"pixcode  pixcode--separator  separator separator--flower separator_color--color"}>✻</div>
      <div className={"pixcode  pixcode--grid  \x67rid"}>
        {columns.map((sections, columnIndex) => (
          <div className={"grid__item six-twelfths palm-one-whole"} key={columnIndex}>
            <div className={"menu-list menu-list__dotted"}>
              {sections.map((section) => (
                <MenuSection key={section.title} section={section} />
              ))}
            </div>
          </div>
        ))}
      </div>
      {serviceNote ? <p className={"imported-menu__service-note"}>{serviceNote}</p> : null}
      <p className={"imported-menu__allergy"}>
        <strong>Heeft u een voedselallergie?</strong><br />
        Niet alle ingrediënten staan op onze menukaart.<br />
        Heeft u een allergie? Laat het ons weten!
      </p>
      <div className={"pixcode  pixcode--separator  separator separator--flower"}>✻</div>
    </>
  );
}

function MenuSection({ section }: { section: MenuSectionData }) {
  return (
    <>
      <h2 className={"menu-list__title"}>{section.title}</h2>
      <hr className={"separator"} />
      {section.note ? <p className={"menu-list__note"}>{section.note}</p> : null}
      <ul className={"menu-list__items"}>
        {section.items.map((item) => (
          <li className={"menu-list__item"} key={item.name}>
            <h4 className={"menu-list__item-title"}>
              <span className={"item_title"}>{item.name}</span>
              <span className={"dots"} />
            </h4>
            {item.description?.map((line) => (
              <p className={"menu-list__item-desc"} key={line}>
                <span className={"desc__content"}>{line}</span>
              </p>
            ))}
            <span className={"dots"} />
            <span className={"menu-list__item-price"}>{item.price}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function ImportedFooter() {
  return (
    <footer className={"site-footer "}>
      <aside className={"sidebar  sidebar--footer sidebar--footer__accent"}>
        <div className={"\x63ontainer"}>
          <div className={"footer-widget-area  \x63ol-3  "}>
            <aside className={"sidebar"}>
              <div id="nav_menu-3" className={"widget widget--menu widget_nav_menu"}>
                <h4 className={"widget__title widget--menu__title"}>Volg ons</h4>
                <div className={"menu-social-links-container"}>
                  <ul id="menu-social-links-1" className={"menu"}>
                    <li className={"menu-item menu-item-type-custom menu-item-object-custom menu-item-685"}>
                      <a href="https://www.facebook.com/pages/category/Bar/De-Klander-Muelen-2407513679293358/" rel="noopener" target="_blank">facebook</a>
                    </li>
                    <li className={"menu-item menu-item-type-custom menu-item-object-custom menu-item-686"}>
                      <a href="https://www.tripadvisor.nl/Restaurant_Review-g188627-d8500590-Reviews-In_de_Klander_Muelen-Dordrecht_South_Holland_Province.html" rel="noopener" target="_blank">tripadvisor</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div id="text-7" className={"widget widget--menu widget_text"}>
                <h4 className={"widget__title widget--menu__title"}>Contact</h4>
                <div className={"textwidget"}>
                  <p>Statenplein 149-150<br />
    3311 NH Dordrecht<br />
    078 635 6338</p>
                </div>
              </div>
              <div id="text-8" className={"widget widget--menu widget_text"}>
                <h4 className={"widget__title widget--menu__title"}>Links</h4>
                <div className={"textwidget"}>
                  <p>
                    <a href="/over-ons">Over ons</a>
                  </p>
                  <p>
                    <a href="http://www.restauranthetbevertje.nl/">Restaurant ’t Bevertje</a>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </aside>
      <div className={"copyright-area copyright-area__dark"}>
        <svg className={"blurp--bottom"} width="192" height="61" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 160.7 61.5" xmlSpace="preserve" style={{ transform: "translate3d(0px, 40px, 0px) scale(0.5, 0.5)" }} {...({ version: "1.1", "enable-background": "new 0 0 160.7 61.5" } as any)}>
          <path fill="#FFFFFF" d="M80.3,61.5c0,0,22.1-2.7,43.1-5.4s41-5.4,36.6-5.4c-21.7,0-34.1-12.7-44.9-25.4S95.3,0,80.3,0c-15,0-24.1,12.7-34.9,25.4S22.3,50.8,0.6,50.8c-4.3,0-6.5,0,3.5,1.3S36.2,56.1,80.3,61.5z" />
        </svg>
        <div className={"btn--top"}>
          <a className={"btn--top_text"} href="#" aria-label="Naar boven" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{"\n\t\t\t\t\t"}<span className={"btn__arrow btn__arrow--top"} style={{ opacity: "1", transform: "matrix(0.70711, 0.7071, -0.7071, 0.70711, -5, 15)" }} />{"\n\t\t\t\t\t"}<span className={"btn__arrow btn__arrow--bottom"} style={{ opacity: "1", transform: "matrix(0.70711, 0.7071, -0.7071, 0.70711, -5, 15)" }} />{"\n\t\t\t\t"}</a>
        </div>
        <div className={"\x63ontainer"}>
          <div className={"footer-container"}>
            <div className={"copyright-text"}>© Klandermuelen</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function useImportedLayout() {
  useEffect(() => {
    // Mirrors the source theme: wide screens keep the solid header, narrow screens keep the header as rendered.
    const sync = () => document.querySelector(".site-header")?.classList.toggle("headroom--not-top", window.innerWidth >= 900);
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);
}
