import { Fragment, useEffect, useState, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { siteContent } from "@/data/site";
import { navigation } from "@/data/navigation";
import { pageMeta } from "@/lib/page-meta";
import { reserverenContent } from "@/data/reserveren";
import { siteImages } from "@/data/images";
import { formatOpeningDay, openingHours } from "@/data/opening-hours";
import repairCSS from "../styles/import-repairs.css?raw";
import capturedCSS from "../styles/pages/index.css?raw";
import { LocationContact } from "@/components/LocationContact";
import { openBooking } from "@/lib/booking";
import { ADDRESS, PHONE_DISPLAY, MAPS_HREF } from "@/lib/contact-links";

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
        <SiteHeader />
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
                  <a href={MAPS_HREF} target="_blank" rel="noopener noreferrer">{siteContent.map.openInMaps}</a></p>
                <LocationContact callLabel={reserverenContent.callLabel} whatsappLabel={reserverenContent.whatsappLabel} />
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
