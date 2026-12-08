import type { CSSProperties } from "react";
import { useEffect, useState, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import repairCSS from "../styles/import-repairs.css?raw";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Restaurant de Klandermuelen | Welkom in Dordrecht" }, { name: "description", content: "Genieten in Dordrecht bij De Klander Muelen: ons verhaal, heerlijke gerechten en een unieke locatie." }, { property: "og:title", content: "Restaurant de Klandermuelen | Welkom in Dordrecht" }, { property: "og:description", content: "Genieten in Dordrecht bij De Klander Muelen: ons verhaal, heerlijke gerechten en een unieke locatie." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "className": "video supports flexbox is--loaded", "lang": "nl" }, body: { "className": "home page header--sticky header--transparent", "data-color": "#C59D5F", "data-smoothscrolling": "" } } },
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
                    <li id="menu-item-727" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-home current-menu-item page_item page-item-5 current_page_item menu-item-727"}>
                      <a aria-current="page" href="/">Home</a>
                    </li>
                    <li id="menu-item-963" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-963"}>
                      <a href="/menu">Menu</a>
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
        <ImportedHeaderWeZijnOpen />
        <ImportedArticleOntdek />
        <a id="ontdek-menu" />
        <header id="post-574-title" className={"c-hero  article__header  article__header--page two-thirds-height"} style={{ minHeight: "576px" }} data-site-import-responsive="73">
          <div className={"c-hero__background c-hero__layer rellax-element"} data-rellax="" data-rellax-container="" style={{ position: "fixed", top: "1399.42px", left: "12px", width: "1497px", height: "696px", transform: "translate3d(0px, -1944px, 0px)" }} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":2592},\"mobile\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":633}}"} data-site-import-responsive="305">
            <img className={"c-hero__image"} data-rellax="" src="/site-assets/3ef4e246731c5598.jpg" alt="Ontdek menu" style={{ position: "absolute", top: "-42px", left: "-84.3531px", width: "1665.71px", height: "780px", transform: "translate3d(0px, 314.289px, 0px) scale(1)" }} data-site-import-responsive="306" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":633}}"} />
          </div>
          <div className={"c-hero__wrapper"}>
            <hgroup className={"article__headline"}>
              <h2 className={"headline__secondary"} style={{ opacity: "1", transform: "matrix(1, 0, 0, 1, 0, 0)" }}><span className={"first-letter"}>H</span>eerlijke</h2>
              <h1 className={"headline__primary"} style={{ marginRight: "-0.1em", letterSpacing: "0.2em", opacity: "1", transform: "matrix(1, 0, 0, 1, 0, 0)" }}>Gerechten</h1>
            </hgroup>
          </div>
        </header>
        <ImportedArticleOntdek2 />
        <a id="unieke-locatie" />
        <header id="post-32-title" className={"c-hero  article__header  article__header--page two-thirds-height"} style={{ minHeight: "576px" }} data-site-import-responsive="108">
          <div className={"c-hero__background c-hero__layer rellax-element"} data-rellax="" data-rellax-container="" style={{ position: "fixed", top: "2602.86px", left: "12px", width: "1497px", height: "696px", transform: "translate3d(0px, -3240px, 0px)" }} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":633}}"} data-site-import-responsive="310">
            <img className={"c-hero__image"} data-rellax="" src="/site-assets/e554652039a72f3f.jpg" alt="Unieke locatie" style={{ position: "absolute", top: "-150.878px", left: "0px", width: "1497px", height: "997.756px", transform: "translate3d(0px, 360.57px, 0px) scale(1)" }} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":633}}"} data-site-import-responsive="311" />
          </div>
          <div className={"c-hero__wrapper"}>
            <hgroup className={"article__headline"}>
              <h2 className={"headline__secondary"} style={{ opacity: "1", transform: "matrix(1, 0, 0, 1, 0, 0)" }}><span className={"first-letter"}>S</span>feervol</h2>
              <h1 className={"headline__primary"} style={{ marginRight: "-0.1em", letterSpacing: "0.2em", opacity: "1", transform: "matrix(1, 0, 0, 1, 0, 0)" }}>Genieten</h1>
            </hgroup>
          </div>
        </header>
        <ImportedArticleUnieke />
        <ImportedFooter />
        <div className={"\x62order-waves-template"}>
          <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 38 28" width="19px" height="14px" {...({ version: "1.1" } as any)}>
            <defs>
              <pattern id="wavePattern" width="38" height="28" patternUnits="userSpaceOnUse" fill="none">
                <path d="M-8.8817842e-16,-0.000266139407 L-8.8817842e-16,28 C9,28 13,16 19,16 C25,16 29,28 38,28 L38,-0.000266139407 C29,8.67361738e-19 25,12 19,12 C13,12 9,0 -8.8817842e-16,-0.000266139407 Z" id="Path-3" fill="currentColor" />
              </pattern>
            </defs>
            <rect x="-10000" className={"rect-anchor-50-50"} width="20000" height="28" style={{ fill: "url(\"#wavePattern\")" } as CSSProperties} />
          </svg>
        </div>
        <div className={"covers"} />
      </div>

    </>
  );
}

