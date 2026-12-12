import type { CSSProperties } from "react";
import { Fragment, useEffect, useState, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { siteContent } from "@/data/site";
import { navigation } from "@/data/navigation";
import { pageMeta } from "@/lib/page-meta";
import { contactContent } from "@/data/contact";
import { siteImages } from "@/data/images";
import { formatOpeningDay, openingHours } from "@/data/opening-hours";
import { FirstLetterText } from "@/components/FirstLetterText";
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_INTERNATIONAL_DISPLAY } from "@/lib/contact-links";
import repairCSS from "../styles/import-repairs.css?raw";
import capturedCSS from "../styles/pages/contact.css?raw";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: pageMeta(contactContent.meta, "summary_large_image") }),
  staticData: { importedDocument: { html: { "className": "video supports flexbox is--loaded", "lang": "nl" }, body: { "className": "page header--sticky header--transparent", "data-color": "#C59D5F", "data-smoothscrolling": "" } } },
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
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{width:324px!important;}}}"}</style>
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
                      <a href="/reserveren">{navigation.reserveren.label}</a>
                    </li>
                    <li id="menu-item-730" className={"menu-item menu-item-type-post_type menu-item-object-page current-menu-item page_item page-item-116 current_page_item menu-item-730"}>
                      <a aria-current="page" href="/contact">{navigation.contact.label}</a>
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
        <header id="post-116-title" className={"c-hero  article__header  article__header--page half-height"} style={{ minHeight: "432px" }} data-site-import-responsive="29">
          <div className={"c-hero__background c-hero__layer rellax-element"} data-rellax="" data-rellax-container="" style={{ position: "fixed", top: "-60px", left: "12px", width: "1497px", height: "552px", transform: "translate3d(0px, 0px, 0px)" }} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":623}}"} data-site-import-responsive="30">
            <img className={"c-hero__image"} data-rellax="" src="/site-assets/a1a3ca39883dd410.jpg" alt={contactContent.hero.imageAlt} style={{ position: "absolute", top: "-253.045px", left: "0px", width: "1497px", height: "1058.09px", transform: "translate3d(0px, 108px, 0px) scale(1)" }} data-site-import-responsive="31" data-site-import-scroll-header={"{\"mobile\":{\"added\":[\"rellax-hidden\"],\"removed\":[],\"threshold\":623}}"} />
          </div>
          <div className={"c-hero__wrapper"}>
            <hgroup className={"article__headline"}>
              <h2 className={"headline__secondary"} style={{ opacity: "1", transform: "matrix(1, 0, 0, 1, 0, 0)" }}><FirstLetterText text={contactContent.hero.secondary} /></h2>
              <h1 className={"headline__primary"} style={{ marginRight: "-0.1em", letterSpacing: "0.2em", opacity: "1", transform: "matrix(1, 0, 0, 1, 0, 0)" }}>{contactContent.hero.primary}</h1>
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
                <h3 className={"flush--top"}>{contactContent.details.title}</h3>
                <p><strong>{siteContent.restaurantName}</strong><br />{ADDRESS.street}<br />{ADDRESS.postalCity}<br />{contactContent.details.phoneLabel}: {PHONE_INTERNATIONAL_DISPLAY}<br />{contactContent.details.emailLabel}: {EMAIL}</p>
                <h3 className={"flush--top"}>{openingHours.title}</h3>
                <p>{openingHours.days.map((entry, index) => (
                      <Fragment key={entry.day}>{index > 0 ? <br /> : null}{formatOpeningDay(entry)}</Fragment>
                    ))}</p>
                <h3>{contactContent.details.followTitle}</h3>
                <p className={"mb2"}><a className={"pixcode-icon-link"} href="http://www.facebook.com/pages/category/Bar/De-Klander-Muelen-2407513679293358/" target="_blank" {...({ "\"": "" } as any)}><i className={"pixcode  pixcode--icon  icon-e-facebook  circle  medium  "} /></a> <a className={"pixcode-icon-link"} href="http://www.tripadvisor.nl/Restaurant_Review-g188627-d8500590-Reviews-In_de_Klander_Muelen-Dordrecht_South_Holland_Province.html" target="_blank" {...({ "\"": "" } as any)}><i className={"pixcode  pixcode--icon  icon-e-tripadvisor  circle  medium  "} /></a></p>
              </div>
              <div className={"grid__item six-twelfths palm-one-whole"}>
                <h3 className={"flush--top"}>{contactContent.form.title}</h3>
                <p>{contactContent.form.introBeforeLink}<a href="/reserveren">{contactContent.form.introLinkLabel}</a>{contactContent.form.introAfterLink}</p>
                <div className={"wpforms-container wpforms-container-full"} id="wpforms-819">
                  <form id="wpforms-form-819" className={"wpforms-validate wpforms-form"} method="post" encType="multipart/form-data" onSubmit={(event) => { event.preventDefault(); window.alert(contactContent.form.notConnected.replace("{email}", EMAIL).replace("{phone}", PHONE_DISPLAY)); }}>
                    <div className={"wpforms-field-container"}>
                      <div id="wpforms-819-field_1-container" className={"wpforms-field wpforms-field-text"}>
                        <label className={"wpforms-field-label"} htmlFor="wpforms-819-field_1">{contactContent.form.fields.name} <span className={"wpforms-required-label"}>*</span></label>
                        <input type="text" id="wpforms-819-field_1" className={"wpforms-field-large wpforms-field-required"} name="wpforms[fields][1]" required />
                      </div>
                      <div id="wpforms-819-field_3-container" className={"wpforms-field wpforms-field-number"}>
                        <label className={"wpforms-field-label"} htmlFor="wpforms-819-field_3">{contactContent.form.fields.phone} <span className={"wpforms-required-label"}>*</span></label>
                        <input type="number" pattern="\d*" id="wpforms-819-field_3" className={"wpforms-field-large wpforms-field-required"} name="wpforms[fields][3]" required />
                      </div>
                      <div id="wpforms-819-field_4-container" className={"wpforms-field wpforms-field-email"}>
                        <label className={"wpforms-field-label"} htmlFor="wpforms-819-field_4">{contactContent.form.fields.email} <span className={"wpforms-required-label"}>*</span></label>
                        <input type="email" id="wpforms-819-field_4" className={"wpforms-field-large wpforms-field-required"} name="wpforms[fields][4]" required />
                      </div>
                      <div id="wpforms-819-field_5-container" className={"wpforms-field wpforms-field-text"}>
                        <label className={"wpforms-field-label"} htmlFor="wpforms-819-field_5">{contactContent.form.fields.subject} <span className={"wpforms-required-label"}>*</span></label>
                        <input type="text" id="wpforms-819-field_5" className={"wpforms-field-large wpforms-field-required"} name="wpforms[fields][5]" required />
                      </div>
                      <div id="wpforms-819-field_6-container" className={"wpforms-field wpforms-field-textarea"}>
                        <label className={"wpforms-field-label"} htmlFor="wpforms-819-field_6">{contactContent.form.fields.message} <span className={"wpforms-required-label"}>*</span></label>
                        <textarea id="wpforms-819-field_6" className={"wpforms-field-medium wpforms-field-required"} name="wpforms[fields][6]" required style={{ overflow: "hidden", overflowWrap: "break-word", resize: "horizontal", height: "120px" }} />
                      </div>
                    </div>
                    <div className={"wpforms-field wpforms-field-hp"}>
                      <label htmlFor="wpforms-819-field-hp" className={"wpforms-field-label"}>{contactContent.form.fields.website}</label>
                      <input type="text" name="wpforms[hp]" id="wpforms-819-field-hp" className={"wpforms-field-medium"} />
                    </div>
                    <div className={"wpforms-submit-container"}>
                      <input type="hidden" name="wpforms[id]" defaultValue="819" />
                      <input type="hidden" name="wpforms[author]" defaultValue="1" />
                      <input type="hidden" name="wpforms[post_id]" defaultValue="116" />
                      <button type="submit" name="wpforms[submit]" className={"wpforms-submit "} id="wpforms-submit-819" value="wpforms-submit" aria-live="assertive">{contactContent.form.submitLabel}</button>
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
