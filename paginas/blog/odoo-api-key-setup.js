// Artículo del blog (odoo-api-key-setup.html) con el sistema de diseño (spec 123): la plantilla de lectura (LecturaArticuloB),
// con los textos de hoy (`blogApiKeySetup.*`). El JSON-LD es el de antes.
import { html } from '@integrationnode/ui/html';
import { metaDe } from '../../sitio/cabecera-head.js';
import { articulo, notaDe, figuraDe, rutaDe, tablaProsa } from '../../sitio/lectura.js';
import { prefijo } from '../../sitio/prefijo.js';

export const ruta = 'blog/odoo-api-key-setup.html';
export const sistema = true;
export const prioridad = '0.8';
export const frecuencia = 'monthly';
export const ogTipo = 'article';
export const article = {
  "published_time": "2026-03-21",
  "author": "OdooIntegrations Team"
};



export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, article, jsonld }, {
    titulo: t('meta.blogApiKeySetup.title'), descripcion: t('meta.blogApiKeySetup.description'),
    ogTitulo: t('meta.blogApiKeySetup.ogTitle'), ogDescripcion: t('meta.blogApiKeySetup.ogDescription'),
    twitterTitulo: t('meta.blogApiKeySetup.twitterTitle'), twitterDescripcion: t('meta.blogApiKeySetup.twitterDescription'),
  });
}

export const jsonld = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "How to Create an Odoo API Key: Step-by-Step Guide for Every Version",
    "description": "Learn how to generate an API key in Odoo 14 through 19+ to connect external tools like browser extensions, scripts, and integrations.",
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
    "datePublished": "2026-03-21T00:00:00+00:00",
    "dateModified": "2026-03-21T00:00:00+00:00",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://integrationnode.com/gmail-odoo/blog/odoo-api-key-setup.html"
    }
  }
];

