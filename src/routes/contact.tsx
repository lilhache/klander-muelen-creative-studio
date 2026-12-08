import type { CSSProperties } from "react";
import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/contact.css?raw";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact | Restaurant de Klandermuelen" }] }),
  staticData: { importedDocument: { html: { "className": "video supports flexbox is--loaded", "lang": "nl" }, body: { "className": "page header--sticky header--transparent", "data-color": "#C59D5F", "data-smoothscrolling": "" } } },
  component: Index,
});

function Index() {
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{width:324px!important;}}}"}</style>
      <div id="page" className={"page"}>
        <div className={"site-header header--inversed js-header headroom--not-top"}>
          <div className={"\x63ontainer"}>
            <div className={"flexbox"}>
              <div className={"flexbox__item"}>
                <button className={"nav-trigger  js-nav-trigger"}>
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
                    <li id="menu-item-963" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-963"}>
                      <a href="/?page_id=69">Menu</a>
                    </li>
                    <li id="menu-item-730" className={"menu-item menu-item-type-post_type menu-item-object-page current-menu-item page_item page-item-116 current_page_item menu-item-730"}>
                      <a aria-current="page" href="#">Contact</a>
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
                <div className={"nav-overlay"} />
              </div>
            </div>
          </div>
        </div>
        <header id="post-116-title" className={"c-hero  article__header  article__header--page half-height"} style={{ minHeight: "432px" }} data-site-import-responsive="29">
          <div className={"c-hero__background c-hero__layer rellax-element"} data-rellax="" data-rellax-container="" style={{ position: "fixed", top: "-60px", left: "12px", width: "1497px", height: "552px", transform: "translate3d(0px, 0px, 0px)" }} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":623}}"} data-site-import-responsive="30">
            <img className={"c-hero__image"} data-rellax="" src="/site-assets/a1a3ca39883dd410.jpg" alt="Contact" style={{ position: "absolute", top: "-253.045px", left: "0px", width: "1497px", height: "1058.09px", transform: "translate3d(0px, 108px, 0px) scale(1)" }} data-site-import-responsive="31" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":623}}"} />
          </div>
          <div className={"c-hero__wrapper"}>
            <hgroup className={"article__headline"}>
              <h2 className={"headline__secondary"} style={{ opacity: "1", transform: "matrix(1, 0, 0, 1, 0, 0)" }}><span className={"first-letter"}>C</span>ontacteer</h2>
              <h1 className={"headline__primary"} style={{ marginRight: "-0.1em", letterSpacing: "0.2em", opacity: "1", transform: "matrix(1, 0, 0, 1, 0, 0)" }}>ons</h1>
            </hgroup>
          </div>
        </header>
        <ImportedArticle />
        <a id="map" />
        <ImportedHeader />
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
      <div className={"c-bully"}>
        <div className={"c-bully__bullet c-bully__bullet--active c-bully__bullet--pop c-bully__bullet--squash"} style={{ top: "0px", transform: "scale(1)" }} data-site-import-responsive="133" />
        <div className={"c-bully__bullet c-bully__bullet--pop"} data-site-import-responsive="134" style={{ transform: "scale(1)" }} />
        <div className={"c-bully__bullet c-bully__bullet--pop"} data-site-import-responsive="135" style={{ transform: "scale(1)" }} />
        <div className={"c-bully__bullet c-bully__bullet--pop"} data-site-import-responsive="136" style={{ transform: "scale(1)" }} />
      </div>
      <div id="gstpln-widget-host" style={{ width: "100%", "--widget-primary": "#515151", "--widget-contrast": "#515151", "--widget-accent": "#7d7d7d" } as CSSProperties} className={"lov-shadow-0"}>
        <div id="gstpln-widget-nwe" data-ce-shadow-root="lov-shadow-0">
          <div translate="no" className={"notranslate"} data-ce-shadow-root="lov-shadow-0">
            <div className={"\x74ext-card-foreground \x62g-widget-primary \x70-3 \x70t-2 \x66lex \x66lex-col \x67ap-2 \x73hadow-lg/\x350 \x62order-0 \x6fverflow-hidden \x73elect-none \x72ounded-none \x70b-1 gp-widget--body \x66ixed \x6d-0 \x68-dvh \x77-full \x78s:\x62ottom-[\x316px] \x62ottom-[\x75nset] \x78s:\x72ight-[\x316px] \x72ight-[\x75nset] \x74op-[\x30] \x78s:\x74op-[\x75nset]"} data-ce-shadow-root="lov-shadow-0">
              <div className={"\x66lex \x6austify-between \x74ext-black \x64ark:\x74ext-white dark"} data-ce-shadow-root="lov-shadow-0">
                <div className={"\x68-[\x324px] \x77-[\x324px]"} data-ce-shadow-root="lov-shadow-0" />
                <span className={"\x74ext-xs \x74ext-primary \x66ont-medium \x63ontent-center"} data-ce-shadow-root="lov-shadow-0">In de Klander Muelen</span>
                <button className={"\x68over:\x63ursor-pointer \x61ctive:\x62g-primary/\x380 \x64ark:\x61ctive:\x62g-widget-accent/\x380 \x69nline-flex \x69tems-center \x6austify-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x74ransition-all \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x73hrink-0 [&\x5fsvg]:\x73hrink-0 \x6futline-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x72ing-[\x33px] \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x68over:\x62g-accent \x68over:\x74ext-accent-foreground \x64ark:\x68over:\x62g-accent/\x350 \x6dr-0 \x73ize-6 \x74ext-primary"} aria-label="Sluiten" data-ce-shadow-root="lov-shadow-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide \x73ize-4 \x70-0 lucide-x-icon lucide-x \x73ize-4 \x70-0"} data-ce-shadow-root="lov-shadow-0">
                    <path d="M18 6 6 18" data-ce-shadow-root="lov-shadow-0" />
                    <path d="m6 6 12 12" data-ce-shadow-root="lov-shadow-0" />
                  </svg>
                </button>
              </div>
              <div className={"\x70-0 \x66lex \x66lex-col \x67row \x74ext-black \x64ark:\x74ext-white \x6din-h-0"} data-ce-shadow-root="lov-shadow-0">
                <div className={"\x67row \x6fverflow-hidden \x68-full \x78s:\x68-auto \x66lex \x66lex-col \x68-auto"} data-site-import-desktop-variant="" data-ce-shadow-root="lov-shadow-0">
                  <div className={"\x66lex \x66lex-col \x67row \x6din-h-0"} data-ce-shadow-root="lov-shadow-0">
                    <div className={"\x66lex \x66lex-col \x67row-0 \x73hrink \x6din-h-0"} data-ce-shadow-root="lov-shadow-0">
                      <div data-state="closed" data-orientation="vertical" className={"\x7a-20"} style={{ opacity: "1" }} data-ce-shadow-root="lov-shadow-0">
                        <h3 data-orientation="vertical" data-state="closed" className={"\x66lex"} data-ce-shadow-root="lov-shadow-0">
                          <button className={"\x68over:\x63ursor-pointer \x61ctive:\x62g-primary/\x380 \x64ark:\x61ctive:\x62g-widget-accent/\x380 \x69tems-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x74ransition-all \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x73hrink-0 [&\x5fsvg]:\x73hrink-0 \x6futline-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x72ing-[\x33px] \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x68over:\x74ext-accent-foreground \x64ark:\x68over:\x62g-accent/\x350 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x74ext-black \x64ark:\x74ext-white \x77-full \x66lex \x6austify-between dark \x62g-widget-accent/\x340 \x68over:\x62g-widget-accent \x62order-b \x62order-b-widget-primary \x72ounded-t-sm \x72ounded-b-none"} data-ce-shadow-root="lov-shadow-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide \x6fpacity-75 lucide-user-round-icon lucide-user-round \x6fpacity-75"} data-ce-shadow-root="lov-shadow-0">
                              <circle cx="12" cy="8" r="5" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M20 21a8 8 0 0 0-16 0" data-ce-shadow-root="lov-shadow-0" />
                            </svg>
                            <div className={"\x74ext-left \x67row"} data-ce-shadow-root="lov-shadow-0">2 gasten</div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide \x70ointer-events-none \x73ize-4 \x73hrink-0 \x67row-0 \x74ransition-transform \x64uration-200 lucide-chevron-down-icon lucide-chevron-down \x70ointer-events-none \x73ize-4 \x73hrink-0 \x67row-0 \x74ransition-transform \x64uration-200"} data-ce-shadow-root="lov-shadow-0">
                              <path d="m6 9 6 6 6-6" data-ce-shadow-root="lov-shadow-0" />
                            </svg>
                          </button>
                        </h3>
                        <div role="region" aria-labelledby="" data-state="closed" data-orientation="vertical" className={"\x72elative \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x63losed]:\x63ombo-accordion-fadeout \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down \x74ext-sm \x70b-0 \x64ata-[\x73tate=\x63losed]:\x6fverflow-hidden \x67row \x6din-h-0 \x6fverflow-y-auto \x72ounded-b-md"} id="reka-collapsible-content-v-36" hidden style={{ "--reka-accordion-content-width": "var(--reka-collapsible-content-width)", "--reka-accordion-content-height": "var(--reka-collapsible-content-height)", "--reka-collapsible-content-height": "0px", "--reka-collapsible-content-width": "0px" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                      </div>
                      <div data-state="closed" data-orientation="vertical" className={"\x7a-15"} style={{ opacity: "1" }} data-ce-shadow-root="lov-shadow-0" {...({ shouldcollapse: "false" } as any)}>
                        <h3 data-orientation="vertical" data-state="closed" className={"\x66lex"} data-ce-shadow-root="lov-shadow-0">
                          <button className={"\x68over:\x63ursor-pointer \x61ctive:\x62g-primary/\x380 \x64ark:\x61ctive:\x62g-widget-accent/\x380 \x69tems-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x74ransition-all \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x73hrink-0 [&\x5fsvg]:\x73hrink-0 \x6futline-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x72ing-[\x33px] \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x68over:\x74ext-accent-foreground \x64ark:\x68over:\x62g-accent/\x350 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x74ext-black \x64ark:\x74ext-white \x77-full \x66lex \x6austify-between dark \x62g-widget-accent/\x340 \x68over:\x62g-widget-accent \x72ounded-none"} data-ce-shadow-root="lov-shadow-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide \x6fpacity-75 lucide-calendar-days-icon lucide-calendar-days \x6fpacity-75"} data-ce-shadow-root="lov-shadow-0">
                              <path d="M8 2v4" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M16 2v4" data-ce-shadow-root="lov-shadow-0" />
                              <rect width="18" height="18" x="3" y="4" rx="2" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M3 10h18" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M8 14h.01" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M12 14h.01" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M16 14h.01" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M8 18h.01" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M12 18h.01" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M16 18h.01" data-ce-shadow-root="lov-shadow-0" />
                            </svg>
                            <div className={"\x74ext-left \x67row"} data-ce-shadow-root="lov-shadow-0">Dinsdag 8 december</div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide \x70ointer-events-none \x73ize-4 \x73hrink-0 \x67row-0 \x74ransition-transform \x64uration-200 lucide-chevron-down-icon lucide-chevron-down \x70ointer-events-none \x73ize-4 \x73hrink-0 \x67row-0 \x74ransition-transform \x64uration-200"} data-ce-shadow-root="lov-shadow-0">
                              <path d="m6 9 6 6 6-6" data-ce-shadow-root="lov-shadow-0" />
                            </svg>
                          </button>
                        </h3>
                        <div role="region" aria-labelledby="" data-state="closed" data-orientation="vertical" className={"\x72elative \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x63losed]:\x63ombo-accordion-fadeout \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down \x74ext-sm \x70b-0 \x64ata-[\x73tate=\x63losed]:\x6fverflow-hidden \x67row \x6din-h-0 \x6fverflow-y-auto \x72ounded-b-md"} id="reka-collapsible-content-v-37" hidden style={{ "--reka-accordion-content-width": "var(--reka-collapsible-content-width)", "--reka-accordion-content-height": "var(--reka-collapsible-content-height)", "--reka-collapsible-content-height": "0px", "--reka-collapsible-content-width": "0px" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                      </div>
                      <div data-state="closed" data-orientation="vertical" className={"\x7a-10 \x66lex \x66lex-col \x6din-h-0"} style={{ opacity: "1" }} data-ce-shadow-root="lov-shadow-0" {...({ shouldcollapse: "false" } as any)}>
                        <h3 data-orientation="vertical" data-state="closed" className={"\x66lex"} data-ce-shadow-root="lov-shadow-0">
                          <button className={"\x68over:\x63ursor-pointer \x61ctive:\x62g-primary/\x380 \x64ark:\x61ctive:\x62g-widget-accent/\x380 \x69tems-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x74ransition-all \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x73hrink-0 [&\x5fsvg]:\x73hrink-0 \x6futline-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x72ing-[\x33px] \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x68over:\x74ext-accent-foreground \x64ark:\x68over:\x62g-accent/\x350 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x74ext-black \x64ark:\x74ext-white \x77-full \x66lex \x6austify-between \x62g-widget-accent/\x340 \x68over:\x62g-widget-accent \x62order-t \x62order-t-widget-primary \x72ounded-t-none \x72ounded-b-sm \x66lex-shrink-0 dark"} data-ce-shadow-root="lov-shadow-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide \x6fpacity-75 lucide-clock-icon lucide-clock \x6fpacity-75"} data-ce-shadow-root="lov-shadow-0">
                              <path d="M12 6v6l4 2" data-ce-shadow-root="lov-shadow-0" />
                              <circle cx="12" cy="12" r="10" data-ce-shadow-root="lov-shadow-0" />
                            </svg>
                            <div className={"\x74ext-left \x67row"} data-ce-shadow-root="lov-shadow-0">
                              <div className={"\x66lex \x66lex-row \x77-full \x6austify-between \x69tems-center"} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x66lex \x66lex-row \x69tems-center"} data-ce-shadow-root="lov-shadow-0">21:00</div>
                              </div>
                            </div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide \x70ointer-events-none \x73ize-4 \x73hrink-0 \x67row-0 \x74ransition-transform \x64uration-200 lucide-chevron-down-icon lucide-chevron-down \x70ointer-events-none \x73ize-4 \x73hrink-0 \x67row-0 \x74ransition-transform \x64uration-200"} data-ce-shadow-root="lov-shadow-0">
                              <path d="m6 9 6 6 6-6" data-ce-shadow-root="lov-shadow-0" />
                            </svg>
                          </button>
                        </h3>
                        <div role="region" aria-labelledby="" data-state="closed" data-orientation="vertical" className={"\x72elative \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x63losed]:\x63ombo-accordion-fadeout \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down \x74ext-sm \x70b-0 \x64ata-[\x73tate=\x63losed]:\x6fverflow-hidden \x67row \x6din-h-0 \x6fverflow-y-auto \x72ounded-b-md"} id="reka-collapsible-content-v-38" hidden style={{ "--reka-accordion-content-width": "var(--reka-collapsible-content-width)", "--reka-accordion-content-height": "var(--reka-collapsible-content-height)", "--reka-collapsible-content-height": "0px", "--reka-collapsible-content-width": "0px" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                      </div>
                    </div>
                    <div className={"\x66lex \x66lex-col \x73hrink-100000 \x6din-h-0 \x6fverflow-auto \x74ransition-opacity \x6dt-0"} data-ce-shadow-root="lov-shadow-0">
                      <div className={"\x62g-widget-primary \x70y-3 \x74ext-center \x66lex \x69tems-center \x73ticky \x74op-0 \x7a-10 \x62g-inherit"} data-ce-shadow-root="lov-shadow-0">
                        <div className={"\x67row-1 \x77-full \x62order-t \x62order-widget-accent"} data-ce-shadow-root="lov-shadow-0" />
                        <div className={"dark \x67row-1 \x73hrink-0 \x72elative \x62g-widget-primary \x70x-2 \x74ext-black/\x380 \x64ark:\x74ext-white/\x380 \x74ext-xs"} data-ce-shadow-root="lov-shadow-0">Beschikbaar voor jouw selectie</div>
                        <div className={"\x67row-1 \x77-full \x62order-t \x62order-widget-accent"} data-ce-shadow-root="lov-shadow-0" />
                      </div>
                      <button className={"\x66ocus-visible:\x72ing-0 \x66ocus:\x62order-widget-accent \x66ocus-visible:\x62order-2 \x66ocus-visible:\x72ounded-md \x6futline-0"} data-ce-shadow-root="lov-shadow-0">
                        <div className={"\x62g-card \x74ext-card-foreground \x66lex \x66lex-col \x67ap-6 group \x72ounded-sm \x70-0 \x73hadow-md \x73hadow-black/\x320 \x62order-1 \x62order-widget-contrast/\x315 \x68over:\x62g-neutral-300 \x61ctive:\x62g-neutral-400 \x74ransition-all \x68over:\x63ursor-pointer \x6dt-8 \x6db-3"} data-ce-shadow-root="lov-shadow-0">
                          <div className={"\x70-2 \x70t-0"} data-ce-shadow-root="lov-shadow-0">
                            <div className={"\x72elative"} style={{ paddingInline: "9px" }} data-ce-shadow-root="lov-shadow-0">
                              <div className={"\x72ounded-sm \x62g-clip-padding \x6fverflow-hidden \x73hadow-lg \x73hadow-black/\x320"} style={{ marginTop: "-32px" }} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x72elative \x77-full \x6fverflow-hidden \x62g-white \x6dl-auto \x6dr-autoobject-fill \x62order-box \x77-100 \x67roup-hover:\x62rightness-80 \x67roup-active:\x62rightness-60 \x74ransition-all \x62rightness-100"} aria-live="polite" style={{ paddingTop: "65.5977%" }} data-ce-shadow-root="lov-shadow-0" {...({ "alt-text": "Borrel" } as any)}>
                                  <div className={"\x61bsolute \x69nset-0"} data-ce-shadow-root="lov-shadow-0">
                                    <img src="/site-assets/c04e2342027aaf9b.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ filter: "blur(24px)", transform: "scale(1.15)", transition: "transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "transform", opacity: "1" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                    <img src="/site-assets/cf7fee206ae9b03d.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ opacity: "1", transition: "opacity 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "opacity" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                  </div>
                                </div>
                              </div>
                              <div className={"\x61bsolute \x72ight-0 \x62ottom-2 \x66lex \x66lex-col \x67ap-1 \x69tems-end"} data-ce-shadow-root="lov-shadow-0" />
                            </div>
                            <p className={"\x74ext-sm \x66ont-bold \x74ext-center \x6dt-2"} data-ce-shadow-root="lov-shadow-0">Borrel</p>
                            <p className={"\x74ext-xs \x74ext-center \x74ext-secondary-foreground \x6dt-1 \x6cine-clamp-2"} data-ce-shadow-root="lov-shadow-0">
                              <span data-ce-shadow-root="lov-shadow-0">Heeft u een voorkeur voor in het restaurant of op het overdekte terras (rookvrij), plaats dan uw voorkeur bij 'opmerkingen'. Wij nemen helaas geen reserveringen aan op ons buitenterras.</span>
                            </p>
                          </div>
                        </div>
                      </button>
                      <button className={"\x66ocus-visible:\x72ing-0 \x66ocus:\x62order-widget-accent \x66ocus-visible:\x62order-2 \x66ocus-visible:\x72ounded-md \x6futline-0"} data-ce-shadow-root="lov-shadow-0">
                        <div className={"\x62g-card \x74ext-card-foreground \x66lex \x66lex-col \x67ap-6 group \x72ounded-sm \x70-0 \x73hadow-md \x73hadow-black/\x320 \x62order-1 \x62order-widget-contrast/\x315 \x68over:\x62g-neutral-300 \x61ctive:\x62g-neutral-400 \x74ransition-all \x68over:\x63ursor-pointer \x6dt-8"} data-ce-shadow-root="lov-shadow-0">
                          <div className={"\x70-2 \x70t-0"} data-ce-shadow-root="lov-shadow-0">
                            <div className={"\x72elative"} style={{ paddingInline: "9px" }} data-ce-shadow-root="lov-shadow-0">
                              <div className={"\x72ounded-sm \x62g-clip-padding \x6fverflow-hidden \x73hadow-lg \x73hadow-black/\x320"} style={{ marginTop: "-32px" }} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x72elative \x77-full \x6fverflow-hidden \x62g-white \x6dl-auto \x6dr-autoobject-fill \x62order-box \x77-100 \x67roup-hover:\x62rightness-80 \x67roup-active:\x62rightness-60 \x74ransition-all \x62rightness-100"} aria-live="polite" style={{ paddingTop: "65.5977%" }} data-ce-shadow-root="lov-shadow-0" {...({ "alt-text": "Diner" } as any)}>
                                  <div className={"\x61bsolute \x69nset-0"} data-ce-shadow-root="lov-shadow-0">
                                    <img src="/site-assets/252ed3dcc95823f1.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ filter: "blur(24px)", transform: "scale(1.15)", transition: "transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "transform", opacity: "1" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                    <img src="/site-assets/110d3682aa102117.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ opacity: "1", transition: "opacity 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "opacity" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                  </div>
                                </div>
                              </div>
                              <div className={"\x61bsolute \x72ight-0 \x62ottom-2 \x66lex \x66lex-col \x67ap-1 \x69tems-end"} data-ce-shadow-root="lov-shadow-0" />
                            </div>
                            <p className={"\x74ext-sm \x66ont-bold \x74ext-center \x6dt-2"} data-ce-shadow-root="lov-shadow-0">Diner</p>
                            <p className={"\x74ext-xs \x74ext-center \x74ext-secondary-foreground \x6dt-1 \x6cine-clamp-2"} data-ce-shadow-root="lov-shadow-0">
                              <span data-ce-shadow-root="lov-shadow-0">Heeft u een voorkeur voor in het restaurant of op het overdekte terras (rookvrij), plaats dan uw voorkeur bij 'opmerkingen'. Wij nemen helaas geen reserveringen aan op ons buitenterras.</span>
                            </p>
                          </div>
                        </div>
                      </button>
                      <div className={"\x62g-widget-primary \x70y-3 \x74ext-center \x66lex \x69tems-center \x73ticky \x74op-0 \x7a-10"} data-ce-shadow-root="lov-shadow-0">
                        <div className={"\x67row-1 \x77-full \x62order-t \x62order-widget-accent"} data-ce-shadow-root="lov-shadow-0" />
                        <div className={"dark \x67row-1 \x73hrink-0 \x72elative \x62g-widget-primary \x70x-2 \x74ext-black/\x380 \x64ark:\x74ext-white/\x380 \x74ext-xs"} data-ce-shadow-root="lov-shadow-0">Andere opties</div>
                        <div className={"\x67row-1 \x77-full \x62order-t \x62order-widget-accent"} data-ce-shadow-root="lov-shadow-0" />
                      </div>
                      <button className={"\x66ocus-visible:\x72ing-0 \x66ocus:\x62order-widget-accent \x66ocus-visible:\x62order-2 \x66ocus-visible:\x72ounded-md \x6futline-0"} data-ce-shadow-root="lov-shadow-0">
                        <div className={"\x62g-card \x74ext-card-foreground \x66lex \x66lex-col \x67ap-6 group \x72ounded-sm \x70-0 \x73hadow-md \x73hadow-black/\x320 \x62order-1 \x62order-widget-contrast/\x315 \x68over:\x62g-neutral-300 \x61ctive:\x62g-neutral-400 \x74ransition-all \x68over:\x63ursor-pointer \x6dt-8 \x6db-3"} data-ce-shadow-root="lov-shadow-0">
                          <div className={"\x70-2 \x70t-0"} data-ce-shadow-root="lov-shadow-0">
                            <div className={"\x72elative"} style={{ paddingInline: "9px" }} data-ce-shadow-root="lov-shadow-0">
                              <div className={"\x72ounded-sm \x62g-clip-padding \x6fverflow-hidden \x73hadow-lg \x73hadow-black/\x320"} style={{ marginTop: "-32px" }} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x72elative \x77-full \x6fverflow-hidden \x62g-white \x6dl-auto \x6dr-autoobject-fill \x62order-box \x77-100 \x67roup-hover:\x62rightness-80 \x67roup-active:\x62rightness-60 \x74ransition-all \x62rightness-100"} aria-live="polite" style={{ paddingTop: "65.5977%" }} data-ce-shadow-root="lov-shadow-0" {...({ "alt-text": "Borrel" } as any)}>
                                  <div className={"\x61bsolute \x69nset-0"} data-ce-shadow-root="lov-shadow-0">
                                    <img src="/site-assets/98c9562fe9ee4fd5.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ filter: "blur(24px)", transform: "scale(1.15)", transition: "transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "transform", opacity: "1" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                    <img src="/site-assets/c7d1f722ff0eca8a.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ opacity: "1", transition: "opacity 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "opacity" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                  </div>
                                </div>
                              </div>
                              <div className={"\x61bsolute \x72ight-0 \x62ottom-2 \x66lex \x66lex-col \x67ap-1 \x69tems-end"} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x69nline-flex \x69tems-center \x6austify-center \x62order \x70x-2 \x70y-0.\x35 \x74ext-xs \x66ont-medium \x77-fit \x77hitespace-nowrap \x73hrink-0 [&>\x73vg]:\x73ize-3 \x67ap-1 [&>\x73vg]:\x70ointer-events-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x72ing-[\x33px] \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x6fverflow-hidden \x62order-transparent [\x61&]:\x68over:\x62g-primary/\x390 dark \x74ext-primary \x62g-widget-contrast \x72ounded-sm \x73hadow-xl \x67roup-hover:\x62rightness-80 \x74ransition-all"} data-ce-shadow-root="lov-shadow-0">Reserveer voor later</div>
                              </div>
                            </div>
                            <p className={"\x74ext-sm \x66ont-bold \x74ext-center \x6dt-2"} data-ce-shadow-root="lov-shadow-0">Borrel</p>
                            <p className={"\x74ext-xs \x74ext-center \x74ext-secondary-foreground \x6dt-1 \x6cine-clamp-2"} data-ce-shadow-root="lov-shadow-0">
                              <span data-ce-shadow-root="lov-shadow-0">Heeft u een voorkeur voor in het restaurant of op het overdekte terras (rookvrij), plaats dan uw voorkeur bij 'opmerkingen'. Wij nemen helaas geen reserveringen aan op ons buitenterras.</span>
                            </p>
                          </div>
                        </div>
                      </button>
                      <button className={"\x66ocus-visible:\x72ing-0 \x66ocus:\x62order-widget-accent \x66ocus-visible:\x62order-2 \x66ocus-visible:\x72ounded-md \x6futline-0"} data-ce-shadow-root="lov-shadow-0">
                        <div className={"\x62g-card \x74ext-card-foreground \x66lex \x66lex-col \x67ap-6 group \x72ounded-sm \x70-0 \x73hadow-md \x73hadow-black/\x320 \x62order-1 \x62order-widget-contrast/\x315 \x68over:\x62g-neutral-300 \x61ctive:\x62g-neutral-400 \x74ransition-all \x68over:\x63ursor-pointer \x6dt-8"} data-ce-shadow-root="lov-shadow-0">
                          <div className={"\x70-2 \x70t-0"} data-ce-shadow-root="lov-shadow-0">
                            <div className={"\x72elative"} style={{ paddingInline: "9px" }} data-ce-shadow-root="lov-shadow-0">
                              <div className={"\x72ounded-sm \x62g-clip-padding \x6fverflow-hidden \x73hadow-lg \x73hadow-black/\x320"} style={{ marginTop: "-32px" }} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x72elative \x77-full \x6fverflow-hidden \x62g-white \x6dl-auto \x6dr-autoobject-fill \x62order-box \x77-100 \x67roup-hover:\x62rightness-80 \x67roup-active:\x62rightness-60 \x74ransition-all \x62rightness-100"} aria-live="polite" style={{ paddingTop: "65.5977%" }} data-ce-shadow-root="lov-shadow-0" {...({ "alt-text": "Lunch" } as any)}>
                                  <div className={"\x61bsolute \x69nset-0"} data-ce-shadow-root="lov-shadow-0">
                                    <img src="/site-assets/a4fedb42dff73dca.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ filter: "blur(24px)", transform: "scale(1.15)", transition: "transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "transform", opacity: "1" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                    <img src="/site-assets/3e365e49ef1fed23.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ opacity: "1", transition: "opacity 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "opacity" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                  </div>
                                </div>
                              </div>
                              <div className={"\x61bsolute \x72ight-0 \x62ottom-2 \x66lex \x66lex-col \x67ap-1 \x69tems-end"} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x69nline-flex \x69tems-center \x6austify-center \x62order \x70x-2 \x70y-0.\x35 \x74ext-xs \x66ont-medium \x77-fit \x77hitespace-nowrap \x73hrink-0 [&>\x73vg]:\x73ize-3 \x67ap-1 [&>\x73vg]:\x70ointer-events-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x72ing-[\x33px] \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x6fverflow-hidden \x62order-transparent [\x61&]:\x68over:\x62g-primary/\x390 dark \x74ext-primary \x62g-widget-contrast \x72ounded-sm \x73hadow-xl \x67roup-hover:\x62rightness-80 \x74ransition-all"} data-ce-shadow-root="lov-shadow-0">Reserveer voor later</div>
                              </div>
                            </div>
                            <p className={"\x74ext-sm \x66ont-bold \x74ext-center \x6dt-2"} data-ce-shadow-root="lov-shadow-0">Lunch</p>
                            <p className={"\x74ext-xs \x74ext-center \x74ext-secondary-foreground \x6dt-1 \x6cine-clamp-2"} data-ce-shadow-root="lov-shadow-0">
                              <span data-ce-shadow-root="lov-shadow-0">Heeft u een voorkeur voor in het restaurant of op het overdekte terras (rookvrij), plaats dan uw voorkeur bij 'opmerkingen'. Wij nemen helaas geen reserveringen aan op ons buitenterras.</span>
                            </p>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
                <div className={"\x67row \x6fverflow-hidden \x68-full \x78s:\x68-auto \x66lex \x66lex-col \x68-auto"} style={{ "--site-import-responsive-display": "flex" } as CSSProperties} data-site-import-mobile-variant="" data-ce-shadow-root="lov-shadow-0">
                  <div className={"\x66lex \x66lex-col \x67row \x6din-h-0"} data-ce-shadow-root="lov-shadow-0">
                    <div className={"\x66lex \x66lex-col \x67row-0 \x73hrink \x6din-h-0"} data-ce-shadow-root="lov-shadow-0">
                      <div data-state="closed" data-orientation="vertical" className={"\x7a-20"} style={{ opacity: "1" }} data-ce-shadow-root="lov-shadow-0">
                        <h3 data-orientation="vertical" data-state="closed" className={"\x66lex"} data-ce-shadow-root="lov-shadow-0">
                          <button className={"\x68over:\x63ursor-pointer \x61ctive:\x62g-primary/\x380 \x64ark:\x61ctive:\x62g-widget-accent/\x380 \x69tems-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x74ransition-all \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x73hrink-0 [&\x5fsvg]:\x73hrink-0 \x6futline-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x72ing-[\x33px] \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x68over:\x74ext-accent-foreground \x64ark:\x68over:\x62g-accent/\x350 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x74ext-black \x64ark:\x74ext-white \x77-full \x66lex \x6austify-between dark \x62g-widget-accent/\x340 \x68over:\x62g-widget-accent \x62order-b \x62order-b-widget-primary \x72ounded-t-sm \x72ounded-b-none"} data-ce-shadow-root="lov-shadow-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide \x6fpacity-75 lucide-user-round-icon lucide-user-round \x6fpacity-75"} data-ce-shadow-root="lov-shadow-0">
                              <circle cx="12" cy="8" r="5" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M20 21a8 8 0 0 0-16 0" data-ce-shadow-root="lov-shadow-0" />
                            </svg>
                            <div className={"\x74ext-left \x67row"} data-ce-shadow-root="lov-shadow-0">2 gasten</div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide \x70ointer-events-none \x73ize-4 \x73hrink-0 \x67row-0 \x74ransition-transform \x64uration-200 lucide-chevron-down-icon lucide-chevron-down \x70ointer-events-none \x73ize-4 \x73hrink-0 \x67row-0 \x74ransition-transform \x64uration-200"} data-ce-shadow-root="lov-shadow-0">
                              <path d="m6 9 6 6 6-6" data-ce-shadow-root="lov-shadow-0" />
                            </svg>
                          </button>
                        </h3>
                        <div role="region" aria-labelledby="" data-state="closed" data-orientation="vertical" className={"\x72elative \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x63losed]:\x63ombo-accordion-fadeout \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down \x74ext-sm \x70b-0 \x64ata-[\x73tate=\x63losed]:\x6fverflow-hidden \x67row \x6din-h-0 \x6fverflow-y-auto \x72ounded-b-md"} id="reka-collapsible-content-v-21" hidden style={{ "--reka-accordion-content-width": "var(--reka-collapsible-content-width)", "--reka-accordion-content-height": "var(--reka-collapsible-content-height)", "--reka-collapsible-content-height": "0px", "--reka-collapsible-content-width": "0px" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                      </div>
                      <div data-state="closed" data-orientation="vertical" className={"\x7a-15"} style={{ opacity: "1" }} data-ce-shadow-root="lov-shadow-0" {...({ shouldcollapse: "false" } as any)}>
                        <h3 data-orientation="vertical" data-state="closed" className={"\x66lex"} data-ce-shadow-root="lov-shadow-0">
                          <button className={"\x68over:\x63ursor-pointer \x61ctive:\x62g-primary/\x380 \x64ark:\x61ctive:\x62g-widget-accent/\x380 \x69tems-center \x67ap-2 \x77hitespace-nowrap \x74ext-sm \x66ont-medium \x74ransition-all \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x73hrink-0 [&\x5fsvg]:\x73hrink-0 \x6futline-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x72ing-[\x33px] \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x68over:\x74ext-accent-foreground \x64ark:\x68over:\x62g-accent/\x350 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x74ext-black \x64ark:\x74ext-white \x77-full \x66lex \x6austify-between dark \x62g-widget-accent/\x340 \x68over:\x62g-widget-accent \x72ounded-none"} data-ce-shadow-root="lov-shadow-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide \x6fpacity-75 lucide-calendar-days-icon lucide-calendar-days \x6fpacity-75"} data-ce-shadow-root="lov-shadow-0">
                              <path d="M8 2v4" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M16 2v4" data-ce-shadow-root="lov-shadow-0" />
                              <rect width="18" height="18" x="3" y="4" rx="2" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M3 10h18" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M8 14h.01" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M12 14h.01" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M16 14h.01" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M8 18h.01" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M12 18h.01" data-ce-shadow-root="lov-shadow-0" />
                              <path d="M16 18h.01" data-ce-shadow-root="lov-shadow-0" />
                            </svg>
                            <div className={"\x74ext-left \x67row"} data-ce-shadow-root="lov-shadow-0">Dinsdag 8 december</div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide \x70ointer-events-none \x73ize-4 \x73hrink-0 \x67row-0 \x74ransition-transform \x64uration-200 lucide-chevron-down-icon lucide-chevron-down \x70ointer-events-none \x73ize-4 \x73hrink-0 \x67row-0 \x74ransition-transform \x64uration-200"} data-ce-shadow-root="lov-shadow-0">
                              <path d="m6 9 6 6 6-6" data-ce-shadow-root="lov-shadow-0" />
                            </svg>
                          </button>
                        </h3>
                        <div role="region" aria-labelledby="" data-state="closed" data-orientation="vertical" className={"\x72elative \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x63losed]:\x63ombo-accordion-fadeout \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down \x74ext-sm \x70b-0 \x64ata-[\x73tate=\x63losed]:\x6fverflow-hidden \x67row \x6din-h-0 \x6fverflow-y-auto \x72ounded-b-md"} id="reka-collapsible-content-v-22" hidden style={{ "--reka-accordion-content-width": "var(--reka-collapsible-content-width)", "--reka-accordion-content-height": "var(--reka-collapsible-content-height)", "--reka-collapsible-content-height": "0px", "--reka-collapsible-content-width": "0px" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                      </div>
                      <div data-state="closed" data-orientation="vertical" className={"\x7a-10 \x66lex \x66lex-col \x6din-h-0"} style={{ opacity: "1" }} data-ce-shadow-root="lov-shadow-0" {...({ shouldcollapse: "false" } as any)}>
                        <h3 data-orientation="vertical" data-state="closed" className={"\x66lex"} data-ce-shadow-root="lov-shadow-0">
                          <button className={"\x68over:\x63ursor-pointer \x61ctive:\x62g-primary/\x380 \x64ark:\x61ctive:\x62g-widget-accent/\x380 \x69tems-center \x67ap-2 \x77hitespace-nowrap \x72ounded-md \x74ext-sm \x66ont-medium \x74ransition-all \x64isabled:\x70ointer-events-none \x64isabled:\x6fpacity-50 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x73hrink-0 [&\x5fsvg]:\x73hrink-0 \x6futline-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x72ing-[\x33px] \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x68over:\x74ext-accent-foreground \x64ark:\x68over:\x62g-accent/\x350 \x68-9 \x70x-4 \x70y-2 \x68as-[>\x73vg]:\x70x-3 \x74ext-black \x64ark:\x74ext-white \x77-full \x66lex \x6austify-between \x62g-widget-accent/\x340 \x68over:\x62g-widget-accent \x62order-t \x62order-t-widget-primary \x72ounded-t-none \x72ounded-b-sm \x66lex-shrink-0 dark"} data-ce-shadow-root="lov-shadow-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide \x6fpacity-75 lucide-clock-icon lucide-clock \x6fpacity-75"} data-ce-shadow-root="lov-shadow-0">
                              <path d="M12 6v6l4 2" data-ce-shadow-root="lov-shadow-0" />
                              <circle cx="12" cy="12" r="10" data-ce-shadow-root="lov-shadow-0" />
                            </svg>
                            <div className={"\x74ext-left \x67row"} data-ce-shadow-root="lov-shadow-0">
                              <div className={"\x66lex \x66lex-row \x77-full \x6austify-between \x69tems-center"} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x66lex \x66lex-row \x69tems-center"} data-ce-shadow-root="lov-shadow-0">21:00</div>
                              </div>
                            </div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={"lucide \x70ointer-events-none \x73ize-4 \x73hrink-0 \x67row-0 \x74ransition-transform \x64uration-200 lucide-chevron-down-icon lucide-chevron-down \x70ointer-events-none \x73ize-4 \x73hrink-0 \x67row-0 \x74ransition-transform \x64uration-200"} data-ce-shadow-root="lov-shadow-0">
                              <path d="m6 9 6 6 6-6" data-ce-shadow-root="lov-shadow-0" />
                            </svg>
                          </button>
                        </h3>
                        <div role="region" aria-labelledby="" data-state="closed" data-orientation="vertical" className={"\x72elative \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x63losed]:\x63ombo-accordion-fadeout \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down \x74ext-sm \x70b-0 \x64ata-[\x73tate=\x63losed]:\x6fverflow-hidden \x67row \x6din-h-0 \x6fverflow-y-auto \x72ounded-b-md"} id="reka-collapsible-content-v-23" hidden style={{ "--reka-accordion-content-width": "var(--reka-collapsible-content-width)", "--reka-accordion-content-height": "var(--reka-collapsible-content-height)", "--reka-collapsible-content-height": "0px", "--reka-collapsible-content-width": "0px" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                      </div>
                    </div>
                    <div className={"\x66lex \x66lex-col \x73hrink-100000 \x6din-h-0 \x6fverflow-auto \x74ransition-opacity \x6dt-0"} data-ce-shadow-root="lov-shadow-0">
                      <div className={"\x62g-widget-primary \x70y-3 \x74ext-center \x66lex \x69tems-center \x73ticky \x74op-0 \x7a-10 \x62g-inherit"} data-ce-shadow-root="lov-shadow-0">
                        <div className={"\x67row-1 \x77-full \x62order-t \x62order-widget-accent"} data-ce-shadow-root="lov-shadow-0" />
                        <div className={"dark \x67row-1 \x73hrink-0 \x72elative \x62g-widget-primary \x70x-2 \x74ext-black/\x380 \x64ark:\x74ext-white/\x380 \x74ext-xs"} data-ce-shadow-root="lov-shadow-0">Beschikbaar voor jouw selectie</div>
                        <div className={"\x67row-1 \x77-full \x62order-t \x62order-widget-accent"} data-ce-shadow-root="lov-shadow-0" />
                      </div>
                      <button className={"\x66ocus-visible:\x72ing-0 \x66ocus:\x62order-widget-accent \x66ocus-visible:\x62order-2 \x66ocus-visible:\x72ounded-md \x6futline-0"} data-ce-shadow-root="lov-shadow-0">
                        <div className={"\x62g-card \x74ext-card-foreground \x66lex \x66lex-col \x67ap-6 group \x72ounded-sm \x70-0 \x73hadow-md \x73hadow-black/\x320 \x62order-1 \x62order-widget-contrast/\x315 \x68over:\x62g-neutral-300 \x61ctive:\x62g-neutral-400 \x74ransition-all \x68over:\x63ursor-pointer \x6dt-8 \x6db-3"} data-ce-shadow-root="lov-shadow-0">
                          <div className={"\x70-2 \x70t-0"} data-ce-shadow-root="lov-shadow-0">
                            <div className={"\x72elative"} style={{ paddingInline: "9px" }} data-ce-shadow-root="lov-shadow-0">
                              <div className={"\x72ounded-sm \x62g-clip-padding \x6fverflow-hidden \x73hadow-lg \x73hadow-black/\x320"} style={{ marginTop: "-32px" }} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x72elative \x77-full \x6fverflow-hidden \x62g-white \x6dl-auto \x6dr-autoobject-fill \x62order-box \x77-100 \x67roup-hover:\x62rightness-80 \x67roup-active:\x62rightness-60 \x74ransition-all \x62rightness-100"} aria-live="polite" style={{ paddingTop: "65.5977%" }} data-ce-shadow-root="lov-shadow-0" {...({ "alt-text": "Borrel" } as any)}>
                                  <div className={"\x61bsolute \x69nset-0"} data-ce-shadow-root="lov-shadow-0">
                                    <img src="/site-assets/c04e2342027aaf9b.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ filter: "blur(24px)", transform: "scale(1.15)", transition: "transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "transform", opacity: "1" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                    <img src="/site-assets/cf7fee206ae9b03d.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ opacity: "1", transition: "opacity 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "opacity" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                  </div>
                                </div>
                              </div>
                              <div className={"\x61bsolute \x72ight-0 \x62ottom-2 \x66lex \x66lex-col \x67ap-1 \x69tems-end"} data-ce-shadow-root="lov-shadow-0" />
                            </div>
                            <p className={"\x74ext-sm \x66ont-bold \x74ext-center \x6dt-2"} data-ce-shadow-root="lov-shadow-0">Borrel</p>
                            <p className={"\x74ext-xs \x74ext-center \x74ext-secondary-foreground \x6dt-1 \x6cine-clamp-2"} data-ce-shadow-root="lov-shadow-0">
                              <span data-ce-shadow-root="lov-shadow-0">Heeft u een voorkeur voor in het restaurant of op het overdekte terras (rookvrij), plaats dan uw voorkeur bij 'opmerkingen'. Wij nemen helaas geen reserveringen aan op ons buitenterras.</span>
                            </p>
                          </div>
                        </div>
                      </button>
                      <button className={"\x66ocus-visible:\x72ing-0 \x66ocus:\x62order-widget-accent \x66ocus-visible:\x62order-2 \x66ocus-visible:\x72ounded-md \x6futline-0"} data-ce-shadow-root="lov-shadow-0">
                        <div className={"\x62g-card \x74ext-card-foreground \x66lex \x66lex-col \x67ap-6 group \x72ounded-sm \x70-0 \x73hadow-md \x73hadow-black/\x320 \x62order-1 \x62order-widget-contrast/\x315 \x68over:\x62g-neutral-300 \x61ctive:\x62g-neutral-400 \x74ransition-all \x68over:\x63ursor-pointer \x6dt-8"} data-ce-shadow-root="lov-shadow-0">
                          <div className={"\x70-2 \x70t-0"} data-ce-shadow-root="lov-shadow-0">
                            <div className={"\x72elative"} style={{ paddingInline: "9px" }} data-ce-shadow-root="lov-shadow-0">
                              <div className={"\x72ounded-sm \x62g-clip-padding \x6fverflow-hidden \x73hadow-lg \x73hadow-black/\x320"} style={{ marginTop: "-32px" }} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x72elative \x77-full \x6fverflow-hidden \x62g-white \x6dl-auto \x6dr-autoobject-fill \x62order-box \x77-100 \x67roup-hover:\x62rightness-80 \x67roup-active:\x62rightness-60 \x74ransition-all \x62rightness-100"} aria-live="polite" style={{ paddingTop: "65.5977%" }} data-ce-shadow-root="lov-shadow-0" {...({ "alt-text": "Diner" } as any)}>
                                  <div className={"\x61bsolute \x69nset-0"} data-ce-shadow-root="lov-shadow-0">
                                    <img src="/site-assets/252ed3dcc95823f1.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ filter: "blur(24px)", transform: "scale(1.15)", transition: "transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "transform", opacity: "1" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                    <img src="/site-assets/110d3682aa102117.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ opacity: "1", transition: "opacity 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "opacity" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                  </div>
                                </div>
                              </div>
                              <div className={"\x61bsolute \x72ight-0 \x62ottom-2 \x66lex \x66lex-col \x67ap-1 \x69tems-end"} data-ce-shadow-root="lov-shadow-0" />
                            </div>
                            <p className={"\x74ext-sm \x66ont-bold \x74ext-center \x6dt-2"} data-ce-shadow-root="lov-shadow-0">Diner</p>
                            <p className={"\x74ext-xs \x74ext-center \x74ext-secondary-foreground \x6dt-1 \x6cine-clamp-2"} data-ce-shadow-root="lov-shadow-0">
                              <span data-ce-shadow-root="lov-shadow-0">Heeft u een voorkeur voor in het restaurant of op het overdekte terras (rookvrij), plaats dan uw voorkeur bij 'opmerkingen'. Wij nemen helaas geen reserveringen aan op ons buitenterras.</span>
                            </p>
                          </div>
                        </div>
                      </button>
                      <div className={"\x62g-widget-primary \x70y-3 \x74ext-center \x66lex \x69tems-center \x73ticky \x74op-0 \x7a-10"} data-ce-shadow-root="lov-shadow-0">
                        <div className={"\x67row-1 \x77-full \x62order-t \x62order-widget-accent"} data-ce-shadow-root="lov-shadow-0" />
                        <div className={"dark \x67row-1 \x73hrink-0 \x72elative \x62g-widget-primary \x70x-2 \x74ext-black/\x380 \x64ark:\x74ext-white/\x380 \x74ext-xs"} data-ce-shadow-root="lov-shadow-0">Andere opties</div>
                        <div className={"\x67row-1 \x77-full \x62order-t \x62order-widget-accent"} data-ce-shadow-root="lov-shadow-0" />
                      </div>
                      <button className={"\x66ocus-visible:\x72ing-0 \x66ocus:\x62order-widget-accent \x66ocus-visible:\x62order-2 \x66ocus-visible:\x72ounded-md \x6futline-0"} data-ce-shadow-root="lov-shadow-0">
                        <div className={"\x62g-card \x74ext-card-foreground \x66lex \x66lex-col \x67ap-6 group \x72ounded-sm \x70-0 \x73hadow-md \x73hadow-black/\x320 \x62order-1 \x62order-widget-contrast/\x315 \x68over:\x62g-neutral-300 \x61ctive:\x62g-neutral-400 \x74ransition-all \x68over:\x63ursor-pointer \x6dt-8 \x6db-3"} data-ce-shadow-root="lov-shadow-0">
                          <div className={"\x70-2 \x70t-0"} data-ce-shadow-root="lov-shadow-0">
                            <div className={"\x72elative"} style={{ paddingInline: "9px" }} data-ce-shadow-root="lov-shadow-0">
                              <div className={"\x72ounded-sm \x62g-clip-padding \x6fverflow-hidden \x73hadow-lg \x73hadow-black/\x320"} style={{ marginTop: "-32px" }} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x72elative \x77-full \x6fverflow-hidden \x62g-white \x6dl-auto \x6dr-autoobject-fill \x62order-box \x77-100 \x67roup-hover:\x62rightness-80 \x67roup-active:\x62rightness-60 \x74ransition-all \x62rightness-100"} aria-live="polite" style={{ paddingTop: "65.5977%" }} data-ce-shadow-root="lov-shadow-0" {...({ "alt-text": "Borrel" } as any)}>
                                  <div className={"\x61bsolute \x69nset-0"} data-ce-shadow-root="lov-shadow-0">
                                    <img src="/site-assets/98c9562fe9ee4fd5.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ filter: "blur(24px)", transform: "scale(1.15)", transition: "transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "transform", opacity: "1" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                    <img src="/site-assets/c7d1f722ff0eca8a.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ opacity: "1", transition: "opacity 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "opacity" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                  </div>
                                </div>
                              </div>
                              <div className={"\x61bsolute \x72ight-0 \x62ottom-2 \x66lex \x66lex-col \x67ap-1 \x69tems-end"} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x69nline-flex \x69tems-center \x6austify-center \x62order \x70x-2 \x70y-0.\x35 \x74ext-xs \x66ont-medium \x77-fit \x77hitespace-nowrap \x73hrink-0 [&>\x73vg]:\x73ize-3 \x67ap-1 [&>\x73vg]:\x70ointer-events-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x72ing-[\x33px] \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x6fverflow-hidden \x62order-transparent [\x61&]:\x68over:\x62g-primary/\x390 dark \x74ext-primary \x62g-widget-contrast \x72ounded-sm \x73hadow-xl \x67roup-hover:\x62rightness-80 \x74ransition-all"} data-ce-shadow-root="lov-shadow-0">Reserveer voor later</div>
                              </div>
                            </div>
                            <p className={"\x74ext-sm \x66ont-bold \x74ext-center \x6dt-2"} data-ce-shadow-root="lov-shadow-0">Borrel</p>
                            <p className={"\x74ext-xs \x74ext-center \x74ext-secondary-foreground \x6dt-1 \x6cine-clamp-2"} data-ce-shadow-root="lov-shadow-0">
                              <span data-ce-shadow-root="lov-shadow-0">Heeft u een voorkeur voor in het restaurant of op het overdekte terras (rookvrij), plaats dan uw voorkeur bij 'opmerkingen'. Wij nemen helaas geen reserveringen aan op ons buitenterras.</span>
                            </p>
                          </div>
                        </div>
                      </button>
                      <button className={"\x66ocus-visible:\x72ing-0 \x66ocus:\x62order-widget-accent \x66ocus-visible:\x62order-2 \x66ocus-visible:\x72ounded-md \x6futline-0"} data-ce-shadow-root="lov-shadow-0">
                        <div className={"\x62g-card \x74ext-card-foreground \x66lex \x66lex-col \x67ap-6 group \x72ounded-sm \x70-0 \x73hadow-md \x73hadow-black/\x320 \x62order-1 \x62order-widget-contrast/\x315 \x68over:\x62g-neutral-300 \x61ctive:\x62g-neutral-400 \x74ransition-all \x68over:\x63ursor-pointer \x6dt-8"} data-ce-shadow-root="lov-shadow-0">
                          <div className={"\x70-2 \x70t-0"} data-ce-shadow-root="lov-shadow-0">
                            <div className={"\x72elative"} style={{ paddingInline: "9px" }} data-ce-shadow-root="lov-shadow-0">
                              <div className={"\x72ounded-sm \x62g-clip-padding \x6fverflow-hidden \x73hadow-lg \x73hadow-black/\x320"} style={{ marginTop: "-32px" }} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x72elative \x77-full \x6fverflow-hidden \x62g-white \x6dl-auto \x6dr-autoobject-fill \x62order-box \x77-100 \x67roup-hover:\x62rightness-80 \x67roup-active:\x62rightness-60 \x74ransition-all \x62rightness-100"} aria-live="polite" style={{ paddingTop: "65.5977%" }} data-ce-shadow-root="lov-shadow-0" {...({ "alt-text": "Lunch" } as any)}>
                                  <div className={"\x61bsolute \x69nset-0"} data-ce-shadow-root="lov-shadow-0">
                                    <img src="/site-assets/a4fedb42dff73dca.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ filter: "blur(24px)", transform: "scale(1.15)", transition: "transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "transform", opacity: "1" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                    <img src="/site-assets/3e365e49ef1fed23.png" alt="" draggable="false" className={"\x61bsolute \x69nset-0 \x77-full \x68-full \x6fbject-cover \x70ointer-events-none \x73elect-none"} style={{ opacity: "1", transition: "opacity 600ms cubic-bezier(0.2, 0.8, 0.2, 1)", willChange: "opacity" } as CSSProperties} data-ce-shadow-root="lov-shadow-0" />
                                  </div>
                                </div>
                              </div>
                              <div className={"\x61bsolute \x72ight-0 \x62ottom-2 \x66lex \x66lex-col \x67ap-1 \x69tems-end"} data-ce-shadow-root="lov-shadow-0">
                                <div className={"\x69nline-flex \x69tems-center \x6austify-center \x62order \x70x-2 \x70y-0.\x35 \x74ext-xs \x66ont-medium \x77-fit \x77hitespace-nowrap \x73hrink-0 [&>\x73vg]:\x73ize-3 \x67ap-1 [&>\x73vg]:\x70ointer-events-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x72ing-[\x33px] \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 \x61ria-invalid:\x62order-destructive \x6fverflow-hidden \x62order-transparent [\x61&]:\x68over:\x62g-primary/\x390 dark \x74ext-primary \x62g-widget-contrast \x72ounded-sm \x73hadow-xl \x67roup-hover:\x62rightness-80 \x74ransition-all"} data-ce-shadow-root="lov-shadow-0">Reserveer voor later</div>
                              </div>
                            </div>
                            <p className={"\x74ext-sm \x66ont-bold \x74ext-center \x6dt-2"} data-ce-shadow-root="lov-shadow-0">Lunch</p>
                            <p className={"\x74ext-xs \x74ext-center \x74ext-secondary-foreground \x6dt-1 \x6cine-clamp-2"} data-ce-shadow-root="lov-shadow-0">
                              <span data-ce-shadow-root="lov-shadow-0">Heeft u een voorkeur voor in het restaurant of op het overdekte terras (rookvrij), plaats dan uw voorkeur bij 'opmerkingen'. Wij nemen helaas geen reserveringen aan op ons buitenterras.</span>
                            </p>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
                <div className={"\x67row-1000 \x78s:\x67row-0 \x73hrink-1000"} data-ce-shadow-root="lov-shadow-0" />
                <div className={"dark \x6austify-center \x70t-2 \x70b-1 \x74ext-black \x64ark:\x74ext-white \x74ext-xs  \x74ext-center \x66lex \x69tems-center"} data-ce-shadow-root="lov-shadow-0">
                  <a className={"\x66lex \x68over:\x6fpacity-80 \x61ctive:\x6fpacity-60"} data-ce-shadow-root="lov-shadow-0" href="https://www.guestplan.com/booking-widget-for-your-restaurant/" rel="noopener noreferrer" target="_blank">
                    <span className={"\x66ont-regular"} style={{ lineHeight: "1.1" }} data-ce-shadow-root="lov-shadow-0">Powered by</span>
                    <img className={"\x6dl-1 \x68-[\x314px]"} src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAbwAAABUCAMAAADODnK2AAAARVBMVEVHcEz///////////////////////////////////////////////////////////////////////////////////////9X1DS3AAAAF3RSTlMAIGCPr8/f7/+/UDAQcH+fb0CAX5CgsLcIob8AAAipSURBVHgB7Z3RlpwgEkCraIVCQQPB/f9P3WwyIx26CtXRWTvH+zZnVIArChTYUAfVo2m1ISKjbfPoerh5C5xvDJWYRiFcnducJQmr4Oa6uMFQDT0i3LybusxwRX03PwytQSu4GjcjreUBF+PG0lpGuLnl3RyFH9ei4As4DL/oHbwVN049WkMfGPv4l4f9GD75J8wNll7Qjx7+TeJcRHh7gn3TkcctDy1V0IO75V0VN7zruP+Why0t097yrshPQyvQt7ztNNZG+MPDruXpjAEWGIjeUV5/aXm5ascdMyz5jLDdnf7FxeUN4/Xlof6yPLvJnU4dwm9c8I25qryB3kDeSF+WRwpkAj1jUij/P11S3kBvIA/pAHm63rAzbBAelb6cvIHeQd54hDzqVsUpdAAeFy8mb6B3kIfmEHkWBBRlWgQRnK4k7ye9hTxFh8ijsPzQbB3UUEZfy9315bUHyUuLyyq0gzpo4RoEeg95SAfJM8LlszuE7wD7lUFe/AWw9EaQJ6eI2+TlgDQ6gN2pqKPk8c9NTzMK1hM+cfK/EEpceLRzkFchiKBv9BwM7pzkjpow4/jUnbcfR7djV5dX5NSaOau+Xyh/mKOg9oGQsYfJi8Cg6ZNmx+OAuyO4m4Ffb2oDsKiyjI2S3tIZ5FLvm8piZFleeBg+oMKXv7f0jM2JmMPk2fr4HA+XJ6nLNEyioWWjUSi5k+W5B70wyPLqYU0dpPL/EBPp6TB5ptpdsXCqvF4Th/FQ8IN4tOBOlscfqXFB3kACA1/+kTJFt10dJ4+w9tRUp8qTI07D2vCG7I6XJx2p+6o8SyIDV/4HleSmkA6UpyoSDJwp7ydxMPYUicjuWHmDeKTpa/I0yfjX8je15erNgfIilHT0yX/OlNdRDc/3RTh5TtNaeYZEDO6Tl09EqpArxh4ob5R7yuRPkccosUkpFRu+Lgd6xrzIS7RaXo3WrZRXmrQVecyh+iB5fOuasoQT5VlmdICxqJKi5j6GgX2X9JM8Nf5G577/jOPlmdF3IXSxpWfiojzT+N79CWhqyjhenk1K+dSWTY8OlGcrAYUeCtLI4rbLU7kmFT9cC7lrzTzh++mPvMwkP0sKddE9z6tnsC5Pe8dPZEROng3cICN9nzzH9UMZcLs8XfQUSns5Y154RuC0T5518IQyNGNr8owXAy+WkRfZ9xDps+Xlhg5nyMslZ0OKfXmVKHatUO+QlyoBFCfLa5z8ejGv8iJ/JBGeLE+fL6/WX0pFNU/57xKXNstr5AltoijK8/BK4MrPT4rmJDow7/7YxMr8mytqIDId0MxGeRpr0/BaktcDg8t9g1Kekm5I8if3Nptcs2fJ69jU+cmfXLfG41flKWBoc0EEeTy5vEX5tdxII7QHykuVoUJ3lrxUq8z0d/KBnmgU7pUn2/A5dyvlYecfjRbljXIjHWE6UF6sDdLPkpdfefGVpkje0F/oxvd75SXgcCb/f0keqji2hjKcPC93FsZD5za7yuIje5Y8syWvkV7QY7dLXgCW/A7h5cnfBuPlBfnJPB4aVehrE9MOKuB+eZvy6rT8QaeN8hywpGxLlhd4c5y8Xr49RsBz43mGt/Dt8mx9Zlr7zfKAxy/J42O4++SdHEmfcvWdIw83yZO3CT42ytPAoxbl9Zo2yAtVedOpa1hUma1vbnnMOEJpvjTb5Jm9La83dJS8s1ePuZxV+93yxJmsbuIq0B/7zmsZeexz27Sj79p98txR8rRQmJluj7yOPzTL07MfVaF8dYTX3p45trdpeXkjPaFH32E+bbs8sAfJG5e2dxncIU/xF8z/KoZyG8Bu0vREOGKcR/VxHtKMibk+dsvrDpKHi3uEWrddXlqaw0j5Vt9BP9FM2iTPAIdamGFJwp4bvVOeO3eXUCDZnijPkagk50+xE/JbUblTc8Dcpl6Y22z5fRuOdsqDeIg8BQJJ3uIlygPDD+6Z+XZn+JrmQKzlz2Z52acsz7ja/u0WWHnCu7zbLc+ZU3fGOi1vrhTltUIsEsZS3op1Mj8+rxE0Y09V5GlOnvyc7mnGs/JQ6Kza3fIgnrsnPdDStmb3KOVNQjdnoBd5gV0wmQmWYs7JACWekSdPcDAVwA6/kZUXeHmK9stz5svyNFSIxXl9ZYMIvhRHo7BWXb3k2CgowZHoWR5pJcUcU/Yp+gFuywezansEVh4vBfUX5IH6sryVkek8k9+7395QPSy3PNJxO2iwIU5ekNt1GIme5eVNJTNDbRFvbqnBMfJIe8wNvL56TO6IBU1fkQdxHNX2L93mMzzUmYjBGHoFuXtIN1H5bLms7MTGWLGbN1LFUrP1f2S4zhZJv946o1f+ocVFt40PIajHynWbJp+H+f7aL+98JHtUkRdIJsvjAz2mta02lIncRY3WRnqD2S+umAZJXqIZ00QfR010eXm5FHUmuf54eXKgpy6Ps5PxX5KnUZQXiOfC8uTJfHk3HRpiGRl52d5+eVEc3vDyoqm7Y+TJ96S215YHONECo5NGGBntOHnZ3l55SR7e8PJUb2R3rDz5njT9dHF5S43PBnHiKtOisDPWpYo7t6g4QUHcuzPWLuyMDZw7uLg8fis//zU5MeacHAjy5I3NCRfvH+Pll7QsD3CqX0mKpDO644XlZTC1VGKsd8AS9WvbrESLJip5vbJqqMBEt/w5c+Pkr0HIV2Lklc5tB3CYvOH0XzTBLtlPg7odfXAgo5oPfzqFxU+0gOuSNXMnICkHDC7k9E2bAkiEqZ030zlhpwSqzwTZK2H4oIfMfJKx8eMchx+4jyzKhezDB/h//C2hOadLOAw9bvylG1w8AZmjGDD0OZulvJwg4o7yu/uHoL4HRt4FibQWf8u7HErTGtoAt7wLEvXb/ujoLQ9Q1fVZBXDLuy5dQ/Xx9C3vyrhuaqmkzeZueRfHBZ+s1f/DjskHB5fmlndzy7vl3dzybm55N7e8W97NLe+/RAuV8PKaZQAAAAAASUVORK5CYII=" data-ce-shadow-root="lov-shadow-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <textarea data-import-mobile-style={"0"} tabIndex={-1} style={{ position: "absolute", inset: "-999px auto auto 0px", border: "0px", padding: "0px", boxSizing: "content-box", overflowWrap: "break-word", overflow: "hidden", transition: "none", fontFamily: "Cabin, \"SF Pro Text\", Frutiger, \"Frutiger Linotype\", Univers, Calibri, \"Gill Sans\", \"Gill Sans MT\", \"Myriad Pro\", Myriad, \"DejaVu Sans Condensed\", \"Liberation Sans\", \"Nimbus Sans L\", Tahoma, Geneva, \"Helvetica Neue\", Helvetica, Arial, sans-serif", fontSize: "16px", fontWeight: "400", fontStyle: "normal", letterSpacing: "0px", textTransform: "none", wordSpacing: "0px", textIndent: "0px", lineHeight: "20.8px", width: "542.5px", height: "0px", minHeight: "0px" } as CSSProperties} className={"autosizejs"} data-site-import-responsive="257" />
    </>
  );
}

function ImportedArticle() {
  return (
    <article id="post-116" className={"article--page article--main \x62order-simple post-116 page type-page status-publish has-post-thumbnail hentry"}>
      <section className={"article__content"}>
        <div className={"\x63ontainer"}>
          <section className={"page__content  js-post-gallery  cf"}>
            <div className={"pixcode  pixcode--grid  \x67rid"}>
              <div className={"grid__item six-twelfths palm-one-whole"}>
                <h3 className={"flush--top"}>CONTACTGEGEVENS</h3>
                <p><strong>De Klander Muelen</strong><br />
    Statenplein 149-150<br />
    3311 NH Dordrecht<br />
    Tel: +31(0)78 635 6338<br />
    Email: info@klandermuelen.nl</p>
                <h3 className={"flush--top"}>Openingstijden</h3>
                <p>Maandag: 11:00 tot 18:00<br />
    Dinsdag: 10:00 tot 22:00<br />
    Woensdag: 10:00 tot 22:00<br />
    Donderdag: 10:00 tot 00:00<br />
    Vrijdag: 10:00 tot 00:00<br />
    Zaterdag: 10:00 tot 00:00<br />
    Zondag: 11:00 tot 22:00</p>
                <h3>volg ons</h3>
                <p className={"mb2"}><a className={"pixcode-icon-link"} href="http://www.facebook.com/pages/category/Bar/De-Klander-Muelen-2407513679293358/" target="_blank" {...({ "\"": "" } as any)}><i className={"pixcode  pixcode--icon  icon-e-facebook  circle  medium  "} /></a> <a className={"pixcode-icon-link"} href="http://www.tripadvisor.nl/Restaurant_Review-g188627-d8500590-Reviews-In_de_Klander_Muelen-Dordrecht_South_Holland_Province.html" target="_blank" {...({ "\"": "" } as any)}><i className={"pixcode  pixcode--icon  icon-e-tripadvisor  circle  medium  "} /></a></p>
              </div>
              <div className={"grid__item six-twelfths palm-one-whole"}>
                <h3 className={"flush--top"}>Contact FORMULIER</h3>
                <p>Heeft u een vraag? Wilt u een afspraak maken? Meer informatie over de menukaart? Of wilt u iets totaal anders weten? Laat het ons weten, we helpen u graag! Uw bericht komt direct bij ons terecht. Reserveren kan via ons <a href="/reserveren">online reserveringssysteem</a>. Velden met een * zijn verplicht.</p>
                <div className={"wpforms-container wpforms-container-full"} id="wpforms-819">
                  <form id="wpforms-form-819" className={"wpforms-validate wpforms-form"} method="post" encType="multipart/form-data" noValidate>
                    <div className={"wpforms-field-container"}>
                      <div id="wpforms-819-field_1-container" className={"wpforms-field wpforms-field-text"}>
                        <label className={"wpforms-field-label"} htmlFor="wpforms-819-field_1">Naam <span className={"wpforms-required-label"}>*</span></label>
                        <input type="text" id="wpforms-819-field_1" className={"wpforms-field-large wpforms-field-required"} name="wpforms[fields][1]" required />
                      </div>
                      <div id="wpforms-819-field_3-container" className={"wpforms-field wpforms-field-number"}>
                        <label className={"wpforms-field-label"} htmlFor="wpforms-819-field_3">Telefoonnummer <span className={"wpforms-required-label"}>*</span></label>
                        <input type="number" pattern="\d*" id="wpforms-819-field_3" className={"wpforms-field-large wpforms-field-required"} name="wpforms[fields][3]" required />
                      </div>
                      <div id="wpforms-819-field_4-container" className={"wpforms-field wpforms-field-email"}>
                        <label className={"wpforms-field-label"} htmlFor="wpforms-819-field_4">Email <span className={"wpforms-required-label"}>*</span></label>
                        <input type="email" id="wpforms-819-field_4" className={"wpforms-field-large wpforms-field-required"} name="wpforms[fields][4]" required />
                      </div>
                      <div id="wpforms-819-field_5-container" className={"wpforms-field wpforms-field-text"}>
                        <label className={"wpforms-field-label"} htmlFor="wpforms-819-field_5">Onderwerp <span className={"wpforms-required-label"}>*</span></label>
                        <input type="text" id="wpforms-819-field_5" className={"wpforms-field-large wpforms-field-required"} name="wpforms[fields][5]" required />
                      </div>
                      <div id="wpforms-819-field_6-container" className={"wpforms-field wpforms-field-textarea"}>
                        <label className={"wpforms-field-label"} htmlFor="wpforms-819-field_6">Bericht <span className={"wpforms-required-label"}>*</span></label>
                        <textarea id="wpforms-819-field_6" className={"wpforms-field-medium wpforms-field-required"} name="wpforms[fields][6]" required style={{ overflow: "hidden", overflowWrap: "break-word", resize: "horizontal", height: "120px" }} />
                      </div>
                    </div>
                    <div className={"wpforms-field wpforms-field-hp"}>
                      <label htmlFor="wpforms-819-field-hp" className={"wpforms-field-label"}>Website</label>
                      <input type="text" name="wpforms[hp]" id="wpforms-819-field-hp" className={"wpforms-field-medium"} />
                    </div>
                    <div className={"wpforms-submit-container"}>
                      <input type="hidden" name="wpforms[id]" defaultValue="819" />
                      <input type="hidden" name="wpforms[author]" defaultValue="1" />
                      <input type="hidden" name="wpforms[post_id]" defaultValue="116" />
                      <button type="submit" name="wpforms[submit]" className={"wpforms-submit "} id="wpforms-submit-819" value="wpforms-submit" aria-live="assertive">Verzend</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <p> </p>
            <p> </p>
            <p> </p>
            <p> </p>
          </section>
        </div>
      </section>
    </article>
  );
}

function ImportedHeader() {
  return (
    <header id="post-123-title" className={"c-hero  article__header  article__header--page  two-thirds-height"} style={{ minHeight: "576px" }} data-site-import-responsive="98">
      <div className={"c-hero__background c-hero__layer rellax-element"} data-rellax="" data-rellax-container="" style={{ position: "fixed", top: "1502.72px", left: "12px", width: "1497px", height: "696px", transform: "translate3d(0px, -1774px, 0px)" }} data-site-import-scroll-header={"{\"desktop\":{\"added\":[],\"removed\":[\"rellax-hidden\"],\"threshold\":648},\"mobile\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":623}}"} data-site-import-responsive="269">
        <div data-rellax="" id="gmap-123" className={"c-hero__map gmap"} style={{ position: "absolute", top: "-42px", left: "-90.3362px", width: "1677.67px", height: "780px", overflow: "hidden", transform: "translate3d(0px, 177.641px, 0px) scale(1)" }} data-site-import-responsive="270" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":623}}"}>
          <div style={{ height: "100%", width: "100%", position: "absolute", top: "0px", left: "0px", backgroundColor: "rgb(229, 227, 223)" }}>
            <div>
              <button draggable="false" aria-label="Keyboard shortcuts" title="Keyboard shortcuts" type="button" style={{ background: "none transparent", display: "block", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "absolute", cursor: "pointer", userSelect: "none", zIndex: "1000002", outlineOffset: "3px", right: "0px", bottom: "0px", transform: "translateX(100%)" } as CSSProperties} />
            </div>
            <div tabIndex={0} aria-label="Map" aria-roledescription="map" role="region" aria-describedby="88181890-2EB0-47EA-8FC7-DB38BF62645A" style={{ position: "absolute", height: "100%", width: "100%", padding: "0px", borderWidth: "0px", margin: "0px", left: "0px", top: "0px" }}>
              <div id="88181890-2EB0-47EA-8FC7-DB38BF62645A" style={{ display: "none" }}>
                <div className={"LGLeeN-keyboard-shortcuts-view"}>
                  <table>
                    <thead className={"VAKR-sr-only"}>
                      <tr>
                        <th scope="col">Keystroke</th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <kbd aria-label="Left arrow">←</kbd>
                        </td>
                        <td aria-label="Move left.">Move left</td>
                      </tr>
                      <tr>
                        <td>
                          <kbd aria-label="Right arrow">→</kbd>
                        </td>
                        <td aria-label="Move right.">Move right</td>
                      </tr>
                      <tr>
                        <td>
                          <kbd aria-label="Up arrow">↑</kbd>
                        </td>
                        <td aria-label="Move up.">Move up</td>
                      </tr>
                      <tr>
                        <td>
                          <kbd aria-label="Down arrow">↓</kbd>
                        </td>
                        <td aria-label="Move down.">Move down</td>
                      </tr>
                      <tr>
                        <td>
                          <kbd>+</kbd>
                        </td>
                        <td aria-label="Zoom in.">Zoom in</td>
                      </tr>
                      <tr>
                        <td>
                          <kbd>-</kbd>
                        </td>
                        <td aria-label="Zoom out.">Zoom out</td>
                      </tr>
                      <tr>
                        <td>
                          <kbd>Home</kbd>
                        </td>
                        <td aria-label="Jump left by 75%.">Jump left by 75%</td>
                      </tr>
                      <tr>
                        <td>
                          <kbd>End</kbd>
                        </td>
                        <td aria-label="Jump right by 75%.">Jump right by 75%</td>
                      </tr>
                      <tr>
                        <td>
                          <kbd>Page Up</kbd>
                        </td>
                        <td aria-label="Jump up by 75%.">Jump up by 75%</td>
                      </tr>
                      <tr>
                        <td>
                          <kbd>Page Down</kbd>
                        </td>
                        <td aria-label="Jump down by 75%.">Jump down by 75%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className={"gm-style"} style={{ position: "absolute", zIndex: "0", left: "0px", top: "0px", height: "100%", width: "100%", padding: "0px", borderWidth: "0px", margin: "0px" }}>
              <div style={{ position: "absolute", zIndex: "0", left: "0px", top: "0px", height: "100%", width: "100%", padding: "0px", borderWidth: "0px", margin: "0px", cursor: "url(\"/site-assets/2c74455d01773e8b.bin\"), default", touchAction: "pan-x pan-y" } as CSSProperties}>
                <div style={{ zIndex: "1", position: "absolute", left: "50%", top: "50%", width: "100%", willChange: "transform", transform: "translate(0px, 0px)" }}>
                  <div style={{ position: "absolute", left: "0px", top: "0px", zIndex: "100", width: "100%" }}>
                    <div style={{ position: "absolute", left: "0px", top: "0px", zIndex: "0" }}>
                      <div style={{ position: "absolute", zIndex: "983", transform: "matrix(1, 0, 0, 1, -53, -83)" }}>
                        <div style={{ position: "absolute", left: "0px", top: "0px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "-256px", top: "0px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "-256px", top: "-256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "0px", top: "-256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "256px", top: "-256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "256px", top: "0px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "256px", top: "256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "0px", top: "256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "-256px", top: "256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "-512px", top: "256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "-512px", top: "0px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "-512px", top: "-256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "-512px", top: "-512px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "-256px", top: "-512px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "0px", top: "-512px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "256px", top: "-512px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "512px", top: "-512px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "512px", top: "-256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "512px", top: "0px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "512px", top: "256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "-768px", top: "256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "-768px", top: "0px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "-768px", top: "-256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "-768px", top: "-512px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "768px", top: "-512px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "768px", top: "-256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "768px", top: "0px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                        <div style={{ position: "absolute", left: "768px", top: "256px", width: "256px", height: "256px" }}>
                          <div style={{ width: "256px", height: "256px" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{ position: "absolute", left: "0px", top: "0px", zIndex: "101", width: "100%" }} />
                  <div style={{ position: "absolute", left: "0px", top: "0px", zIndex: "102", width: "100%" }} />
                  <div style={{ position: "absolute", left: "0px", top: "0px", zIndex: "103", width: "100%" }}>
                    <div style={{ position: "absolute", left: "0px", top: "0px", zIndex: "-1" }}>
                      <div style={{ position: "absolute", zIndex: "983", transform: "matrix(1, 0, 0, 1, -53, -83)" }}>
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "0px", top: "0px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "-256px", top: "0px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "-256px", top: "-256px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "0px", top: "-256px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "256px", top: "-256px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "256px", top: "0px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "256px", top: "256px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "0px", top: "256px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "-256px", top: "256px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "-512px", top: "256px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "-512px", top: "0px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "-512px", top: "-256px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "-512px", top: "-512px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "-256px", top: "-512px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "0px", top: "-512px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "256px", top: "-512px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "512px", top: "-512px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "512px", top: "-256px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "512px", top: "0px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "512px", top: "256px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "-768px", top: "256px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "-768px", top: "0px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "-768px", top: "-256px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "-768px", top: "-512px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "768px", top: "-512px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "768px", top: "-256px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "768px", top: "0px" }} />
                        <div style={{ width: "256px", height: "256px", overflow: "hidden", position: "absolute", left: "768px", top: "256px" }} />
                      </div>
                    </div>
                  </div>
                  <div style={{ position: "absolute", left: "0px", top: "0px", zIndex: "0" }}>
                    <div style={{ position: "absolute", zIndex: "983", transform: "matrix(1, 0, 0, 1, -53, -83)" }}>
                      <div style={{ position: "absolute", left: "-256px", top: "-256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/b025f335390a9845.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "256px", top: "256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/015a761ff911f9d1.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "256px", top: "0px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/720a910059fe6dd9.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "-512px", top: "0px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/70b8d4ce30cfc381.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "-512px", top: "-512px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/582d69b34313899a.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "-512px", top: "256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/1c6b7906032f30b6.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "0px", top: "0px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/0f540693cc43549a.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "-256px", top: "-512px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/0bcaed958a6183b8.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "512px", top: "0px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/5691543c4c0437fc.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "-768px", top: "-256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/c90fdf905d1a9fc9.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "-256px", top: "0px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/007520726d2aefc0.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "-512px", top: "-256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/f8c3467fe505f814.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "0px", top: "-256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/c9641098f62f07e6.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "256px", top: "-256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/f0c27ef9f71716b8.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "0px", top: "256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/7d837074348d3986.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "-768px", top: "256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/686cb50f68d09f42.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "-768px", top: "0px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/a7ad26de304f6411.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "512px", top: "256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/ee533fb9db2993db.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "-768px", top: "-512px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/b09aee595e2fbdd4.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "512px", top: "-256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/af2750c4d15e383e.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "512px", top: "-512px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/21981131d06211f3.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "-256px", top: "256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/3a0294af7f063d2c.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "0px", top: "-512px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/d17040dca3af48d1.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "256px", top: "-512px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/c7cf12034a1d660a.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "768px", top: "-512px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/d2c7906a0a645bee.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "768px", top: "-256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/c9f731aa5f2c4f4b.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "768px", top: "0px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/aac254d9b221e85d.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                      <div style={{ position: "absolute", left: "768px", top: "256px", width: "256px", height: "256px", transition: "opacity 200ms linear" }}>
                        <img draggable="false" alt="" role="presentation" src="/site-assets/1b0eb997629ea86f.webp" style={{ width: "256px", height: "256px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", maxWidth: "none" } as CSSProperties} />
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ zIndex: "3", position: "absolute", height: "100%", width: "100%", padding: "0px", borderWidth: "0px", margin: "0px", left: "0px", top: "0px", touchAction: "pan-x pan-y" } as CSSProperties}>
                  <div style={{ zIndex: "4", position: "absolute", left: "50%", top: "50%", width: "100%", willChange: "transform", transform: "translate(0px, 0px)" }}>
                    <div style={{ position: "absolute", left: "0px", top: "0px", zIndex: "104", width: "100%" }} />
                    <div style={{ position: "absolute", left: "0px", top: "0px", zIndex: "105", width: "100%" }} />
                    <div style={{ position: "absolute", left: "0px", top: "0px", zIndex: "106", width: "100%" }}>
                      <slot />
                      <span id="B60C6A70-0B30-40C0-9227-81D23AB8A567" aria-live="polite" style={{ position: "fixed", left: "-10000px", top: "0px", width: "1px", height: "1px", margin: "-1px", padding: "0px", overflow: "hidden", clipPath: "inset(100%)", whiteSpace: "nowrap", border: "0px" } as CSSProperties} />
                      <div style={{ border: "0px", position: "absolute", left: "0.167828px", top: "4.47881px" } as CSSProperties}>
                        <div className={"map-tooltip"}>
                          <div className={"map-tooltip__content"}><h4>restaurant De Klandermuelen</h4>
    Statenplein 149-150
    3311NH Dordrecht</div>
                        </div>
                      </div>
                    </div>
                    <div style={{ position: "absolute", left: "0px", top: "0px", zIndex: "107", width: "100%" }} />
                  </div>
                </div>
                <div className={"gm-style-moc"} style={{ zIndex: "4", position: "absolute", height: "100%", width: "100%", padding: "0px", borderWidth: "0px", margin: "0px", left: "0px", top: "0px", transitionProperty: "opacity, display", transitionBehavior: "allow-discrete", opacity: "0", display: "none" } as CSSProperties}>
                  <p className={"gm-style-mot"} />
                </div>
              </div>
              <div style={{ pointerEvents: "none", width: "100%", height: "100%", boxSizing: "border-box", position: "absolute", zIndex: "1000002", opacity: "0", border: "2px solid rgb(26, 115, 232)" }} />
              <div />
              <div />
              <div />
              <div />
              <div>
                <button draggable="false" aria-label="Toggle fullscreen view" title="Toggle fullscreen view" type="button" aria-pressed="false" className={"gm-control-active gm-fullscreen-control"} style={{ background: "none rgb(255, 255, 255)", border: "0px", margin: "10px", padding: "0px", textTransform: "none", appearance: "none", position: "absolute", cursor: "pointer", userSelect: "none", borderRadius: "2px", height: "40px", width: "40px", boxShadow: "rgba(0, 0, 0, 0.3) 0px 1px 4px -1px", overflow: "hidden", top: "0px", right: "0px" } as CSSProperties}>
                  <img alt="" style={{ height: "18px", width: "18px", aspectRatio: "150 / 150" }} />
                  <img alt="" style={{ height: "18px", width: "18px", aspectRatio: "150 / 150" }} />
                  <img alt="" style={{ height: "18px", width: "18px", aspectRatio: "150 / 150" }} />
                </button>
              </div>
              <div>
                <div className={"gmnoprint gm-bundled-control"} draggable="false" style={{ margin: "10px", userSelect: "none", position: "absolute", left: "0px", top: "304px" }} data-site-import-responsive="502">
                  <div className={"gmnoprint"} style={{ position: "absolute", left: "0px", top: "0px" }}>
                    <div draggable="false" style={{ userSelect: "none", boxShadow: "rgba(0, 0, 0, 0.3) 0px 1px 4px -1px", borderRadius: "2px", cursor: "pointer", backgroundColor: "rgb(255, 255, 255)", width: "40px", height: "81px" }}>
                      <button draggable="false" aria-label="Zoom in" title="Zoom in" type="button" className={"gm-control-active"} style={{ background: "none rgb(255, 255, 255)", display: "block", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "relative", cursor: "pointer", userSelect: "none", overflow: "hidden", width: "40px", height: "40px", top: "0px", left: "0px" } as CSSProperties}>
                        <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                        <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                        <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                        <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                      </button>
                      <div style={{ position: "relative", overflow: "hidden", width: "30px", height: "1px", margin: "0px 5px", backgroundColor: "rgb(230, 230, 230)", top: "0px" }} />
                      <button draggable="false" aria-label="Zoom out" title="Zoom out" type="button" className={"gm-control-active"} style={{ background: "none rgb(255, 255, 255)", display: "block", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "relative", cursor: "pointer", userSelect: "none", overflow: "hidden", width: "40px", height: "40px", top: "0px", left: "0px" } as CSSProperties}>
                        <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                        <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                        <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                        <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                      </button>
                    </div>
                  </div>
                  <button draggable="false" aria-label="Drag Pegman onto the map to open Street View" title="Drag Pegman onto the map to open Street View" type="button" className={"gm-svpc"} dir="ltr" style={{ background: "rgb(255, 255, 255)", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "absolute", cursor: "pointer", userSelect: "none", "--pegman-scaleX": "-1", touchAction: "none", boxShadow: "rgba(0, 0, 0, 0.3) 0px 1px 4px -1px", borderRadius: "2px", width: "40px", height: "40px", left: "0px", top: "113px" } as CSSProperties}>
                    <div style={{ position: "absolute", left: "50%", top: "50%", transform: "scaleX(var(--pegman-scaleX))" }}>
                      <img alt="Street View Pegman Control" style={{ height: "30px", width: "30px", position: "absolute", transform: "translate(-50%, -50%)", pointerEvents: "none", aspectRatio: "91 / 150" }} />
                      <img alt="Pegman is on top of the Map" style={{ height: "30px", width: "30px", position: "absolute", transform: "translate(-50%, -50%)", pointerEvents: "none", display: "none", aspectRatio: "95 / 150" }} data-site-import-responsive="519" />
                      <img alt="Street View Pegman Control" style={{ display: "none", height: "40px", width: "40px", position: "absolute", transform: "translate(-60%, -45%)", pointerEvents: "none", aspectRatio: "120 / 150" }} data-site-import-responsive="520" />
                    </div>
                  </button>
                </div>
              </div>
              <div />
              <div />
              <div />
              <div>
                <div className={"gmnoprint gm-bundled-control gm-bundled-control-on-bottom"} draggable="false" style={{ margin: "10px", userSelect: "none", position: "absolute", bottom: "54px", right: "40px" }}>
                  <div className={"gmnoprint"} style={{ display: "none", position: "absolute" }}>
                    <div style={{ backgroundColor: "rgb(255, 255, 255)", boxShadow: "rgba(0, 0, 0, 0.3) 0px 1px 4px -1px", borderRadius: "2px", width: "40px", height: "40px" }}>
                      <button draggable="false" aria-label="Rotate map clockwise" title="Rotate map clockwise" type="button" className={"gm-control-active"} style={{ background: "none", display: "none", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "relative", cursor: "pointer", userSelect: "none", left: "0px", top: "0px", overflow: "hidden", width: "40px", height: "40px" } as CSSProperties}>
                        <img alt="" style={{ width: "20px", height: "20px", aspectRatio: "150 / 150" }} />
                        <img alt="" style={{ width: "20px", height: "20px", aspectRatio: "150 / 150" }} />
                        <img alt="" style={{ width: "20px", height: "20px", aspectRatio: "150 / 150" }} />
                      </button>
                      <div style={{ position: "relative", overflow: "hidden", width: "30px", height: "1px", margin: "0px 5px", backgroundColor: "rgb(230, 230, 230)", display: "none" }} />
                      <button draggable="false" aria-label="Rotate map counterclockwise" title="Rotate map counterclockwise" type="button" className={"gm-control-active"} style={{ background: "none", display: "none", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "relative", cursor: "pointer", userSelect: "none", left: "0px", top: "0px", overflow: "hidden", width: "40px", height: "40px", transform: "scaleX(-1)" } as CSSProperties}>
                        <img alt="" style={{ width: "20px", height: "20px", aspectRatio: "150 / 150" }} />
                        <img alt="" style={{ width: "20px", height: "20px", aspectRatio: "150 / 150" }} />
                        <img alt="" style={{ width: "20px", height: "20px", aspectRatio: "150 / 150" }} />
                      </button>
                      <div style={{ position: "relative", overflow: "hidden", width: "30px", height: "1px", margin: "0px 5px", backgroundColor: "rgb(230, 230, 230)", display: "none" }} />
                      <button draggable="false" aria-label="Tilt map" title="Tilt map" type="button" className={"gm-tilt gm-control-active"} style={{ background: "none", display: "block", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "relative", cursor: "pointer", userSelect: "none", top: "0px", left: "0px", overflow: "hidden", width: "40px", height: "40px" } as CSSProperties}>
                        <img alt="" style={{ width: "18px", aspectRatio: "169 / 150" }} />
                        <img alt="" style={{ width: "18px", aspectRatio: "169 / 150" }} />
                        <img alt="" style={{ width: "18px", aspectRatio: "169 / 150" }} />
                      </button>
                    </div>
                  </div>
                  <div data-ce="gmp-internal-camera-control" draggable="false" className={"gmnoprint"} style={{ position: "absolute", cursor: "pointer", userSelect: "none", left: "0px", top: "0px" }}>
                    <button draggable="false" aria-label="Map camera controls" title="Map camera controls" type="button" className={"gm-control-active"} aria-expanded="false" aria-controls="48520659-1A17-4C58-B2E0-CC95FF68898A" style={{ background: "none 6px center / 28px auto no-repeat rgb(255, 255, 255)", display: "block", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "relative", cursor: "pointer", userSelect: "none", width: "40px", height: "40px", borderRadius: "50%", boxShadow: "rgba(0, 0, 0, 0.3) 0px 1px 4px -1px" } as CSSProperties}>
                      <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                      <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                      <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                      <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                    </button>
                    <menu id="48520659-1A17-4C58-B2E0-CC95FF68898A" style={{ listStyle: "none", padding: "0px", display: "none", position: "absolute", zIndex: "999999", margin: "10px", width: "140px", height: "140px", right: "100%", bottom: "-10px" }}>
                      <li>
                        <button draggable="false" aria-label="Move up" title="Move up" type="button" className={"gm-control-active"} style={{ background: "none 6px center / 28px auto no-repeat rgb(255, 255, 255)", display: "block", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "absolute", cursor: "pointer", userSelect: "none", width: "40px", height: "40px", borderRadius: "50%", boxShadow: "rgba(0, 0, 0, 0.3) 0px 1px 4px -1px", top: "0px", left: "50%", transform: "translateX(-50%)" } as CSSProperties}>
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                        </button>
                      </li>
                      <li>
                        <button draggable="false" aria-label="Move left" title="Move left" type="button" className={"gm-control-active"} style={{ background: "none 6px center / 28px auto no-repeat rgb(255, 255, 255)", display: "block", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "absolute", cursor: "pointer", userSelect: "none", width: "40px", height: "40px", borderRadius: "50%", boxShadow: "rgba(0, 0, 0, 0.3) 0px 1px 4px -1px", bottom: "50%", left: "0px", transform: "translateY(50%)" } as CSSProperties}>
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                        </button>
                      </li>
                      <li>
                        <button draggable="false" aria-label="Move right" title="Move right" type="button" className={"gm-control-active"} style={{ background: "none 6px center / 28px auto no-repeat rgb(255, 255, 255)", display: "block", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "absolute", cursor: "pointer", userSelect: "none", width: "40px", height: "40px", borderRadius: "50%", boxShadow: "rgba(0, 0, 0, 0.3) 0px 1px 4px -1px", bottom: "50%", right: "0px", transform: "translateY(50%)" } as CSSProperties}>
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                        </button>
                      </li>
                      <li>
                        <button draggable="false" aria-label="Move down" title="Move down" type="button" className={"gm-control-active"} style={{ background: "none 6px center / 28px auto no-repeat rgb(255, 255, 255)", display: "block", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "absolute", cursor: "pointer", userSelect: "none", width: "40px", height: "40px", borderRadius: "50%", boxShadow: "rgba(0, 0, 0, 0.3) 0px 1px 4px -1px", bottom: "0px", left: "50%", transform: "translateX(-50%)" } as CSSProperties}>
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                        </button>
                      </li>
                      <li>
                        <button draggable="false" aria-label="Zoom in" title="Zoom in" type="button" className={"gm-control-active"} style={{ background: "none 6px center / 28px auto no-repeat rgb(255, 255, 255)", display: "block", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "absolute", cursor: "pointer", userSelect: "none", overflow: "hidden", width: "40px", height: "40px", borderRadius: "50%", boxShadow: "rgba(0, 0, 0, 0.3) 0px 1px 4px -1px", top: "0px", right: "0px" } as CSSProperties}>
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                        </button>
                      </li>
                      <li>
                        <button draggable="false" aria-label="Zoom out" title="Zoom out" type="button" className={"gm-control-active"} style={{ background: "none 6px center / 28px auto no-repeat rgb(255, 255, 255)", display: "block", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "absolute", cursor: "pointer", userSelect: "none", overflow: "hidden", width: "40px", height: "40px", borderRadius: "50%", boxShadow: "rgba(0, 0, 0, 0.3) 0px 1px 4px -1px", bottom: "0px", right: "0px" } as CSSProperties}>
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                          <img alt="" style={{ height: "28px", width: "28px", aspectRatio: "150 / 150" }} />
                        </button>
                      </li>
                    </menu>
                  </div>
                </div>
              </div>
              <div>
                <div style={{ margin: "0px 5px", zIndex: "1000000", position: "absolute", left: "0px", bottom: "0px" }}>
                  <a aria-label="Open this area in Google Maps (opens a new window)" href={"https://maps.google.com/maps?ll=51.814853,4.667013&z=17&hl=en&gl=US&mapclient=apiv3"} rel="noopener" style={{ display: "inline" }} target="_blank" title="Open this area in Google Maps (opens a new window)">
                    <div style={{ width: "66px", height: "26px" }}>
                      <img alt="Google" draggable="false" style={{ position: "absolute", left: "0px", top: "0px", width: "66px", height: "26px", userSelect: "none", border: "0px", padding: "0px", margin: "0px", aspectRatio: "300 / 126" } as CSSProperties} />
                    </div>
                  </a>
                </div>
              </div>
              <div />
              <div>
                <div style={{ display: "inline-flex", position: "absolute", right: "0px", bottom: "0px" }}>
                  <div className={"gmnoprint"} style={{ zIndex: "1000001" }}>
                    <div draggable="false" className={"gm-style-cc"} style={{ userSelect: "none", position: "relative", height: "14px", lineHeight: "14px" }}>
                      <div style={{ opacity: "0.7", width: "100%", height: "100%", position: "absolute" }}>
                        <div style={{ width: "1px" }} />
                        <div style={{ backgroundColor: "rgb(245, 245, 245)", width: "auto", height: "100%", marginLeft: "1px" }} />
                      </div>
                      <div style={{ position: "relative", paddingRight: "6px", paddingLeft: "6px", boxSizing: "border-box", fontFamily: "Roboto, Arial, sans-serif", fontSize: "10px", color: "rgb(0, 0, 0)", whiteSpace: "nowrap", direction: "ltr", textAlign: "right", verticalAlign: "middle", display: "inline-block" } as CSSProperties}>
                        <button draggable="false" aria-label="Keyboard shortcuts" title="Keyboard shortcuts" type="button" style={{ background: "none", display: "inline-block", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "relative", cursor: "pointer", userSelect: "none", color: "rgb(0, 0, 0)", fontFamily: "inherit", lineHeight: "inherit" } as CSSProperties}>Keyboard shortcuts</button>
                      </div>
                    </div>
                  </div>
                  <div className={"gmnoprint"} style={{ zIndex: "1000001" }}>
                    <div draggable="false" className={"gm-style-cc"} style={{ userSelect: "none", position: "relative", height: "14px", lineHeight: "14px" }}>
                      <div style={{ opacity: "0.7", width: "100%", height: "100%", position: "absolute" }}>
                        <div style={{ width: "1px" }} />
                        <div style={{ backgroundColor: "rgb(245, 245, 245)", width: "auto", height: "100%", marginLeft: "1px" }} />
                      </div>
                      <div style={{ position: "relative", paddingRight: "6px", paddingLeft: "6px", boxSizing: "border-box", fontFamily: "Roboto, Arial, sans-serif", fontSize: "10px", color: "rgb(0, 0, 0)", whiteSpace: "nowrap", direction: "ltr", textAlign: "right", verticalAlign: "middle", display: "inline-block" } as CSSProperties}>
                        <button draggable="false" aria-label="Map Data" title="Map Data" type="button" style={{ background: "none", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "relative", cursor: "pointer", userSelect: "none", color: "rgb(0, 0, 0)", fontFamily: "inherit", lineHeight: "inherit", display: "none" } as CSSProperties}>Map Data</button>
                        <span>Map data ©2026 Google</span>
                      </div>
                    </div>
                  </div>
                  <div className={"gmnoscreen"}>
                    <div style={{ fontFamily: "Roboto, Arial, sans-serif", fontSize: "11px", color: "rgb(0, 0, 0)", direction: "ltr", textAlign: "right", backgroundColor: "rgb(245, 245, 245)" } as CSSProperties}>Map data ©2026 Google</div>
                  </div>
                  <button draggable="false" aria-label="Map Scale: 50 m per 68 pixels" title="Map Scale: 50 m per 68 pixels" type="button" className={"gm-style-cc"} aria-describedby="52FE65A1-8D6E-41A7-993F-07E7FCD1E510" style={{ background: "none", border: "0px", margin: "0px", padding: "0px", textTransform: "none", appearance: "none", position: "relative", cursor: "pointer", userSelect: "none", height: "14px", lineHeight: "14px" } as CSSProperties}>
                    <div style={{ opacity: "0.7", width: "100%", height: "100%", position: "absolute" }}>
                      <div style={{ width: "1px" }} />
                      <div style={{ backgroundColor: "rgb(245, 245, 245)", width: "auto", height: "100%", marginLeft: "1px" }} />
                    </div>
                    <div style={{ position: "relative", paddingRight: "6px", paddingLeft: "6px", boxSizing: "border-box", fontFamily: "Roboto, Arial, sans-serif", fontSize: "10px", color: "rgb(0, 0, 0)", whiteSpace: "nowrap", direction: "ltr", textAlign: "right", verticalAlign: "middle", display: "inline-block" } as CSSProperties}>
                      <span style={{ color: "rgb(0, 0, 0)" }}>50 m </span>
                      <div style={{ position: "relative", display: "inline-block", height: "8px", bottom: "-1px", width: "72px" }}>
                        <div style={{ width: "100%", height: "4px", position: "absolute", left: "0px", top: "0px" }} />
                        <div style={{ width: "4px", height: "8px", left: "0px", top: "0px" }} />
                        <div style={{ width: "4px", height: "8px", position: "absolute", right: "0px", bottom: "0px" }} />
                        <div style={{ position: "absolute", backgroundColor: "rgb(0, 0, 0)", height: "2px", left: "1px", bottom: "1px", right: "1px" }} />
                        <div style={{ position: "absolute", width: "2px", height: "6px", left: "1px", top: "1px", backgroundColor: "rgb(0, 0, 0)" }} />
                        <div style={{ width: "2px", height: "6px", position: "absolute", backgroundColor: "rgb(0, 0, 0)", bottom: "1px", right: "1px" }} />
                      </div>
                    </div>
                    <span id="52FE65A1-8D6E-41A7-993F-07E7FCD1E510" style={{ display: "none" }}>Click to toggle between metric and imperial units</span>
                  </button>
                  <div className={"gmnoprint gm-style-cc"} draggable="false" style={{ zIndex: "1000001", userSelect: "none", position: "relative", height: "14px", lineHeight: "14px" }}>
                    <div style={{ opacity: "0.7", width: "100%", height: "100%", position: "absolute" }}>
                      <div style={{ width: "1px" }} />
                      <div style={{ backgroundColor: "rgb(245, 245, 245)", width: "auto", height: "100%", marginLeft: "1px" }} />
                    </div>
                    <div style={{ position: "relative", paddingRight: "6px", paddingLeft: "6px", boxSizing: "border-box", fontFamily: "Roboto, Arial, sans-serif", fontSize: "10px", color: "rgb(0, 0, 0)", whiteSpace: "nowrap", direction: "ltr", textAlign: "right", verticalAlign: "middle", display: "inline-block" } as CSSProperties}>
                      <a aria-label="Terms (opens in new tab)" href="https://www.google.com/intl/en_US/help/terms_maps.html" rel="noopener" style={{ textDecoration: "none", cursor: "pointer", color: "rgb(0, 0, 0)" }} target="_blank">Terms</a>
                    </div>
                  </div>
                  <div draggable="false" className={"gm-style-cc"} style={{ userSelect: "none", position: "relative", height: "14px", lineHeight: "14px", display: "none" }}>
                    <div style={{ opacity: "0.7", width: "100%", height: "100%", position: "absolute" }}>
                      <div style={{ width: "1px" }} />
                      <div style={{ backgroundColor: "rgb(245, 245, 245)", width: "auto", height: "100%", marginLeft: "1px" }} />
                    </div>
                    <div style={{ position: "relative", paddingRight: "6px", paddingLeft: "6px", boxSizing: "border-box", fontFamily: "Roboto, Arial, sans-serif", fontSize: "10px", color: "rgb(0, 0, 0)", whiteSpace: "nowrap", direction: "ltr", textAlign: "right", verticalAlign: "middle", display: "inline-block" } as CSSProperties}>
                      <a aria-label="Report a map error (opens in new tab)" dir="ltr" href={"https://www.google.com/maps/@51.8148533,4.6670133,17z/data=!10m1!1e1!12b1?source=apiv3&rapsrc=apiv3"} rel="noopener" style={{ fontFamily: "Roboto, Arial, sans-serif", fontSize: "10px", textDecoration: "none", position: "relative", color: "rgb(0, 0, 0)" }} target="_blank" title="Report errors in the road map or imagery to Google">Report a map error</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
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
          <a className={"btn--top_text"} href="#">{"\n\t\t\t\t\t"}<span className={"btn__arrow btn__arrow--top"} style={{ opacity: "1", transform: "matrix(0.70711, 0.7071, -0.7071, 0.70711, -5, 15)" }} />{"\n\t\t\t\t\t"}<span className={"btn__arrow btn__arrow--bottom"} style={{ opacity: "1", transform: "matrix(0.70711, 0.7071, -0.7071, 0.70711, -5, 15)" }} />{"\n\t\t\t\t"}</a>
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
    const scrollingAreas = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"));
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-header]"))
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(node.dataset["siteImportScrollHeader"] || "{}");
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const { node, states, original, originalFill, transform, priority } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true") continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if ([states.desktop, states.mobile].some((entry) => entry && Object.hasOwn(entry, "fill"))) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform) node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [...(value.added || []), ...(value.removed || [])]) {
            if (typeof token !== "string" || !token || /\s/.test(token)) continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (reset || !state || !Number.isFinite(state.threshold) || scrollTop() < state.threshold) continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor) until = anchor.getBoundingClientRect().top + scrollTop() + innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (typeof state.fill === "string" && state.fill.length <= 256 && !/url\(/i.test(state.fill))
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}
