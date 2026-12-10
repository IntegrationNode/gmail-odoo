// Página odoo-gmail-plugin-alternative.html de la web (spec 122: convertida una vez desde static-i18n). Se edita aquí: el HTML en las
// plantillas html``, los textos como ${t('clave')} en locales/<idioma>.json.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '../sitio/prefijo.js';
import { idiomaScript } from '../sitio/idioma.js';

export const ruta = "odoo-gmail-plugin-alternative.html";
export const prioridad = "0.9";
export const frecuencia = "monthly";
export const activa = null;
export const urlBoton = "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=alternative&utm_medium=content&utm_campaign=odoo_plugin_alternative&utm_content=navbar";
export const pieConServicios = true;
export const precios = false;
export const ogTipo = "website";
export const scripts = ["nav-menu.js"];

export const meta = (t) => ({
  descripcion: t("meta.alternative.description"),
  ogTitulo: t("meta.alternative.ogTitle"),
  ogDescripcion: t("meta.alternative.ogDescription"),
  twitterTitulo: t("meta.alternative.twitterTitle"),
  twitterDescripcion: t("meta.alternative.twitterDescription"),
  titulo: t("meta.alternative.title"),
});


export const jsonld = [
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://integrationnode.com/gmail-odoo/odoo-gmail-plugin-alternative.html#article",
        "headline": "Best Odoo Gmail Plugin Alternative - Chrome Extension with No API Key",
        "description": "Looking for an Odoo Gmail plugin alternative? Our Chrome extension needs no API key, works on self-hosted Odoo without code changes, and shows more of your Odoo next to each email.",
        "datePublished": "2025-11-22T00:00:00+00:00",
        "dateModified": "2026-02-22T00:00:00+00:00",
        "author": {
          "@id": "https://integrationnode.com/gmail-odoo/#organization"
        },
        "publisher": {
          "@id": "https://integrationnode.com/gmail-odoo/#organization"
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://integrationnode.com/gmail-odoo/odoo-gmail-plugin-alternative.html"
        },
        "keywords": [
          "odoo gmail plugin",
          "odoo gmail integration",
          "odoo gmail alternative",
          "odoo chrome extension",
          "odoo crm gmail"
        ],
        "articleSection": "Product Comparison",
        "inLanguage": "en"
      },
      {
        "@type": "SoftwareApplication",
        "name": "Odoo Integration for Gmail",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Chrome Browser",
        "offers": {
          "@type": "AggregateOffer",
          "lowPrice": "0",
          "highPrice": "19",
          "priceCurrency": "USD",
          "offerCount": "2"
        }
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
            "name": "Odoo Gmail Plugin Alternative",
            "item": "https://integrationnode.com/gmail-odoo/odoo-gmail-plugin-alternative.html"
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
    <main>

    <!-- Hero Section -->
    <section class="pricing-hero">
        <div class="container">
            <h1>${t("alternative.hero.title")}</h1>
            <p class="subtitle">${t("alternative.hero.subtitle")}</p>
            <div class="cta-buttons" style="margin-top: 2rem;">
                <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=alternative&amp;utm_medium=content&amp;utm_campaign=odoo_plugin_alternative&amp;utm_content=hero" target="_blank" class="btn btn-primary btn-lg">${t("alternative.hero.cta")}</a>
            </div>
        </div>
    </section>

    <!-- Why Switch Section -->
    <section class="pricing-plans">
        <div class="container">
            <h2>${t("alternative.whySwitch.title")}</h2>
            <p class="section-subtitle">${t("alternative.whySwitch.subtitle")}</p>

            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <span class="material-symbols-outlined">link</span>
                    </div>
                    <h3>${t("alternative.whySwitch.session.title")}</h3>
                    <p>${t("alternative.whySwitch.session.description")}</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <span class="material-symbols-outlined">dns</span>
                    </div>
                    <h3>${t("alternative.whySwitch.compatibility.title")}</h3>
                    <p>${t("alternative.whySwitch.compatibility.description")}</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <span class="material-symbols-outlined">search</span>
                    </div>
                    <h3>${t("alternative.whySwitch.features.title")}</h3>
                    <p>${t("alternative.whySwitch.features.description")}</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Self-hosted / On-Premise Section -->
    <section class="pricing-plans">
        <div class="container">
            <h2>${t("alternative.onPremise.title")}</h2>
            <p class="section-subtitle">${t("alternative.onPremise.intro")}</p>

            <div class="info-box" style="max-width: 760px; margin: 0 auto 1.5rem;">
                <strong>${t("alternative.onPremise.officialTitle")}</strong>
                <ol style="margin: 0.75rem 0 0; padding-left: 1.25rem;">
                    <li>${t("alternative.onPremise.step1")}</li>
                    <li>${t("alternative.onPremise.step2")}</li>
                    <li>${t("alternative.onPremise.step3")}</li>
                    <li>${t("alternative.onPremise.step4")}</li>
                    <li>${t("alternative.onPremise.step5")}</li>
                </ol>
            </div>

            <div class="info-box" style="max-width: 760px; margin: 0 auto;">
                <strong>${t("alternative.onPremise.oursTitle")}</strong>
                <p>${t("alternative.onPremise.oursBody")}</p>
            </div>

            <p class="small-text" style="max-width: 760px; margin: 1rem auto 0; text-align: center;">${t("alternative.onPremise.footnote")}</p>
        </div>
    </section>

    <!-- Quick Migration Section -->
    <section class="pricing-plans" style="background: var(--color-bg);">
        <div class="container">
            <h2>${t("alternative.migration.title")}</h2>
            <p class="section-subtitle">${t("alternative.migration.subtitle")}</p>

            <div class="migration-steps">
                <div class="migration-step">
                    <div class="step-number">1</div>
                    <h3>${t("alternative.migration.step1.title")}</h3>
                    <p>${t("alternative.migration.step1.description")}</p>
                </div>
                <div class="migration-step">
                    <div class="step-number">2</div>
                    <h3>${t("alternative.migration.step2.title")}</h3>
                    <p>${t("alternative.migration.step2.description")}</p>
                </div>
                <div class="migration-step">
                    <div class="step-number">3</div>
                    <h3>${t("alternative.migration.step3.title")}</h3>
                    <p>${t("alternative.migration.step3.description")}</p>
                </div>
            </div>

            <div class="info-box" style="max-width: 700px; margin: 2rem auto 0;">
                <strong>${t("alternative.migration.noDataMigration.title")}</strong>
                <p>${t("alternative.migration.noDataMigration.description")}</p>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="outlook-callout-section">
        <div class="container">
            <p class="outlook-callout"><span>${t("outlookWaitlist.text")}</span>
            <a href="https://integrationnode.com/outlook-odoo/?src=comparison"><strong>${t("outlookWaitlist.cta")}</strong></a></p>
        </div>
    </section>

    <section class="pricing-cta">
        <div class="container">
            <h2>${t("alternative.cta.title")}</h2>
            <p>${t("alternative.cta.subtitle")}</p>
            <div class="cta-buttons">
                <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=alternative&amp;utm_medium=content&amp;utm_campaign=odoo_plugin_alternative&amp;utm_content=footer_cta" target="_blank" class="btn btn-primary btn-lg">${t("alternative.cta.tryFree")}</a>
                <a href="comparison.html" class="btn btn-secondary btn-lg">${t("alternative.cta.seeComparison")}</a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    </main>
`;
};

export const final = (ctx) => {
  const { t } = ctx;
  const p = prefijo(ctx);
  return html`

    
    ${idiomaScript()}
    
    
`;
};
