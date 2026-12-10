// Generado por herramientas/migrar/convertir.js desde src/team.html (spec 122). Mientras exista src/, se
// cambia la fuente y se vuelve a convertir; después, se edita aquí.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '../sitio/prefijo.js';
import { idiomaScript } from '../sitio/idioma.js';

export const ruta = "team.html";
export const prioridad = "0.8";
export const frecuencia = "monthly";
export const activa = null;
export const urlBoton = "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&utm_medium=web&utm_campaign=site&utm_content=pricing_navbar";
export const pieConServicios = true;
export const precios = true;
export const ogTipo = "website";
export const scripts = ["regional-pricing.js","nav-menu.js"];

export const meta = (t) => ({
  descripcion: t("meta.team.description"),
  ogTitulo: t("meta.team.ogTitle"),
  ogDescripcion: t("meta.team.ogDescription"),
  twitterTitulo: t("meta.team.twitterTitle"),
  twitterDescripcion: t("meta.team.twitterDescription"),
  titulo: t("meta.team.title"),
});


export const jsonld = [
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "name": "Odoo Integration for Gmail · Team",
        "description": "Plus for the whole team on a single invoice, with per-seat volume pricing. Minimum 3 seats; 20% less from 5 seats and 28% less from 10.",
        "brand": {
          "@type": "Brand",
          "name": "IntegrationNode"
        },
        "offers": [
          {
            "@type": "Offer",
            "name": "Team Monthly",
            "price": "19",
            "priceCurrency": "USD",
            "priceValidUntil": "2027-12-31",
            "description": "Per seat per month, 3-4 seats. 15.20 USD from 5 seats and 13.68 USD from 10.",
            "url": "https://integrationnode.com/gmail-odoo/team.html",
            "availability": "https://schema.org/InStock"
          },
          {
            "@type": "Offer",
            "name": "Team Yearly",
            "price": "182.40",
            "priceCurrency": "USD",
            "priceValidUntil": "2027-12-31",
            "description": "Per seat per year, 3-4 seats. 145.92 USD from 5 seats and 131.33 USD from 10.",
            "url": "https://integrationnode.com/gmail-odoo/team.html",
            "availability": "https://schema.org/InStock"
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://integrationnode.com/gmail-odoo/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Pricing",
            "item": "https://integrationnode.com/gmail-odoo/pricing.html"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Team",
            "item": "https://integrationnode.com/gmail-odoo/team.html"
          }
        ]
      }
    ]
  }
];