export function cuerpo(ctx) {
  const { t } = ctx;
  const p = prefijo(ctx);
  const nota = notaDe(ctx);
  const figura = figuraDe(ctx);
  const ruta = rutaDe(ctx);
  return articulo(ctx, {
    clave: 'blogApiKeySetup', campaign: 'odoo-api-key-setup', campaignSalida: 'odoo-api-key-setup',
    contenido: html`
                <p class="entradilla">${t("blogApiKeySetup.intro")}</p>
                <h2>${t("blogApiKeySetup.section1.title")}</h2>
                <p>${t("blogApiKeySetup.section1.p1")}</p>
                <ul>
                    <li>${t("blogApiKeySetup.section1.req1")}</li>
                    <li>${t("blogApiKeySetup.section1.req2")}</li>
                    <li>${t("blogApiKeySetup.section1.req3")}</li>
                </ul>
                ${nota('info', html`<p>${t("blogApiKeySetup.section1.tip")}</p>`)}
                ${figura('01-profile-menu.png', t("blogApiKeySetup.section1.imgAlt"))}
                <h2>${t("blogApiKeySetup.section2.title")}</h2>
                <p>${t("blogApiKeySetup.section2.p1")}</p>
                ${ruta(t("blogApiKeySetup.section2.path"))}
                ${nota('aviso', html`<p>${t("blogApiKeySetup.section2.warning")}</p>`)}
                <ol>
                    <li>${t("blogApiKeySetup.section2.step1")}</li>
                    <li>${t("blogApiKeySetup.section2.step2")}</li>
                    <li>${t("blogApiKeySetup.section2.step3")}</li>
                    <li>${t("blogApiKeySetup.section2.step4")}</li>
                </ol>
                <p>${t("blogApiKeySetup.section2.note")}</p>
                <h2>${t("blogApiKeySetup.section3.title")}</h2>
                <p>${t("blogApiKeySetup.section3.p1")}</p>
                ${ruta(t("blogApiKeySetup.section3.path"))}
                <ol>
                    <li>${t("blogApiKeySetup.section3.step1")}</li>
                    <li>${t("blogApiKeySetup.section3.step2")}</li>
                    <li>${t("blogApiKeySetup.section3.step3")}</li>
                    <li>${t("blogApiKeySetup.section3.step4")}</li>
                </ol>
                <p>${t("blogApiKeySetup.section3.note")}</p>
                <h3>Odoo 16</h3>
                ${figura('06-v16-account-security.png', t("blogApiKeySetup.section3.imgAltV16Security"))}
                ${figura('08-v16-wizard-name.png', t("blogApiKeySetup.section3.imgAltV16Wizard"))}
                ${figura('10-v16-key-result.png', t("blogApiKeySetup.section3.imgAltV16Result"))}
                <h3>Odoo 17</h3>
                ${figura('07-v17-account-security.png', t("blogApiKeySetup.section3.imgAltV17Security"))}
                ${figura('09-v17-wizard-name.png', t("blogApiKeySetup.section3.imgAltV17Wizard"))}
                ${figura('11-v17-key-result.png', t("blogApiKeySetup.section3.imgAltV17Result"))}
                <h2>${t("blogApiKeySetup.section4.title")}</h2>
                <p>${t("blogApiKeySetup.section4.p1")}</p>
                ${ruta(t("blogApiKeySetup.section4.path"))}
                <ol>
                    <li>${t("blogApiKeySetup.section4.step1")}</li>
                    <li>${t("blogApiKeySetup.section4.step2")}</li>
                    <li>${t("blogApiKeySetup.section4.step3")}</li>
                    <li>${t("blogApiKeySetup.section4.step4")}</li>
                    <li>${t("blogApiKeySetup.section4.step5")}</li>
                </ol>
                ${nota('aviso', html`<p>${t("blogApiKeySetup.section4.warning")}</p>`)}
                ${figura('12-v18-account-security.png', t("blogApiKeySetup.section4.imgAltSecurity"))}
                ${figura('13-v18-wizard-duration.png', t("blogApiKeySetup.section4.imgAltWizard"))}
                ${figura('14-v18-key-result.png', t("blogApiKeySetup.section4.imgAltResult"))}
                <h2>${t("blogApiKeySetup.section5.title")}</h2>
                <p>${t("blogApiKeySetup.section5.p1")}</p>
                ${ruta(t("blogApiKeySetup.section5.path"))}
                <ol>
                    <li>${t("blogApiKeySetup.section5.step1")}</li>
                    <li>${t("blogApiKeySetup.section5.step2")}</li>
                    <li>${t("blogApiKeySetup.section5.step3")}</li>
                    <li>${t("blogApiKeySetup.section5.step4")}</li>
                    <li>${t("blogApiKeySetup.section5.step5")}</li>
                </ol>
                ${nota('aviso', html`<p>${t("blogApiKeySetup.section5.warning")}</p>`)}
                <p>${t("blogApiKeySetup.section5.note")}</p>
                ${figura('15-v19-preferences-security.png', t("blogApiKeySetup.section5.imgAltSecurity"))}
                ${figura('16-v19-wizard-duration.png', t("blogApiKeySetup.section5.imgAltWizard"))}
                ${figura('17-v19-key-result.png', t("blogApiKeySetup.section5.imgAltResult"))}
                <h2>${t("blogApiKeySetup.section6.title")}</h2>
                ${tablaProsa({ cabeceras: [t("blogApiKeySetup.section6.thVersion"), t("blogApiKeySetup.section6.thPath"), t("blogApiKeySetup.section6.thButton"), t("blogApiKeySetup.section6.thDevMode"), t("blogApiKeySetup.section6.thExpiration")], filas: [
                  ['Odoo 14', t("blogApiKeySetup.section6.v14path"), t("blogApiKeySetup.section6.v14button"), t("blogApiKeySetup.section6.no"), t("blogApiKeySetup.section6.permanent")],
                  ['Odoo 15', t("blogApiKeySetup.section6.v15path"), t("blogApiKeySetup.section6.v15button"), t("blogApiKeySetup.section6.yes"), t("blogApiKeySetup.section6.permanent")],
                  ['Odoo 16-17', t("blogApiKeySetup.section6.v1617path"), t("blogApiKeySetup.section6.v1617button"), t("blogApiKeySetup.section6.no"), t("blogApiKeySetup.section6.permanent")],
                  ['Odoo 18', t("blogApiKeySetup.section6.v18path"), t("blogApiKeySetup.section6.v18button"), t("blogApiKeySetup.section6.no"), t("blogApiKeySetup.section6.selectPersistent")],
                  ['Odoo 19+', t("blogApiKeySetup.section6.v19path"), t("blogApiKeySetup.section6.v19button"), t("blogApiKeySetup.section6.no"), t("blogApiKeySetup.section6.selectPersistent")],
                ] })}
                <h2>${t("blogApiKeySetup.section7.title")}</h2>
                <h3>${t("blogApiKeySetup.section7.issue1Title")}</h3>
                <p>${t("blogApiKeySetup.section7.issue1Desc")}</p>
                <h3>${t("blogApiKeySetup.section7.issue2Title")}</h3>
                <p>${t("blogApiKeySetup.section7.issue2Desc")}</p>
                <h3>${t("blogApiKeySetup.section7.issue3Title")}</h3>
                <p>${t("blogApiKeySetup.section7.issue3Desc")}</p>
                <h3>${t("blogApiKeySetup.section7.issue4Title")}</h3>
                <p>${t("blogApiKeySetup.section7.issue4Desc")}</p>
                `,
  });
}
