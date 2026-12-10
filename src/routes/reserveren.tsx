import { Fragment, useEffect, useState, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { siteContent } from "@/data/site";
import { navigation } from "@/data/navigation";
import { pageMeta } from "@/lib/page-meta";
import { reserverenContent } from "@/data/reserveren";
import { formatOpeningDay, openingHours } from "@/data/opening-hours";
import repairCSS from "../styles/import-repairs.css?raw";
import capturedCSS from "../styles/pages/index.css?raw";
import { LocationMap } from "@/components/LocationMap";
import { openBooking } from "@/lib/booking";
import { ADDRESS, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF, MAPS_HREF } from "@/lib/contact-links";

export const Route = createFileRoute("/reserveren")({
  head: () => ({ meta: pageMeta(reserverenContent.meta, "summary") }),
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
                <button ref={menuTrigger} aria-label={menuOpen ? siteContent.header.closeNavigation : siteContent.header.openNavigation} aria-expanded={menuOpen} aria-controls="js-navigation--main" onClick={() => setMenuOpen(!menuOpen)} className={"nav-trigger  js-nav-trigger"}>
                  <span className={"nav-icon"} />
                </button>
              </div>
              <div className={"flexbox__item  branding-container"}>
                <div className={"site-header__branding"}>
                  <h1 className={"site-title site-title--image"}>
                    <a className={"site-logo  site-logo--image"} href="/" rel="home" title={siteContent.name}>{"\n\t\t\t\t"}<img className={"site-logo-img--light"} src="/site-assets/d648204973de2c5d.png" alt={siteContent.name} {...({ rel: "logo" } as any)} />{"\n\t\t\t\t\t\t\t\t\t"}<img className={"site-logo-img--dark"} src="/site-assets/646dfdb65bb6c89b.png" alt={siteContent.name} {...({ rel: "logo" } as any)} />{"\n\t\t\t\t\t\t\t"}</a>
                  </h1>
                </div>
              </div>
              <div className={"flexbox__item"}>
                <nav className={"navigation  navigation--main"} id="js-navigation--main">
                  <h2 className={"accessibility"}>{siteContent.header.navigationTitle}</h2>
                  <ul id="menu-main-menu-2" className={"nav  nav--main  nav--items-menu"}>
                    <li id="menu-item-727" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-home menu-item-727"}>
                      <a href="/">{navigation.home.label}</a>
                    </li>
                    <li id="menu-item-over-ons" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-over-ons"}>
                      <a href="/over-ons">{navigation.overOns.label}</a>
                    </li>
                    <li id="menu-item-963" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-963"}>
                      <a href="/menu">{navigation.menu.label}</a>
                    </li>
                    <li id="menu-item-reserveren" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-reserveren"}>
                      <a aria-current="page" href="/reserveren">{navigation.reserveren.label}</a>
                    </li>
                    <li id="menu-item-730" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-730"}>
                      <a href="/contact">{navigation.contact.label}</a>
                    </li>
                  </ul>
                  <ul id="menu-social-links" className={"nav--main  nav--items-social  nav"}>
                    <li id="menu-item-685" className={"menu-item menu-item-type-custom menu-item-object-custom menu-item-685"}>
                      <a href="https://www.facebook.com/pages/category/Bar/De-Klander-Muelen-2407513679293358/" rel="noopener" target="_blank">
                        <span className={"screen-reader-text"}>{siteContent.social.facebook}</span>
                      </a>
                    </li>
                    <li id="menu-item-686" className={"menu-item menu-item-type-custom menu-item-object-custom menu-item-686"}>
                      <a href="https://www.tripadvisor.nl/Restaurant_Review-g188627-d8500590-Reviews-In_de_Klander_Muelen-Dordrecht_South_Holland_Province.html" rel="noopener" target="_blank">
                        <span className={"screen-reader-text"}>{siteContent.social.tripadvisor}</span>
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
                <hgroup className={"pixcode  pixcode--heading article__headline"}>
                  <h1 className={"headline__primary"}>{reserverenContent.title}</h1>
                </hgroup>
                <div className={"pixcode  pixcode--separator  separator separator--flower separator_color--color"}>✻</div>
                <div className={"reserve"}>
                  <div className={"reserve__panel reserve__panel--main"}>
                    <h3 className={"flush--top"}>{reserverenContent.online.title}</h3>
                    <p>{reserverenContent.online.intro}</p>
                    <ol className={"reserve__steps"}>
                      {reserverenContent.online.steps.map((step) => (
                        <li key={step.title}><strong>{step.title}</strong><span>{step.text}</span></li>
                      ))}
                    </ol>
                    <button type="button" className={"btn btn--primary reserve__btn"} onClick={() => openBooking()}>{reserverenContent.online.buttonLabel}</button>
                  </div>
                  <div className={"reserve__panel"}>
                    <h3 className={"flush--top"}>{openingHours.title}</h3>
                    <p>{openingHours.days.map((entry, index) => (
                      <Fragment key={entry.day}>{index > 0 ? <br /> : null}{formatOpeningDay(entry)}</Fragment>
                    ))}</p>
                    <h3>{reserverenContent.personal.title}</h3>
                    <p>{reserverenContent.personal.text}</p>
                  </div>
                </div>
                <div className={"pixcode  pixcode--separator  separator separator--flower"}>✻</div>
                <h3 className={"reserve__location-title"}>{reserverenContent.location.title}</h3>
                <p className={"reserve__address"}><strong>{siteContent.restaurantName}</strong><br />{ADDRESS.street}<br />{ADDRESS.postalCity}<br />
                  <a href={MAPS_HREF} target="_blank" rel="noopener">{siteContent.map.openInMaps}</a></p>
                <LocationMap />
                <div className={"reserve__contact"}>
                  <a className={"btn reserve__btn reserve__btn--call"} href={PHONE_HREF}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8z" /></svg>
                    <span>{reserverenContent.callLabel} {PHONE_DISPLAY}</span>
                  </a>
                  <a className={"btn reserve__btn reserve__btn--whatsapp"} href={WHATSAPP_HREF} target="_blank" rel="noopener">
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.46-.72-1.68-.8-.23-.08-.4-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-1.98-1.22 7.4 7.4 0 0 1-1.37-1.7c-.14-.25 0-.38.1-.5.12-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.3-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.42h-.48c-.16 0-.43.06-.65.3-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.16 1.74 2.65 4.2 3.72.6.25 1.05.4 1.4.52.6.19 1.13.16 1.56.1.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28z" /></svg>
                    <span>{reserverenContent.whatsappLabel} {PHONE_DISPLAY}</span>
                  </a>
                </div>
              </section>
            </div>
          </section>
        </article>
        <ImportedFooter />
      </div>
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
                <h4 className={"widget__title widget--menu__title"}>{siteContent.footer.followTitle}</h4>
                <div className={"menu-social-links-container"}>
                  <ul id="menu-social-links-1" className={"menu"}>
                    <li className={"menu-item menu-item-type-custom menu-item-object-custom menu-item-685"}>
                      <a href="https://www.facebook.com/pages/category/Bar/De-Klander-Muelen-2407513679293358/" rel="noopener" target="_blank">{siteContent.social.facebook}</a>
                    </li>
                    <li className={"menu-item menu-item-type-custom menu-item-object-custom menu-item-686"}>
                      <a href="https://www.tripadvisor.nl/Restaurant_Review-g188627-d8500590-Reviews-In_de_Klander_Muelen-Dordrecht_South_Holland_Province.html" rel="noopener" target="_blank">{siteContent.social.tripadvisor}</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div id="text-7" className={"widget widget--menu widget_text"}>
                <h4 className={"widget__title widget--menu__title"}>{siteContent.footer.contactTitle}</h4>
                <div className={"textwidget"}>
                  <p>{ADDRESS.street}<br />{ADDRESS.postalCity}<br />{PHONE_DISPLAY}</p>
                </div>
              </div>
              <div id="text-8" className={"widget widget--menu widget_text"}>
                <h4 className={"widget__title widget--menu__title"}>{siteContent.footer.linksTitle}</h4>
                <div className={"textwidget"}>
                  <p>
                    <a href="/over-ons">{navigation.overOns.label}</a>
                  </p>
                  <p>
                    <a href="http://www.restauranthetbevertje.nl/">{siteContent.footer.partnerLabel}</a>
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
          <a className={"btn--top_text"} href="#" aria-label={siteContent.footer.backToTop} onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{"\n\t\t\t\t\t"}<span className={"btn__arrow btn__arrow--top"} style={{ opacity: "1", transform: "matrix(0.70711, 0.7071, -0.7071, 0.70711, -5, 15)" }} />{"\n\t\t\t\t\t"}<span className={"btn__arrow btn__arrow--bottom"} style={{ opacity: "1", transform: "matrix(0.70711, 0.7071, -0.7071, 0.70711, -5, 15)" }} />{"\n\t\t\t\t"}</a>
        </div>
        <div className={"\x63ontainer"}>
          <div className={"footer-container"}>
            <div className={"copyright-text"}>{siteContent.footer.copyright}</div>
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