function ImportedHeaderWeZijnOpen() {
  return (
    <header id="post-5-title" className={"c-hero  article__header  article__header--page full-height"} style={{ minHeight: "864px" }} data-site-import-responsive="29">
      <div className={"c-hero__background c-hero__layer rellax-element"} data-rellax="" data-rellax-container="" style={{ position: "fixed", top: "-60px", left: "12px", width: "1497px", height: "984px", transform: "translate3d(0px, 0px, 0px)" }} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":1296},\"mobile\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":1266}}"} data-site-import-responsive="30">
        <img className={"c-hero__image"} data-rellax="" src="/site-assets/79db2e2487524610.jpg" alt="Home Page" style={{ position: "absolute", top: "30px", left: "-132.361px", width: "1761.72px", height: "924px", transform: "translate3d(0px, 0px, 0px) scale(1)" }} data-site-import-responsive="31" />
      </div>
      <div className={"c-hero__wrapper"}>
        <hgroup className={"article__headline"}>
          <h2 className={"headline__secondary"} style={{ opacity: "1", transform: "matrix(1, 0, 0, 1, 0, 0)" }}><span className={"first-letter"}>W</span>e zijn open</h2>
          <h1 className={"headline__primary"} style={{ marginRight: "-0.1em", letterSpacing: "0.2em", opacity: "1", transform: "matrix(1, 0, 0, 1, 0, 0)" }}>De Klander Muelen</h1>
          <div className={"headline__description"} style={{ opacity: "1" }}>
            <div className={"pixcode  pixcode--separator  separator separator--line-flower separator_color--light"} style={{ width: "571.812px" }} data-site-import-responsive="38">
              <div className={"line  \x6cine--left"} style={{ width: "42%", opacity: "1" }} />
              <div className={"line  \x6cine--right"} style={{ width: "42%", opacity: "1" }} />
              <div className={"star"} style={{ opacity: "1", transform: "matrix(1, 0, 0, 1, 0, 0)" }}>✻</div>
              <div className={"arrows"}>
                <div className={"arrow arrow--left"} style={{ opacity: "1" }} />
                <div className={"arrow arrow--right"} style={{ opacity: "1" }} />
              </div>
            </div>
            <h5 style={{ opacity: "1", transform: "matrix(1, 0, 0, 1, 0, 0)" }}>genieten in Dordrecht</h5>
          </div>
        </hgroup>
      </div>
    </header>
  );
}

