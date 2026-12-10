// Página pricing.html de la web (spec 122: convertida una vez desde static-i18n). Se edita aquí: el HTML en las
// plantillas html``, los textos como ${t('clave')} en locales/<idioma>.json.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '../sitio/prefijo.js';
import { idiomaScript } from '../sitio/idioma.js';

export const ruta = "pricing.html";
export const prioridad = "0.9";
export const frecuencia = "monthly";
export const activa = "pricing";
export const urlBoton = "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&utm_medium=web&utm_campaign=site&utm_content=pricing_navbar";
export const pieConServicios = true;
export const precios = true;
export const ogTipo = "website";
export const scripts = ["regional-pricing.js","offers-web.js","nav-menu.js"];

export const meta = (t) => ({
  descripcion: t("meta.pricing.description"),
  ogTitulo: t("meta.pricing.ogTitle"),
  ogDescripcion: t("meta.pricing.ogDescription"),
  twitterTitulo: t("meta.pricing.twitterTitle"),
  twitterDescripcion: t("meta.pricing.twitterDescription"),
  titulo: t("meta.pricing.title"),
});


export const jsonld = [
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "name": "Odoo Integration for Gmail",
        "description": "Chrome extension for Gmail-Odoo CRM integration. View contacts, create opportunities, tasks, and tickets directly in Gmail.",
        "image": "https://integrationnode.com/gmail-odoo/assets/og-image.png",
        "brand": {
          "@type": "Brand",
          "name": "IntegrationNode"
        },
        "offers": [
          {
            "@type": "Offer",
            "name": "Free Plan",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2027-12-31",
            "itemCondition": "https://schema.org/NewCondition",
            "description": "5 records per section, basic email logging, unlimited contacts"
          },
          {
            "@type": "Offer",
            "name": "PLUS Monthly",
            "price": "19",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2027-12-31",
            "itemCondition": "https://schema.org/NewCondition",
            "description": "Every record in each section, real-time search, multi-company, financial insights, messages in Odoo, automatic logging (private beta), priority support"
          },
          {
            "@type": "Offer",
            "name": "PLUS Yearly",
            "price": "182.40",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2027-12-31",
            "itemCondition": "https://schema.org/NewCondition",
            "description": "Every record in each section, real-time search, multi-company, financial insights, messages in Odoo, automatic logging (private beta), priority support. Save 20% vs monthly."
          },
          {
            "@type": "Offer",
            "name": "Team Monthly",
            "price": "19",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2027-12-31",
            "itemCondition": "https://schema.org/NewCondition",
            "description": "Per seat per month, 3-4 seats: 19 USD; 15.20 USD from 5 seats and 13.68 USD from 10. Centralized billing and seat management. Minimum 3 seats."
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What's included in the free plan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The free plan includes viewing contacts and company info, creating opportunities, tasks and tickets, logging emails to Odoo, viewing up to 5 records per section, and smart contact detection."
            }
          },
          {
            "@type": "Question",
            "name": "What additional features does PLUS offer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "PLUS adds real-time search across all lists, every record in each section page by page (vs the first 5 in Free), multi-company support, financial insights for your contacts, customizable email quote depth, Contact/Company tabs, related contacts by domain, customizable sections, group records by stage, the other contacts in the thread, messages in Odoo (emails and notes), Odoo notifications organized in Gmail and automatic logging of Gmail threads (private beta)."
            }
          },
          {
            "@type": "Question",
            "name": "Is there a free trial for PLUS?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you can try the PLUS features free for 14 days. The trial asks for a card; cancel before it ends and you won't be charged."
            }
          },
          {
            "@type": "Question",
            "name": "Can I cancel my subscription anytime?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you can cancel your PLUS subscription at any time. You'll continue to have access until the end of your billing period, then your account will revert to the free plan."
            }
          },
          {
            "@type": "Question",
            "name": "Do you offer team or enterprise pricing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, the Team plan: every PLUS feature for each person, on a single invoice, with seat management. Per-seat volume pricing from 3 seats: 20% less from 5 seats and 28% less from 10."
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
            "name": "Pricing",
            "item": "https://integrationnode.com/gmail-odoo/pricing.html"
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

    <!-- Pricing Hero -->
    <section class="pricing-hero">
        <div class="container">
            <h1>${t("pricingPage.hero.title")}</h1>
            <p class="subtitle">${t("pricingPage.hero.subtitle")}</p>
        </div>
    </section>

    <!-- Pricing Plans -->
    <section class="pricing-plans">
        <div class="container">
            <div class="pricing-grid-extended">
                <!-- FREE Plan -->
                <div class="pricing-card-extended">
                    <div class="plan-header">
                        <h3>${t("pricingPage.free.name")}</h3>
                        <div class="price-large">
                            <span class="currency">$</span>
                            <span class="amount">0</span>
                            <span class="period">${t("pricingPage.perMonth")}</span>
                        </div>
                        <p class="plan-description">${t("pricingPage.free.description")}</p>
                    </div>
                    <div class="plan-features">
                        <h4>${t("pricingPage.featuresIncluded")}</h4>
                        <ul>
                            <li><span class="check">✓</span> <span>${t("pricingPage.free.feature1")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.free.feature2")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.free.feature3")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.free.feature4")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.free.feature5")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.free.feature6")}</span></li>
                        </ul>
                    </div>
                    <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&amp;utm_medium=web&amp;utm_campaign=site&amp;utm_content=pricing_free" target="_blank" class="btn btn-outline btn-block">${t("pricingPage.free.cta")}</a>
                </div>

                <!-- PLUS Plan (Featured) -->
                <div class="pricing-card-extended featured">
                    <div class="badge-top">${t("pricingPage.plus.badge")}</div>
                    <div class="plan-header">
                        <h3>${t("pricingPage.plus.name")}</h3>
                        <div class="price-large">
                            <s class="price-anchor" hidden><span class="sr-only">${t("pricingPage.previousPrice")}</span><span class="anchor-currency">$</span><span data-plan="plus" data-anchor="monthly">19</span></s>
                            <span class="currency">$</span>
                            <span class="amount" data-plan="plus" data-price="monthly" data-price-format="large">19</span>
                            <span class="period">${t("pricingPage.perMonth")}</span>
                        </div>
                        <span class="save-badge regional-badge" data-plan="plus" data-save="monthly" hidden>${t("pricingPage.savePercent")}</span>
                        <p class="tax-note">${t("pricingPage.taxNote")}</p>
                        <div class="price-annual-option">
                            <span>${t("pricingPage.plus.or")}</span> <strong><s class="price-anchor" hidden><span class="sr-only">${t("pricingPage.previousPrice")}</span><span class="anchor-currency">$</span><span data-plan="plus" data-anchor="annualList">228</span></s>$<span data-plan="plus" data-price="annual" data-price-format="text">182.40</span><span>${t("pricingPage.plus.perYear")}</span></strong> <span class="save-badge-small" data-save-fallback>${t("pricingPage.plus.save")}</span> <span class="save-badge-small" data-plan="plus" data-save="annual" hidden>${t("pricingPage.savePercent")}</span>
                        </div>
                        <p class="plan-description">${t("pricingPage.plus.description")}</p>
                    </div>
                    <div class="plan-features">
                        <h4>${t("pricingPage.plus.everythingInFree")}</h4>
                        <ul>
                            <li><span class="check">✓</span> <span>${t("pricingPage.plus.feature1")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.plus.feature2")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.plus.feature12")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.plus.feature13")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.plus.feature14")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.plus.feature10")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.plus.feature11")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.plus.feature3")}</span></li>
                        </ul>
                        <a href="#full-comparison" class="see-full-comparison">${t("pricingPage.plus.seeFullComparison")}</a>
                    </div>
                    <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&amp;utm_medium=web&amp;utm_campaign=site&amp;utm_content=pricing_plus" target="_blank" class="btn btn-primary btn-block">${t("pricingPage.plus.cta")}</a>
                </div>

                <!-- TEAM Plan -->
                <div class="pricing-card-extended pricing-card-team">
                    <span class="badge-inline">${t("pricingPage.team.badge")}</span>
                    <div class="plan-header">
                        <h3>${t("pricingPage.team.name")}</h3>
                        <div class="price-large">
                            <s class="price-anchor" hidden><span class="sr-only">${t("pricingPage.previousPrice")}</span><span class="anchor-currency">$</span><span data-plan="team" data-anchor="perUser">19</span></s>
                            <span class="currency">$</span>
                            <span class="amount" data-plan="team" data-price="perUser" data-price-format="large">19</span>
                            <span class="period">${t("pricingPage.team.perSeatMonth")}</span>
                        </div>
                        <span class="save-badge regional-badge" data-plan="team" data-save="monthly" hidden>${t("pricingPage.savePercent")}</span>
                        <p class="tax-note">${t("pricingPage.taxNote")}</p>
                        <div class="price-annual-option">
                            <span>${t("pricingPage.team.annualAvailable")}</span> <span class="save-badge-small" data-save-fallback>${t("pricingPage.plus.save")}</span> <span class="save-badge-small" data-plan="team" data-save="annual" hidden>${t("pricingPage.savePercent")}</span>
                        </div>
                        <p class="plan-description">${t("pricingPage.team.description")}</p>
                    </div>
                    <div class="plan-features">
                        <h4>${t("pricingPage.team.everythingInPlus")}</h4>
                        <ul>
                            <li><span class="check">✓</span> <span>${t("pricingPage.team.feature1")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.team.feature2")}</span></li>
                            <li><span class="check">✓</span> <span>${t("pricingPage.team.feature3")}</span></li>
                        </ul>
                    </div>
                    <!-- Spec 080 (tablero «Spec080-web-precios»): a la página de Team, sin utm (un enlace interno con etiquetas parte la sesión en GA4) -->
                    <a href="team.html" class="btn btn-outline btn-block">${t("pricingPage.team.ctaTeamPage")}</a>
                </div>
            </div>
        </div>
    </section>

    <!-- Feature Comparison Table -->
    <section class="comparison-table-section" id="full-comparison">
        <div class="container">
            <h2>${t("pricingPage.comparison.title")}</h2>
            <div class="table-wrapper">
                <table class="comparison-table">
                    <thead>
                        <tr>
                            <th>${t("pricingPage.comparison.feature")}</th>
                            <th>${t("pricingPage.free.name")}</th>
                            <th class="featured-col">${t("pricingPage.plus.name")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="section-header">
                            <td colspan="3"><strong>${t("pricingPage.comparison.coreFeatures")}</strong></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.viewContacts")}</td>
                            <td><span class="check-green">✓</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.createRecords")}</td>
                            <td><span class="check-green">✓</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.logEmails")}</td>
                            <td><span class="check-green">✓</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.smartDetection")}</td>
                            <td><span class="check-green">✓</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr class="section-header">
                            <td colspan="3"><strong>${t("pricingPage.comparison.dataSearch")}</strong></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.recordsPerSection")}</td>
                            <td>5</td>
                            <td><strong>${t("pricingPage.comparison.allRecords")}</strong></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.realtimeSearch")}</td>
                            <td><span class="cross-red">✗</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.contactCompanyTabs")}</td>
                            <td><span class="cross-red">✗</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.relatedContacts")}</td>
                            <td><span class="cross-red">✗</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr class="section-header">
                            <td colspan="3"><strong>${t("pricingPage.comparison.customization")}</strong></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.financialInsights")}</td>
                            <td><span class="cross-red">✗</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.customizeSections")}</td>
                            <td><span class="cross-red">✗</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.groupByStage")}</td>
                            <td><span class="cross-red">✗</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.emailParticipants")}</td>
                            <td><span class="cross-red">✗</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.recentActivities")}</td>
                            <td><span class="cross-red">✗</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.notificationOrganization")}</td>
                            <td><span class="cross-red">✗</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.customQuoteLevels")}</td>
                            <td><span class="cross-red">✗</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr class="section-header">
                            <td colspan="3"><strong>${t("pricingPage.comparison.automation")}</strong></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.autoLogging")}</td>
                            <td><span class="cross-red">✗</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                        <tr>
                            <td>${t("pricingPage.comparison.multiCompany")}</td>
                            <td><span class="cross-red">✗</span></td>
                            <td><span class="check-green">✓</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p class="comparison-note">${t("pricingPage.comparison.teamNote")}</p>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="pricing-cta">
        <div class="container">
            <h2>${t("pricingPage.cta.title")}</h2>
            <p>${t("pricingPage.cta.subtitle")}</p>
            <div class="cta-buttons">
                <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&amp;utm_medium=web&amp;utm_campaign=site&amp;utm_content=pricing_cta_free" target="_blank" class="btn btn-primary btn-lg">${t("pricingPage.cta.getStarted")}</a>
                <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&amp;utm_medium=web&amp;utm_campaign=site&amp;utm_content=pricing_cta_plus" target="_blank" class="btn btn-secondary btn-lg">${t("pricingPage.cta.upgrade")}</a>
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
