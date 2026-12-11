// Artículo del blog (odoo-gmail-domain-configuration.html) con el sistema de diseño (spec 123): la plantilla de lectura (LecturaArticuloB),
// con los textos de hoy (`blogOdooGmailDomain.*`). El JSON-LD es el de antes.
import { html } from '@integrationnode/ui/html';
import { metaDe } from '../../sitio/cabecera-head.js';
import { articulo, notaDe, figuraDe } from '../../sitio/lectura.js';
import { prefijo } from '../../sitio/prefijo.js';

export const ruta = 'blog/odoo-gmail-domain-configuration.html';
export const sistema = true;
export const prioridad = '0.8';
export const frecuencia = 'monthly';
export const ogTipo = 'article';
export const article = {
  "published_time": "2025-01-18",
  "author": "OdooIntegrations Team"
};



export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, article, jsonld }, {
    titulo: t('meta.blogOdooGmailDomain.title'), descripcion: t('meta.blogOdooGmailDomain.description'),
    ogTitulo: t('meta.blogOdooGmailDomain.ogTitle'), ogDescripcion: t('meta.blogOdooGmailDomain.ogDescription'),
    twitterTitulo: t('meta.blogOdooGmailDomain.twitterTitle'), twitterDescripcion: t('meta.blogOdooGmailDomain.twitterDescription'),
  });
}

export const jsonld = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Odoo Gmail Integration: How to Use Your Personal Domain Without Creating Inbox Chaos",
    "description": "Learn how to configure OAuth for sending emails from Odoo with your domain, and why you shouldn't sync your entire Gmail with Odoo.",
    "image": "https://integrationnode.com/gmail-odoo/assets/og-image.png",
    "author": {
      "@type": "Organization",
      "name": "OdooIntegrations Team"
    },
    "publisher": {
      "@type": "Organization",
      "name": "OdooIntegrations",
      "logo": {
        "@type": "ImageObject",
        "url": "https://integrationnode.com/gmail-odoo/favicon.png"
      }
    },
    "datePublished": "2025-01-18T00:00:00+00:00",
    "dateModified": "2025-01-18T00:00:00+00:00",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://integrationnode.com/gmail-odoo/blog/odoo-gmail-domain-configuration.html"
    }
  }
];

export function cuerpo(ctx) {
  const { t } = ctx;
  const p = prefijo(ctx);
  const nota = notaDe(ctx);
  const figura = figuraDe(ctx);
  return articulo(ctx, {
    clave: 'blogOdooGmailDomain', campaign: 'odoo-gmail-domain-configuration', campaignSalida: 'odoo-gmail-domain-configuration',
    contenido: html`
                <p class="entradilla">${t("blogOdooGmailDomain.intro")}</p>
                <h2>${t("blogOdooGmailDomain.section1.title")}</h2>
                <p>${t("blogOdooGmailDomain.section1.p1")}</p>
                <p>${t("blogOdooGmailDomain.section1.p2")}</p>
                <h3>${t("blogOdooGmailDomain.section1.howItWorks")}</h3>
                <p>${t("blogOdooGmailDomain.section1.howItWorksDesc")}</p>
                <ul>
                    <li>${t("blogOdooGmailDomain.section1.benefit1")}</li>
                </ul>
                <p>${t("blogOdooGmailDomain.section1.transition")}</p>
                <h2>${t("blogOdooGmailDomain.section2.title")}</h2>
                <p>${t("blogOdooGmailDomain.section2.p1")}</p>
                ${nota('aviso', html`<p>${t("blogOdooGmailDomain.section2.warning")}</p>`)}
                <h3>${t("blogOdooGmailDomain.section2.whyNotTitle")}</h3>
                <ol>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section2.problem1Title")}</strong>
                        <span>${t("blogOdooGmailDomain.section2.problem1Desc")}</span>
                    </li>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section2.problem2Title")}</strong>
                        <span>${t("blogOdooGmailDomain.section2.problem2Desc")}</span>
                    </li>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section2.problem3Title")}</strong>
                        <span>${t("blogOdooGmailDomain.section2.problem3Desc")}</span>
                    </li>
                </ol>
                <h2>${t("blogOdooGmailDomain.section3.title")}</h2>
                <p>${t("blogOdooGmailDomain.section3.p1")}</p>
                <ul>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section3.teamsTitle")}</strong>
                        <span>${t("blogOdooGmailDomain.section3.teamsDesc")}</span>
                    </li>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section3.individualsTitle")}</strong>
                        <span>${t("blogOdooGmailDomain.section3.individualsDesc")}</span>
                    </li>
                </ul>
                <h2>${t("blogOdooGmailDomain.section4.title")}</h2>
                <p>${t("blogOdooGmailDomain.section4.p1")}</p>
                <p>${t("blogOdooGmailDomain.section4.p2")}</p>
                <h3>${t("blogOdooGmailDomain.section4.extensionTitle")}</h3>
                <p>${t("blogOdooGmailDomain.section4.extensionIntro")}</p>
                <ul>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section4.benefit1Title")}</strong>
                        <span>${t("blogOdooGmailDomain.section4.benefit1Desc")}</span>
                    </li>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section4.benefit2Title")}</strong>
                        <span>${t("blogOdooGmailDomain.section4.benefit2Desc")}</span>
                    </li>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section4.benefit3Title")}</strong>
                        <span>${t("blogOdooGmailDomain.section4.benefit3Desc")}</span>
                    </li>
                </ul>
                <p>${t("blogOdooGmailDomain.section4.conclusion")}</p>
                `,
  });
}