function ImportedArticleOntdek() {
  return (
    <article id="post-5" className={"article--page article--main article--arrow \x62order-simple post-5 page type-page status-publish has-post-thumbnail hentry"}>
      <section className={"article__content"}>
        <div className={"\x63ontainer"}>
          <section className={"page__content  js-post-gallery  cf"}>
            <div className={"pixcode  pixcode--grid  \x67rid"}>
              <div className={"island grid__item six-twelfths palm-one-whole"}>
                <p style={{ textAlign: "center" }} />
                <hgroup className={"pixcode  pixcode--heading article__headline"}>
                  <h2 className={"headline__secondary"}><span className={"first-letter"}>O</span>ntdek</h2>
                  <h1 className={"headline__primary"}>Ons verhaal</h1>
                </hgroup>
                <p style={{ textAlign: "center" }} />
                <div className={"pixcode  pixcode--separator  separator separator--flower separator_color--color"}>✻</div>
                <p style={{ textAlign: "center" }}>De Klander Muelen bestaat al sinds 1976 en is gevestigd in een 17de-eeuws rijksmonument. Na 43 jaar heeft Han Elzerman besloten het stokje over te dragen aan Bianca, Linsey en Kenneth.</p>
                <p style={{ textAlign: "center" }}>
                  <a className={"pixcode  pixcode--btn  btn  btn--text"}>Lees meer</a>
                </p>
              </div>
              <div className={"grid__item six-twelfths palm-one-whole"}>
                <p> </p>
                <div id="gallery-0" className={"gallery galleryid-5 gallery-columns-1 gallery-size-full"}>
                  <figure className={"gallery-item"}>
                    <div className={"gallery-icon landscape"}>
                      <img width="6000" height="4000" className={"attachment-full \x73ize-full"} alt="" loading="lazy" srcSet="/site-assets/967a9b51616d9a70.jpg 300w, /site-assets/89f55f3c51fd7035.jpg 768w, /site-assets/ef94c8802d205be9.jpg 1024w, /site-assets/423188431bfd3517.jpg 2048w, /site-assets/f95453a2a4364080.jpg 1200w, /site-assets/2616f33272cd16e8.jpg 900w, /site-assets/c2cd659e402c4010.jpg 400w" sizes="(max-width: 6000px) 100vw, 6000px" />
                    </div>
                  </figure>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
      <svg className={"blurp--top"} width="192" height="61" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 160.7 61.5" xmlSpace="preserve" {...({ version: "1.1", "enable-background": "new 0 0 160.7 61.5" } as any)}>
        <path fill="currentColor" d="M80.3,61.5c0,0,22.1-2.7,43.1-5.4s41-5.4,36.6-5.4c-21.7,0-34.1-12.7-44.9-25.4S95.3,0,80.3,0c-15,0-24.1,12.7-34.9,25.4S22.3,50.8,0.6,50.8c-4.3,0-6.5,0,3.5,1.3S36.2,56.1,80.3,61.5z" />
      </svg>
      <div className={"down-arrow down-arrow--bubble"}>
        <div className={"arrow"} />
      </div>
    </article>
  );
}

