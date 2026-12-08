import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/menu.css?raw";

export const Route = createFileRoute("/menu")({
  head: () => ({ meta: [{ title: "Pagina niet gevonden | Restaurant de Klandermuelen" }] }),
  staticData: { importedDocument: { html: { "className": "video supports flexbox", "lang": "nl" }, body: { "className": "error404 header--sticky", "data-color": "#C59D5F", "data-smoothscrolling": "" } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="page" className={"page"} style={{ paddingTop: "92.1875px" }}>
        <div className={"site-header  header--inversed  js-header"}>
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
                <div className={"nav-overlay"} />
              </div>
            </div>
          </div>
        </div>
        <div className={"\x63ontent-404"}>
          <h1 className={"hN"}>Whoops!</h1>
          <p className={"description"}>The page you're looking for could have been deleted or never have existed*</p>
          <a className={"btn btn--primary btn--beta btn--large"} href="/" rel="home" title="Restaurant de Klandermuelen">
      			← Return to the Home Page		</a>
        </div>
        <p className={"description second"}>*but you can hit space bar for another GIF</p>
        <div className={"overlay overlay--color"} />
        <div className={"overlay overlay--shadow"} />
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
        <div className={"c-bully__bullet c-bully__bullet--active"} />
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
    </>
  );
}
