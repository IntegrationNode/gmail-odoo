// Artículo del blog (odoo-api-key-setup.html) con el sistema de diseño (spec 123): la plantilla de lectura (LecturaArticuloB),
// con los textos de hoy (`blogApiKeySetup.*`). El JSON-LD es el de antes.
import { html } from '@integrationnode/ui/html';
import { metaDe } from '../../sitio/cabecera-head.js';
import { articulo, notaDe, figuraDe, rutaDe, tablaProsa } from '../../sitio/lectura.js';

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
    "headline": "How to Create an Odoo API Key and How Long It Lasts",
    "description": "Where to create an API key in Odoo 14 to 20, which duration to choose, and what to do when your key expires.",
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
    "dateModified": "2026-12-30T00:00:00+00:00",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://integrationnode.com/gmail-odoo/blog/odoo-api-key-setup.html"
    }
  }
];

export function cuerpo(ctx) {
  const { t: texto } = ctx;
  const t = (clave) => texto(`blogApiKeySetup.${clave}`);
  const nota = notaDe(ctx);
  const figura = figuraDe(ctx);
  const ruta = rutaDe(ctx);
  // 5 pasos donde se elige la duración (18 a 20); 4 en las demás.
  const pasos = (version, n) => html`<ol>${Array.from({ length: n }, (_, i) => html`<li>${t(`${version}.step${i + 1}`)}</li>`)}</ol>`;
  const salto = (id, nombre) => html`<a href="#${id}">${nombre}</a>`;
  return articulo(ctx, {
    clave: 'blogApiKeySetup', campaign: 'odoo-api-key-setup', campaignSalida: 'odoo-api-key-setup',
    contenido: html`
                <p class="entradilla">${t('intro')}</p>
                <h2>${t('versions.title')}</h2>
                <p>${t('versions.p1')}</p>
                ${tablaProsa({ cabeceras: ['thVersion', 'thPath', 'thButton', 'thDefault', 'thLongest'].map((c) => t(`versions.${c}`)), filas: [
                  [salto('odoo-20', 'Odoo 20'), t('versions.path20'), t('versions.button20'), t('versions.default20'), t('versions.longest20')],
                  [salto('odoo-19', 'Odoo 19'), t('versions.path19'), t('versions.button19'), t('versions.default1819'), t('versions.longest1819')],
                  [salto('odoo-18', 'Odoo 18'), t('versions.path18'), t('versions.button18'), t('versions.default1819'), t('versions.longest1819')],
                  [salto('odoo-16-17', 'Odoo 16-17'), t('versions.path1617'), t('versions.button1617'), t('versions.defaultOld'), t('versions.longestOld')],
                  [salto('odoo-14-15', 'Odoo 14-15'), t('versions.path1415'), t('versions.button1415'), t('versions.defaultOld'), t('versions.longestOld')],
                ] })}
                ${nota('info', html`<p>${t('versions.tip')}</p>`)}
                <h2>${t('before.title')}</h2>
                <ul>
                    <li>${t('before.req1')}</li>
                    <li>${t('before.req2')}</li>
                    <li>${t('before.req3')}</li>
                    <li>${t('before.req4')}</li>
                </ul>
                <h2 id="odoo-20">Odoo 20</h2>
                <p>${t('v20.p1')}</p>
                ${ruta(t('v20.path'))}
                ${pasos('v20', 5)}
                ${nota('aviso', html`<p>${t('v20.advice')}</p>`)}
                <p>${t('v20.scope')}</p>
                <p>${t('v20.readonly')}</p>
                ${figura('25-v20-preferences-security.png', t('v20.imgAltSecurity'))}
                ${figura('26-v20-duration-user.png', t('v20.imgAltUser'))}
                ${figura('27-v20-duration-admin.png', t('v20.imgAltAdmin'))}
                <h2 id="odoo-19">Odoo 19</h2>
                <p>${t('v19.p1')}</p>
                ${ruta(t('v19.path'))}
                ${pasos('v19', 5)}
                ${nota('aviso', html`<p>${t('v19.advice')}</p>`)}
                ${figura('15-v19-preferences-security.png', t('v19.imgAltSecurity'))}
                ${figura('16-v19-wizard-duration.png', t('v19.imgAltWizard'))}
                ${figura('17-v19-key-result.png', t('v19.imgAltResult'))}
                <h2 id="odoo-18">Odoo 18</h2>
                <p>${t('v18.p1')}</p>
                ${ruta(t('v18.path'))}
                ${pasos('v18', 5)}
                ${nota('aviso', html`<p>${t('v18.advice')}</p>`)}
                ${figura('12-v18-account-security.png', t('v18.imgAltSecurity'))}
                ${figura('13-v18-wizard-duration.png', t('v18.imgAltWizard'))}
                ${figura('14-v18-key-result.png', t('v18.imgAltResult'))}
                <h2 id="odoo-16-17">Odoo 16-17</h2>
                <p>${t('v1617.p1')}</p>
                ${ruta(t('v1617.path'))}
                ${pasos('v1617', 4)}
                <h3>Odoo 17</h3>
                ${figura('07-v17-account-security.png', t('v1617.imgAltV17Security'))}
                ${figura('09-v17-wizard-name.png', t('v1617.imgAltV17Wizard'))}
                ${figura('11-v17-key-result.png', t('v1617.imgAltV17Result'))}
                <h3>Odoo 16</h3>
                ${figura('06-v16-account-security.png', t('v1617.imgAltV16Security'))}
                ${figura('08-v16-wizard-name.png', t('v1617.imgAltV16Wizard'))}
                ${figura('10-v16-key-result.png', t('v1617.imgAltV16Result'))}
                <h2 id="odoo-14-15">Odoo 14-15</h2>
                <p>${t('v1415.p1')}</p>
                ${ruta(t('v1415.path'))}
                ${nota('aviso', html`<p>${t('v1415.warning')}</p>`)}
                ${pasos('v1415', 4)}
                <h2 id="duration">${t('duration.title')}</h2>
                <p>${t('duration.p1')}</p>
                <h3>${t('duration.expiredTitle')}</h3>
                <p>${t('duration.expired')}</p>
                <h3>${t('duration.longerTitle')}</h3>
                <p>${t('duration.longer')}</p>
                ${ruta(t('duration.longerPath'))}
                <p>${t('duration.longerNote')}</p>
                <h2>${t('troubleshooting.title')}</h2>
                <h3>${t('troubleshooting.missingTitle')}</h3>
                <p>${t('troubleshooting.missing')}</p>
                <h3>${t('troubleshooting.invalidTitle')}</h3>
                <p>${t('troubleshooting.invalid')}</p>
                <h3>${t('troubleshooting.stoppedTitle')}</h3>
                <p>${t('troubleshooting.stopped')}</p>
                <h3>${t('troubleshooting.buttonTitle')}</h3>
                <p>${t('troubleshooting.button')}</p>
                <h2 id="gmail">${t('gmail.title')}</h2>
                <p>${t('gmail.p1')}</p>
                <p>${t('gmail.p2')}</p>
                `,
  });
}