function ImportedArticleOntdek2() {
  return (
    <article id="post-574" className={"article--page article--main article--subpage \x62order-simple post-574 page type-page status-publish has-post-thumbnail hentry"}>
      <section className={"article__content"}>
        <div className={"\x63ontainer"}>
          <section className={"page__content  js-post-gallery  cf"}>
            <div className={"pixcode  pixcode--grid  \x67rid"}>
              <div className={"island grid__item six-twelfths palm-one-whole"}>
                <p> </p>
                <div className={"\x63ontent--gallery-slideshow"}>
                  <div className={"pixslider pixslider--gallery-slideshow js-pixslider rsAutoHeight rsHor rsFade slider--loaded"} data-arrows="">
                    <div className={"rsOverflow"} style={{ width: "504.5px", height: "336.25px", transition: "height 600ms ease-in-out" } as CSSProperties} data-site-import-responsive="88">
                      <div className={"rsContainer"}>
                        <div style={{ zIndex: "0" }} className={"rsSlide "}>
                          <div className={"gallery-item"} itemScope itemType="http://schema.org/ImageObject" style={{ visibility: "visible", opacity: "1", transition: "opacity 400ms ease-in-out" }}>
                            <img src="/site-assets/b5dcebed041752fb.jpg" className={"attachment-blog-big rsImg rsMainSlideImage"} alt="" itemProp="contentURL" />
                          </div>
                        </div>
                        <div style={{ zIndex: "0", display: "none", opacity: "0" }} className={"rsSlide "}>
                          <div className={"gallery-item"} itemScope itemType="http://schema.org/ImageObject">
                            <img src="/site-assets/f8ee9f43be1f9da9.jpg" className={"attachment-blog-big rsImg rsMainSlideImage"} alt="" itemProp="contentURL" />
                          </div>
                        </div>
                      </div>
                      <div className={"rsArrow rsArrowLeft"} style={{ display: "block" }}>
                        <div className={"rsArrowIcn"} />
                      </div>
                      <div className={"rsArrow rsArrowRight"} style={{ display: "block" }}>
                        <div className={"rsArrowIcn"} />
                      </div>
                    </div>
                    <div style={{ clear: "both", float: "none" }} />
                  </div>
                </div>
              </div>
              <div className={"island grid__item six-twelfths palm-one-whole"}>
                <hgroup className={"pixcode  pixcode--heading article__headline"}>
                  <h2 className={"headline__secondary"}><span className={"first-letter"}>O</span>ntdek</h2>
                  <h1 className={"headline__primary"}>Menu</h1>
                </hgroup>
                <div className={"pixcode  pixcode--separator  separator separator--flower separator_color--dark"}>✻</div>
                <p style={{ textAlign: "center" }}>Voor iedereen die net als wij enorm kunnen genieten van heerlijk eten en gezellig borrelen is De Klander Muelen als karakteristiek restaurant de place to be. Ervaar onze optimale smaakbeleving en ontdek onze gevarieerde en toegankelijke menukaart.</p>
                <p style={{ textAlign: "center" }}>
                  <a className={"pixcode  pixcode--btn  btn  btn--text"} href="/menu">Bekijk de volledige menukaart</a>
                </p>
              </div>
            </div>
          </section>
        </div>
      </section>
    </article>
  );
}

