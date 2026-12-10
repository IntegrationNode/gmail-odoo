// Página comparison.html de la web (spec 122: convertida una vez desde static-i18n). Se edita aquí: el HTML en las
// plantillas html``, los textos como ${t('clave')} en locales/<idioma>.json.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '../sitio/prefijo.js';
import { idiomaScript } from '../sitio/idioma.js';

export const ruta = "comparison.html";
export const prioridad = "0.8";
export const frecuencia = "monthly";
export const activa = null;
export const urlBoton = "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=comparison&utm_medium=content&utm_campaign=vs_appsscript&utm_content=navbar";
export const pieConServicios = true;
export const precios = false;
export const ogTipo = "website";
export const scripts = ["nav-menu.js"];

export const meta = (t) => ({
  descripcion: t("meta.comparison.description"),
  ogTitulo: t("meta.comparison.ogTitle"),
  ogDescripcion: t("meta.comparison.ogDescription"),
  twitterTitulo: t("meta.comparison.twitterTitle"),
  twitterDescripcion: t("meta.comparison.twitterDescription"),
  titulo: t("meta.comparison.title"),
});


export const jsonld = [
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://integrationnode.com/gmail-odoo/comparison.html#article",
        "headline": "Odoo Gmail Integration Comparison: Chrome Extension vs Official Plugin",
        "description": "Detailed comparison between Odoo Integration for Gmail Chrome extension and the official Odoo Gmail plugin. Compare speed, features, compatibility, and pricing.",
        "datePublished": "2025-11-22T00:00:00+00:00",
        "dateModified": "2026-08-23T00:00:00+00:00",
        "author": {
          "@id": "https://integrationnode.com/gmail-odoo/#organization"
        },
        "publisher": {
          "@id": "https://integrationnode.com/gmail-odoo/#organization"
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://integrationnode.com/gmail-odoo/comparison.html"
        },
        "keywords": [
          "odoo gmail comparison",
          "odoo plugin vs extension",
          "odoo gmail integration review",
          "best odoo gmail tool"
        ],
        "articleSection": "Product Comparison",
        "inLanguage": "en"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What's the difference between this extension and the official Odoo Gmail Plugin?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our extension is a Chrome extension that runs inside Gmail and connects to Odoo with your own Odoo session, so it needs no API key and no code on self-hosted Odoo. The official Odoo Gmail Plugin is a Google Workspace add-on built on Google Apps Script."
            }
          },
          {
            "@type": "Question",
            "name": "Does the extension work with self-hosted Odoo without code changes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, unlike the official plugin which requires modifying your Odoo repository for self-hosted instances, our extension works with any Odoo instance (Odoo.sh or self-hosted) without any code modifications."
            }
          },
          {
            "@type": "Question",
            "name": "How do I switch from the official Odoo Gmail Plugin to this extension?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Switching takes less than 2 minutes: 1) Install the extension from Chrome Web Store, 2) Enter your Odoo URL — you're already signed in to Odoo, so no API key is needed, 3) Start using it. No data migration needed - your Odoo data stays exactly where it is."
            }
          },
          {
            "@type": "Question",
            "name": "Does this extension have features the official plugin doesn't?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. The official plugin shows contacts, the first 5 opportunities, tasks and tickets, and logs emails. Our extension also brings quotations and confirmed sales orders, financial insights with outstanding and overdue amounts, messages in Odoo, related contacts by domain, multi-company support, real-time search with every record page by page, automatic logging of a thread's replies (private beta), and Odoo notifications organized inside Gmail. The one thing the official plugin has and we do not is IAP company enrichment."
            }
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
            "name": "Comparison",
            "item": "https://integrationnode.com/gmail-odoo/comparison.html"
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

    <!-- Comparison Hero -->
    <section class="pricing-hero">
        <div class="container">
            <h1>${t("comparison.hero.title")}</h1>
            <p class="subtitle">${t("comparison.hero.subtitle")}</p>
        </div>
    </section>

    <!-- Quick Comparison Cards -->
    <section class="pricing-plans">
        <div class="container">
            <div class="pricing-grid-extended">
                <!-- Our Extension (Featured) -->
                <div class="pricing-card-extended featured">
                    <div class="plan-header">
                        <h3>${t("comparison.cards.extension.name")}</h3>
                        <p class="plan-description">${t("comparison.cards.extension.description")}</p>
                    </div>
                    <div class="plan-features">
                        <h4>${t("comparison.cards.extension.highlights")}</h4>
                        <ul>
                            <li><span class="check">✓</span> <span>${t("comparison.cards.extension.feature3")}</span></li>
                            <li><span class="check">✓</span> <span>${t("comparison.cards.extension.feature4")}</span></li>
                            <li><span class="check">✓</span> <span>${t("comparison.cards.extension.feature5")}</span></li>
                            <li><span class="check">✓</span> <span>${t("comparison.cards.extension.feature6")}</span></li>
                            <li><span class="check">✓</span> <span>${t("comparison.cards.extension.feature7")}</span></li>
                            <li><span class="check">✓</span> <span>${t("comparison.cards.extension.feature8")}</span></li>
                            <li><span class="check">✓</span> <span>${t("comparison.cards.extension.feature9")}</span></li>
                        </ul>
                    </div>
                    <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=comparison&amp;utm_medium=content&amp;utm_campaign=vs_appsscript&amp;utm_content=card" target="_blank" class="btn btn-primary btn-block">${t("comparison.cards.extension.cta")}</a>
                </div>

                <!-- Odoo Gmail Plugin -->
                <div class="pricing-card-extended">
                    <div class="plan-header">
                        <h3>${t("comparison.cards.plugin.name")}</h3>
                        <p class="plan-description">${t("comparison.cards.plugin.description")}</p>
                    </div>
                    <div class="plan-features">
                        <h4>${t("comparison.cards.plugin.highlights")}</h4>
                        <ul>
                            <li><span class="check">✓</span> <span>${t("comparison.cards.plugin.feature1")}</span></li>
                            <li><span class="check">✓</span> <span>${t("comparison.cards.plugin.feature2")}</span></li>
                            <li><span class="check">✓</span> <span>${t("comparison.cards.plugin.feature3")}</span></li>
                            <li><span class="cross-red">✗</span> <span>${t("comparison.cards.plugin.feature6")}</span></li>
                            <li><span class="cross-red">✗</span> <span>${t("comparison.cards.plugin.feature7")}</span></li>
                        </ul>
                    </div>
                    <a href="https://www.odoo.com/documentation/18.0/applications/general/integrations/mail_plugins/gmail.html" target="_blank" class="btn btn-outline btn-block">${t("comparison.cards.plugin.cta")}</a>
                </div>
            </div>
        </div>
    </section>

    <!-- Detailed Comparison Table -->
    <section class="comparison-table-section">
        <div class="container">
            <h2>${t("comparison.table.title")}</h2>
            <div class="table-wrapper">
                <table class="comparison-table">
                    <thead>
                        <tr>
                            <th>${t("comparison.table.feature")}</th>
                            <th class="featured-col">${t("comparison.cards.extension.name")}</th>
                            <th>${t("comparison.cards.plugin.name")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <!-- Setup Section -->
                        <tr class="section-header">
                            <td colspan="3"><strong>${t("comparison.table.setup")}</strong></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.connection")}</td>
                            <td><span class="check-green">✓</span> <span>${t("comparison.table.connectionOurs")}</span></td>
                            <td><span>${t("comparison.table.connectionPlugin")}</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.apiKeyRow")}</td>
                            <td><span>${t("comparison.table.apiKeyOurs")}</span></td>
                            <td><span>${t("comparison.table.apiKeyPlugin")}</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.store")}</td>
                            <td>${t("comparison.table.storeOurs")}</td>
                            <td>${t("comparison.table.storePlugin")}</td>
                        </tr>

                        <tr>
                            <td>${t("comparison.table.technology")}</td>
                            <td>${t("comparison.table.chromeAPIs")}</td>
                            <td>Apps Script</td>
                        </tr>

                        <!-- User Experience Section -->
                        <tr class="section-header">
                            <td colspan="3"><strong>${t("comparison.table.userExperience")}</strong></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.realtimeSearch")}</td>
                            <td><span class="check-green">✓</span> (PLUS)</td>
                            <td><span class="cross-red">✗</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.pagination")}</td>
                            <td><span class="check-green">✓</span> (PLUS)</td>
                            <td><span class="cross-red">✗</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.hideSections")}</td>
                            <td><span class="check-green">✓</span> (PLUS)</td>
                            <td><span class="cross-red">✗</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.emailLogging")}</td>
                            <td><span>${t("comparison.table.enhanced")}</span></td>
                            <td><span>${t("comparison.table.basic")}</span></td>
                        </tr>

                        <!-- Odoo Data Section -->
                        <tr class="section-header">
                            <td colspan="3"><strong>${t("comparison.table.odooData")}</strong></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.contactsRow")}</td>
                            <td><span class="check-green">✓</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.recordsRow")}</td>
                            <td><span class="check-green">✓</span> <span>${t("comparison.table.recordsOurs")}</span></td>
                            <td><span>${t("comparison.table.recordsPlugin")}</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.quotationsRow")}</td>
                            <td><span class="check-green">✓</span> (PLUS)</td>
                            <td><span class="cross-red">✗</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.financialRow")}</td>
                            <td><span class="check-green">✓</span> (PLUS)</td>
                            <td><span class="cross-red">✗</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.activitiesRow")}</td>
                            <td><span class="check-green">✓</span> (PLUS)</td>
                            <td><span class="cross-red">✗</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.relatedContactsRow")}</td>
                            <td><span class="check-green">✓</span> (PLUS)</td>
                            <td><span class="cross-red">✗</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.multiCompanyRow")}</td>
                            <td><span class="check-green">✓</span> (PLUS)</td>
                            <td><span class="cross-red">✗</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.enrichmentRow")}</td>
                            <td><span class="cross-red">✗</span></td>
                            <td><span class="check-green">✓</span> <span>${t("comparison.table.enrichmentPlugin")}</span></td>
                        </tr>

                        <!-- Automation Section -->
                        <tr class="section-header">
                            <td colspan="3"><strong>${t("comparison.table.automation")}</strong></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.autoLogRow")}</td>
                            <td><span class="check-green">✓</span> (PLUS)</td>
                            <td><span class="cross-red">✗</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.notificationsRow")}</td>
                            <td><span class="check-green">✓</span> (PLUS)</td>
                            <td><span class="cross-red">✗</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.recordMenuRow")}</td>
                            <td><span class="check-green">✓</span></td>
                            <td><span class="cross-red">✗</span></td>
                        </tr>

                        <!-- Compatibility Section -->
                        <tr class="section-header">
                            <td colspan="3"><strong>${t("comparison.table.compatibility")}</strong></td>
                        </tr>
                        <tr>
                            <td>Odoo.sh</td>
                            <td><span class="check-green">✓</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.selfHosted")}</td>
                            <td><span class="check-green">✓</span> <span>${t("comparison.table.noCodeChanges")}</span></td>
                            <td><span>${t("comparison.table.requiresRepoMod")}</span></td>
                        </tr>
                        <tr>
                            <td>${t("comparison.table.odooVersions")}</td>
                            <td>14+</td>
                            <td>14+</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </section>

    <!-- Self-hosted / On-Premise Section -->
    <section class="comparison-table-section" style="background: var(--color-bg);">
        <div class="container">
            <h2>${t("comparison.onPremise.title")}</h2>
            <p class="section-subtitle">${t("comparison.onPremise.intro")}</p>

            <div class="info-box" style="max-width: 760px; margin: 0 auto 1.5rem;">
                <strong>${t("comparison.onPremise.officialTitle")}</strong>
                <ol style="margin: 0.75rem 0 0; padding-left: 1.25rem;">
                    <li>${t("comparison.onPremise.step1")}</li>
                    <li>${t("comparison.onPremise.step2")}</li>
                    <li>${t("comparison.onPremise.step3")}</li>
                    <li>${t("comparison.onPremise.step4")}</li>
                    <li>${t("comparison.onPremise.step5")}</li>
                </ol>
            </div>

            <div class="info-box" style="max-width: 760px; margin: 0 auto;">
                <strong>${t("comparison.onPremise.oursTitle")}</strong>
                <p>${t("comparison.onPremise.oursBody")}</p>
            </div>

            <p class="small-text" style="max-width: 760px; margin: 1rem auto 0; text-align: center;">${t("comparison.onPremise.footnote")}</p>
        </div>
    </section>

    <!-- Migration Section -->
    <section class="pricing-plans" style="background: var(--color-bg);">
        <div class="container">
            <h2>${t("comparison.migration.title")}</h2>
            <p class="section-subtitle">${t("comparison.migration.subtitle")}</p>

            <div class="migration-steps">
                <div class="migration-step">
                    <div class="step-number">1</div>
                    <h3>${t("comparison.migration.step1.title")}</h3>
                    <p>${t("comparison.migration.step1.description")}</p>
                </div>
                <div class="migration-step">
                    <div class="step-number">2</div>
                    <h3>${t("comparison.migration.step2.title")}</h3>
                    <p>${t("comparison.migration.step2.description")}</p>
                </div>
                <div class="migration-step">
                    <div class="step-number">3</div>
                    <h3>${t("comparison.migration.step3.title")}</h3>
                    <p>${t("comparison.migration.step3.description")}</p>
                </div>
            </div>

            <div class="info-box" style="max-width: 700px; margin: 2rem auto 0;">
                <strong>${t("comparison.migration.noDataMigration.title")}</strong>
                <p>${t("comparison.migration.noDataMigration.description")}</p>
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
            <h2>${t("comparison.cta.title")}</h2>
            <p>${t("comparison.cta.subtitle")}</p>
            <div class="cta-buttons">
                <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=comparison&amp;utm_medium=content&amp;utm_campaign=vs_appsscript&amp;utm_content=footer_cta" target="_blank" class="btn btn-primary btn-lg">${t("comparison.cta.tryFree")}</a>
                <a href="pricing.html" class="btn btn-secondary btn-lg">${t("comparison.cta.seePricing")}</a>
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
