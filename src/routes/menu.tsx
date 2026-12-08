import { useEffect, useState, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import repairCSS from "../styles/import-repairs.css?raw";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/menu")({
  head: () => ({ meta: [{ title: "Menu | Restaurant de Klandermuelen" }, { name: "description", content: "De menukaart van Restaurant de Klandermuelen in Dordrecht: sharing is caring en lunch." }, { property: "og:title", content: "Menu | Restaurant de Klandermuelen" }, { property: "og:description", content: "De menukaart van Restaurant de Klandermuelen in Dordrecht: sharing is caring en lunch." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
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
                    <li id="menu-item-963" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-963"}>
                      <a aria-current="page" href="/menu">Menu</a>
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
<hgroup className={"pixcode  pixcode--heading article__headline"}>
<h1 className={"headline__primary"}>Sharing is caring</h1>
</hgroup>
<div className={"pixcode  pixcode--separator  separator separator--flower separator_color--color"}>✻</div>
	<div className={"pixcode  pixcode--\x67rid  \x67rid"}>
			<div className={"grid__item six-twelfths palm-one-whole"}>
		
<div className={"menu-list menu-list__dotted"}>
<h2 className={"menu-list__title"}>Sharing is caring</h2>
<hr className={"separator"} />
<ul className={"menu-list__items"}>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Olijven</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€6.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Broodplankje met Smeersels</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>breekbrood met 3 wisselende smeersels</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€10.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Bruschetta</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€11.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Taco Pulled Chicken (2 stuks)</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€12.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Taco Tonijn (2 stuks)</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€14.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Carpaccio Rolls</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Truffelmayo, spekjes, puttenmix &amp; parmezaanse kaas</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€14.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Flamed beef</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Truffelmayo, srirachamayo, zoetzure groenten &amp; sla</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€16.50</span></li>
</ul>
<h2 className={"menu-list__title"}>Chicken</h2>
<hr className={"separator"} />
<ul className={"menu-list__items"}>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Crispy chicken pops</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€13.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Gyoza</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€13.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Kip Spiesjes</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€14.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Empanada</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€14.50</span></li>
</ul>
<h2 className={"menu-list__title"}>Sushi Rol (8 stuks)</h2>
<hr className={"separator"} />
<ul className={"menu-list__items"}>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Beef Truffle</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€20.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Flamed Salmon</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€20.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Spicy Tuna</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€20.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Dragon Rol</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€20.50</span></li>
</ul>
<h2 className={"menu-list__title"}>Nacho's</h2>
<hr className={"separator"} />
<ul className={"menu-list__items"}>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Nacho's vegetarisch</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Tomatensalsa, crème fraîche, guacamole &amp; kaas</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€14.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Nacho's Pulled Chicken</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Pulled chicken, tomatensalsa, crème fraîche, guacamole &amp; kaas</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€19.50</span></li>
</ul>
</div>

	</div>
	<div className={"grid__item six-twelfths palm-one-whole"}>
		
<div className={"menu-list menu-list__dotted"}>
<h2 className={"menu-list__title"}>Flammkuchen</h2>
<hr className={"separator"} />
<ul className={"menu-list__items"}>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Flammkuchen Spek</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Crème fraîche, kaas, ui, spek &amp; peterselie</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€16.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Flammkuchen Geitenkaas</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Crème fraîche, honing, kaas, geitenkaas, walnoten &amp; rucola</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€17.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Flammkuchen Tuna Melt</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Tonijnsalade, crème fraîche, kaas &amp; ui</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€18.50</span></li>
</ul>
<h2 className={"menu-list__title"}>American style</h2>
<hr className={"separator"} />
<ul className={"menu-list__items"}>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Kickin' Shrimps (7 stuks)</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€17.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Duo Klander Chicken Burgers</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€12.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Philly Cheese Buns (2 stuks)</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€12.95</span></li>
</ul>
<h2 className={"menu-list__title"}>Platters</h2>
<hr className={"separator"} />
<ul className={"menu-list__items"}>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Tapasplank</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Voor 2 personen</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€40.00</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Tapasplank Vegetarisch</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Voor 2 personen</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€30.00</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Tapasplank Deluxe</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Warme en koude gerechten, prijs per persoon, vanaf 2 personen</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€35.00</span></li>
</ul>
<h2 className={"menu-list__title"}>Loaded fries</h2>
<hr className={"separator"} />
<ul className={"menu-list__items"}>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Klanderfriet</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Zoete aardappelfriet, sriracha mayonaise, spekjes en parmezaanse kaas</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€11.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Truffelfriet</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€9.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Pulled chicken</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€14.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Philly Cheese Fries</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Friet, paprika, ui, kaassaus &amp; diamanthaas</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€17.50</span></li>
</ul>
</div>

	</div>
	</div>

<div className={"pixcode  pixcode--separator  separator separator--flower"}>✻</div>


<hgroup className={"pixcode  pixcode--heading article__headline"}>
<h1 className={"headline__primary"}>Lunch</h1>
</hgroup>
<div className={"pixcode  pixcode--separator  separator separator--flower separator_color--color"}>✻</div>
	<div className={"pixcode  pixcode--\x67rid  \x67rid"}>
			<div className={"grid__item six-twelfths palm-one-whole"}>
		
<div className={"menu-list menu-list__dotted"}>
<h2 className={"menu-list__title"}>Diversen (keuze uit rustique wit of rustique bruin brood)</h2>
<hr className={"separator"} />
<ul className={"menu-list__items"}>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Pannenkoek naturel</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Extra toevoeging €1.00 per stuk: spek, ham &amp; kaas</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€9.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Foccacia met Ham &amp; Kaas</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€9.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}>Omelet naturel</h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Extra toevoeging €1.00 per stuk: spek, ham &amp; kaas</span></p>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Extra toevoeging €2.00 per stuk: zalm</span><span className={"dots"} /><span className={"menu-list__item-price"}>€12.95</span></p>
</li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Uitsmijter naturel</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€12.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>2 kroketten met brood</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€13.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Boerenomelet</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Ui, paprika, champignon, ham &amp; kaas</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€15.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Twaalfuurtje</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€15.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Uitsmijter Carpaccio</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Met truffelmayonaise, spekjes, pittenmix &amp; parmezaanse kaas</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€17.95</span></li>
</ul>
<h2 className={"menu-list__title"}>Broodjes (witte of bruine bol)</h2>
<hr className={"separator"} />
<ul className={"menu-list__items"}>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Jonge Kaas</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€8.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Naanbrood Brie</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€13.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Naanbrood Pikante Kip</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€14.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Broodje Carpaccio</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€15.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Naanbrood Tonijn Duo</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€15.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Naanbrood Vitello Tonato</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€17.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Philly Cheese Steak</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€19.50</span></li>
</ul>
</div>

	</div>
	<div className={"grid__item six-twelfths palm-one-whole"}>
		
<div className={"menu-list menu-list__dotted"}>
<h2 className={"menu-list__title"}>Open Sandwiches</h2>
<hr className={"separator"} />
<ul className={"menu-list__items"}>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Caprese Melt</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Kaas, mozzarella, pesto, tomaat, rucola &amp; pittenmix</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€14.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Kip Clubsandwich</span><span className={"dots"} /></h4>
<span className={"dots"} /><span className={"menu-list__item-price"}>€16.95</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Drieluik Vis</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Gamba's, tonijn &amp; zalm</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€19.50</span></li>
<li className={"menu-list__item"}>
<h4 className={"menu-list__item-title"}><span className={"item_title"}>Steak Sandwich</span><span className={"dots"} /></h4>
<p className={"menu-list__item-desc"}><span className={"desc__content"}>Getrancheerde bavette, truffelmayonaise, parmezaanse kaas</span></p>
<span className={"dots"} /><span className={"menu-list__item-price"}>€19.50</span></li>
</ul>
</div>

	</div>
	</div>

<div className={"pixcode  pixcode--separator  separator separator--flower"}>✻</div>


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