function ImportedArticleUnieke() {
  return (
    <article id="post-32" className={"article--page article--main article--subpage \x62order-simple post-32 page type-page status-publish has-post-thumbnail hentry"}>
      <section className={"article__content"}>
        <div className={"\x63ontainer"}>
          <section className={"page__content  js-post-gallery  cf"}>
            <div className={"pixcode  pixcode--grid  \x67rid"}>
              <div className={"island grid__item six-twelfths palm-one-whole"}>
                <hgroup className={"pixcode  pixcode--heading article__headline"}>
                  <h2 className={"headline__secondary"}><span className={"first-letter"}>U</span>nieke</h2>
                  <h1 className={"headline__primary"}>Locatie</h1>
                </hgroup>
                <div className={"pixcode  pixcode--separator  separator separator--flower separator_color--dark"}>✻</div>
                <p style={{ textAlign: "center" }}>Ons restaurant ligt centraal gelegen aan het Statenplein in een monumentaal pand. De ouderwetse en karakteristieke sferen van het pand zijn doorgevoerd in het restaurant. Naast de uitstraling en het eten zorgt de gastvrijheid van het personeel voor een bijzondere ervaring.</p>
              </div>
              <div className={"grid__item six-twelfths palm-one-whole"}>
                <p> </p>
                <div id="gallery-1" className={"gallery galleryid-32 gallery-columns-2 gallery-size-medium"}>
                  <figure className={"gallery-item"}>
                    <div className={"gallery-icon landscape"}>
                      <img width="300" height="200" src="/site-assets/9a20b298753f2f97.jpg" className={"attachment-medium \x73ize-medium"} alt="" loading="lazy" srcSet="/site-assets/9a20b298753f2f97.jpg 300w, /site-assets/c5f2a09e0ea4947b.jpg 768w, /site-assets/6517c64ad5fef95d.jpg 1024w, /site-assets/b6e46b0900e95e9b.jpg 2048w, /site-assets/09260d64e5320ca6.jpg 1200w, /site-assets/0cc8d4fdcafd3893.jpg 900w, /site-assets/f13b994f3add7495.jpg 400w" sizes="(max-width: 300px) 100vw, 300px" />
                    </div>
                  </figure>
                  <figure className={"gallery-item"}>
                    <div className={"gallery-icon landscape"}>
                      <img width="300" height="200" src="/site-assets/e3f01c80415ca621.jpg" className={"attachment-medium \x73ize-medium"} alt="" loading="lazy" srcSet="/site-assets/e3f01c80415ca621.jpg 300w, /site-assets/b5984bd9c41475ca.jpg 768w, /site-assets/469c1b43f36603b3.jpg 1024w, /site-assets/62120a94dced86da.jpg 2048w, /site-assets/9e28f1a9ddab5b70.jpg 1200w, /site-assets/31559ff84fd8f18c.jpg 900w, /site-assets/4afab2b1923fc25b.jpg 400w, /site-assets/a23ad3644d218acc.jpg 1900w" sizes="(max-width: 300px) 100vw, 300px" />
                    </div>
                  </figure>
                  <figure className={"gallery-item"}>
                    <div className={"gallery-icon landscape"}>
                      <img width="300" height="200" src="/site-assets/75540a36461700bd.jpg" className={"attachment-medium \x73ize-medium"} alt="" loading="lazy" srcSet="/site-assets/75540a36461700bd.jpg 300w, /site-assets/b5986f9895868cb9.jpg 768w, /site-assets/fd88ee2c0b10687a.jpg 1024w, /site-assets/94d82c2fdc6d6dce.jpg 2048w, /site-assets/279518ae63c80947.jpg 1200w, /site-assets/230c269f02ba4ede.jpg 900w, /site-assets/998bccb96ef91627.jpg 400w" sizes="(max-width: 300px) 100vw, 300px" />
                    </div>
                  </figure>
                  <figure className={"gallery-item"}>
                    <div className={"gallery-icon landscape"}>
                      <img width="300" height="200" src="/site-assets/76f5d2d4824023ad.jpg" className={"attachment-medium \x73ize-medium"} alt="" loading="lazy" srcSet="/site-assets/76f5d2d4824023ad.jpg 300w, /site-assets/ee5e05071b63e41b.jpg 768w, /site-assets/6778898378b09b43.jpg 1024w, /site-assets/c7d41db03cda9022.jpg 2048w, /site-assets/0c231b57d8481d4e.jpg 1200w, /site-assets/f4fa778503d6a3d7.jpg 900w, /site-assets/e0881fbc054b9f45.jpg 400w" sizes="(max-width: 300px) 100vw, 300px" />
                    </div>
                  </figure>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </article>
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
    // Mirrors the source theme: on wide screens the header is see-through only while the first page banner is behind it.
    const sync = () => {
      const header = document.querySelector<HTMLElement>(".site-header");
      if (!header) return;
      if (window.innerWidth < 900) { header.classList.remove("headroom--not-top", "headroom--top"); return; }
      const banner = document.querySelector<HTMLElement>(".article__header");
      let overBanner = false;
      if (banner) {
        const start = banner.getBoundingClientRect().top + window.scrollY;
        overBanner = window.scrollY >= start && window.scrollY <= start + banner.offsetHeight - header.offsetHeight;
      }
      header.classList.toggle("headroom--not-top", !overBanner);
      header.classList.toggle("headroom--top", overBanner);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => { window.removeEventListener("scroll", sync); window.removeEventListener("resize", sync); };
  }, []);
}