export const cuerpo = (ctx) => {
  const { t } = ctx;
  const p = prefijo(ctx);
  return html`

    <main class="team-page">
    <!-- Hero: lo que da Team a quien paga (tablero Spec080-team-pagina) -->
    <section class="team-hero">
        <div class="container team-hero__grid">
            <div class="team-hero__text">
                <span class="team-eyebrow-pill">${t("teamPage.hero.eyebrow")}</span>
                <h1><span>${t("teamPage.hero.title1")}</span><br><span>${t("teamPage.hero.title2")}</span></h1>
                <p class="team-lead">${t("teamPage.hero.subtitle")}</p>
                <div class="team-actions">
                    <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&amp;utm_medium=web&amp;utm_campaign=site&amp;utm_content=team_page" target="_blank" rel="noopener" class="btn btn-primary btn-lg" data-team-checkout>${t("teamPage.hero.cta")}</a>
                    <a href="#team-pricing" class="btn btn-outline btn-lg">${t("teamPage.hero.seePrices")}</a>
                </div>
                <ul class="team-chips">
                    <li><span class="material-symbols-outlined team-tick" aria-hidden="true">check</span><span>${t("teamPage.hero.chip1")}</span></li>
                    <li><span class="material-symbols-outlined team-tick" aria-hidden="true">check</span><span>${t("teamPage.hero.chip2")}</span></li>
                    <li><span class="material-symbols-outlined team-tick" aria-hidden="true">check</span><span>${t("teamPage.hero.chip3")}</span></li>
                </ul>
                <p class="team-note">${t("teamPage.hero.trialNote")}</p>
            </div>
            <!-- Ilustración del control: no es una captura de Polar -->
            <figure class="team-illus">
                <div class="team-illus__head"><b>${t("teamPage.illus.team")}</b>
                    <span class="team-illus__seats"><span>${t("teamPage.illus.seats")}</span><span class="team-stepper" aria-hidden="true">−</span><b>5</b><span class="team-stepper" aria-hidden="true">+</span></span></div>
                <ul class="team-people">
                    <li class="team-person"><span class="team-person__avatar" aria-hidden="true">A</span><span class="team-person__who"><b>Ana López</b><span>ana@<span>${t("teamPage.illus.domain")}</span></span></span><span class="team-person__state is-active">${t("teamPage.illus.active")}</span><span class="team-person__remove">${t("teamPage.illus.remove")}</span></li>
                    <li class="team-person"><span class="team-person__avatar" aria-hidden="true">L</span><span class="team-person__who"><b>Luis Martín</b><span>luis@<span>${t("teamPage.illus.domain")}</span></span></span><span class="team-person__state is-active">${t("teamPage.illus.active")}</span><span class="team-person__remove">${t("teamPage.illus.remove")}</span></li>
                    <li class="team-person"><span class="team-person__avatar" aria-hidden="true">M</span><span class="team-person__who"><b>Marta Gil</b><span>marta@<span>${t("teamPage.illus.domain")}</span></span></span><span class="team-person__state is-active">${t("teamPage.illus.active")}</span><span class="team-person__remove">${t("teamPage.illus.remove")}</span></li>
                    <li class="team-person"><span class="team-person__avatar" aria-hidden="true">J</span><span class="team-person__who"><b>Jorge Ruiz</b><span>jorge@<span>${t("teamPage.illus.domain")}</span></span></span><span class="team-person__state is-invited">${t("teamPage.illus.invited")}</span><span class="team-person__remove">${t("teamPage.illus.remove")}</span></li>
                </ul>
                <div class="team-illus__invite"><span class="team-illus__input">${t("teamPage.illus.placeholder")}</span><span class="team-illus__btn">${t("teamPage.illus.invite")}</span></div>
                <div class="team-illus__invoice"><span>${t("teamPage.illus.invoice")}</span><b>$<span data-plan="team" data-price="illus">76</span></b></div>
                <figcaption>${t("teamPage.illus.caption")}</figcaption>
            </figure>
        </div>
    </section>

    <!-- Por qué Team -->
    <section class="team-section">
        <div class="container">
            <div class="team-heading">
                <span class="team-eyebrow">${t("teamPage.why.eyebrow")}</span>
                <h2>${t("teamPage.why.title")}</h2>
                <p>${t("teamPage.why.subtitle")}</p>
            </div>
            <div class="team-cards">
                <div class="team-card"><span class="material-symbols-outlined team-card__icon" aria-hidden="true">receipt_long</span><h3>${t("teamPage.why.c1t")}</h3><p>${t("teamPage.why.c1x")}</p></div>
                <div class="team-card"><span class="material-symbols-outlined team-card__icon" aria-hidden="true">person_add</span><h3>${t("teamPage.why.c2t")}</h3><p>${t("teamPage.why.c2x")}</p></div>
                <div class="team-card"><span class="material-symbols-outlined team-card__icon" aria-hidden="true">rocket_launch</span><h3>${t("teamPage.why.c3t")}</h3><p>${t("teamPage.why.c3x")}</p></div>
            </div>
        </div>
    </section>

    <!-- Precio por asiento -->
    <section class="team-section team-section--soft" id="team-pricing">
        <div class="container">
            <div class="team-heading">
                <span class="team-eyebrow">${t("teamPage.price.eyebrow")}</span>
                <h2>${t("teamPage.price.title")}</h2>
                <p>${t("teamPage.price.subtitle")}</p>
            </div>
            <div class="team-table" role="table">
                <div class="team-tier team-tier--head" role="row">
                    <span role="columnheader">${t("teamPage.price.colSize")}</span>
                    <span role="columnheader">${t("teamPage.price.colMonthly")}</span>
                    <span role="columnheader"><span>${t("teamPage.price.colAnnual")}</span> <span class="team-accent">${t("teamPage.price.annualSave")}</span></span>
                </div>
                <div class="team-tier" role="row"><span class="team-tier__size" role="rowheader"><span>${t("teamPage.price.tier1")}</span></span><span class="team-tier__cell" role="cell"><span class="team-price"><s class="price-anchor" hidden><span class="sr-only">${t("teamPage.price.previous")}</span><span class="anchor-currency">$</span><span data-plan="team" data-anchor="t1m">19</span></s> <b class="team-price__value">$<span data-plan="team" data-price="t1m">19</span></b><span class="team-price__unit">${t("teamPage.price.perMonth")}</span></span></span><span class="team-tier__cell" role="cell"><span class="team-price"><s class="price-anchor" hidden><span class="sr-only">${t("teamPage.price.previous")}</span><span class="anchor-currency">$</span><span data-plan="team" data-anchor="t1a">182.40</span></s> <b class="team-price__value">$<span data-plan="team" data-price="t1a">182.40</span></b><span class="team-price__unit">${t("teamPage.price.perYear")}</span></span></span></div>
                <div class="team-tier" role="row"><span class="team-tier__size" role="rowheader"><span>${t("teamPage.price.tier2")}</span> <span class="team-badge">${t("teamPage.price.tier2badge")}</span></span><span class="team-tier__cell" role="cell"><span class="team-price"><s class="price-anchor" hidden><span class="sr-only">${t("teamPage.price.previous")}</span><span class="anchor-currency">$</span><span data-plan="team" data-anchor="t2m">15.20</span></s> <b class="team-price__value">$<span data-plan="team" data-price="t2m">15.20</span></b><span class="team-price__unit">${t("teamPage.price.perMonth")}</span></span></span><span class="team-tier__cell" role="cell"><span class="team-price"><s class="price-anchor" hidden><span class="sr-only">${t("teamPage.price.previous")}</span><span class="anchor-currency">$</span><span data-plan="team" data-anchor="t2a">145.92</span></s> <b class="team-price__value">$<span data-plan="team" data-price="t2a">145.92</span></b><span class="team-price__unit">${t("teamPage.price.perYear")}</span></span></span></div>
                <div class="team-tier" role="row"><span class="team-tier__size" role="rowheader"><span>${t("teamPage.price.tier3")}</span> <span class="team-badge">${t("teamPage.price.tier3badge")}</span></span><span class="team-tier__cell" role="cell"><span class="team-price"><s class="price-anchor" hidden><span class="sr-only">${t("teamPage.price.previous")}</span><span class="anchor-currency">$</span><span data-plan="team" data-anchor="t3m">13.68</span></s> <b class="team-price__value">$<span data-plan="team" data-price="t3m">13.68</span></b><span class="team-price__unit">${t("teamPage.price.perMonth")}</span></span></span><span class="team-tier__cell" role="cell"><span class="team-price"><s class="price-anchor" hidden><span class="sr-only">${t("teamPage.price.previous")}</span><span class="anchor-currency">$</span><span data-plan="team" data-anchor="t3a">131.33</span></s> <b class="team-price__value">$<span data-plan="team" data-price="t3a">131.33</span></b><span class="team-price__unit">${t("teamPage.price.perYear")}</span></span></span></div>
                <p class="team-table__foot">${t("teamPage.price.footnote")}</p>
            </div>
        </div>
    </section>

    <!-- Cada asiento, con Plus completo -->
    <section class="team-section">
        <div class="container team-plus">
            <img src="${p}assets/team/panel-plus.webp" width="320" height="720" loading="lazy" alt="${t("teamPage.plus.imgAlt")}">
            <div class="team-plus__text">
                <span class="team-eyebrow">${t("teamPage.plus.eyebrow")}</span>
                <h2>${t("teamPage.plus.title")}</h2>
                <ul>
                    <li><span class="material-symbols-outlined team-tick" aria-hidden="true">check</span><span>${t("teamPage.plus.p1")}</span></li>
                    <li><span class="material-symbols-outlined team-tick" aria-hidden="true">check</span><span>${t("teamPage.plus.p2")}</span></li>
                    <li><span class="material-symbols-outlined team-tick" aria-hidden="true">check</span><span>${t("teamPage.plus.p3")}</span></li>
                    <li><span class="material-symbols-outlined team-tick" aria-hidden="true">check</span><span>${t("teamPage.plus.p4")}</span></li>
                </ul>
            </div>
        </div>
    </section>

    <!-- Preguntas -->
    <section class="team-section team-section--soft">
        <div class="container">
            <div class="team-heading">
                <span class="team-eyebrow">${t("teamPage.faq.eyebrow")}</span>
                <h2>${t("teamPage.faq.title")}</h2>
            </div>
            <div class="team-faq">
                <div class="team-faq__item"><h3>${t("teamPage.faq.q1")}</h3><p>${t("teamPage.faq.a1")}</p></div>
                <div class="team-faq__item"><h3>${t("teamPage.faq.q2")}</h3><p>${t("teamPage.faq.a2")}</p></div>
                <div class="team-faq__item"><h3>${t("teamPage.faq.q3")}</h3><p>${t("teamPage.faq.a3")}</p></div>
                <div class="team-faq__item"><h3>${t("teamPage.faq.q4")}</h3><p>${t("teamPage.faq.a4")}</p></div>
            </div>
        </div>
    </section>

    <!-- Cierre -->
    <section class="team-final">
        <div class="container">
            <h2>${t("teamPage.final.title")}</h2>
            <p>${t("teamPage.final.subtitle")}</p>
            <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&amp;utm_medium=web&amp;utm_campaign=site&amp;utm_content=team_page" target="_blank" rel="noopener" class="btn btn-lg team-final__btn" data-team-checkout>${t("teamPage.final.cta")}</a>
            <a href="user-guide.html#team" class="team-final__guide">${t("teamPage.final.guide")}</a>
        </div>
    </section>
    </main>

    <!-- Footer -->
    `;
};

export const final = (ctx) => {
  const { t } = ctx;
  const p = prefijo(ctx);
  return html`

    
    ${idiomaScript()}
    
    
    
    
`;
};
