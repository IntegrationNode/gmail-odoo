// Artículo del blog (manage-odoo-contacts.html) con el sistema de diseño (spec 123): la plantilla de lectura (LecturaArticuloB),
// con los textos de hoy (`blogManageContacts.*`). El JSON-LD es el de antes.
import { html } from '@integrationnode/ui/html';
import { metaDe } from '../../sitio/cabecera-head.js';
import { articulo, notaDe, figuraDe } from '../../sitio/lectura.js';
import { prefijo } from '../../sitio/prefijo.js';
import { conFaqPage } from '../../sitio/preguntas.js';
import { preguntasArticulo } from '../../sitio/preguntas.js';

export const ruta = 'blog/manage-odoo-contacts.html';
export const sistema = true;
export const prioridad = '0.8';
export const frecuencia = 'monthly';
export const ogTipo = 'article';
export const article = {
  "published_time": "2026-06-16",
  "author": "OdooIntegrations Team"
};
export const comunes = ["datos/preguntas-contactos.json"];
export const jsonldDatos = (ctx, bloques) => conFaqPage(ctx, bloques, 'contactos');

export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, article, jsonld, jsonldDatos }, {
    titulo: t('meta.blogManageContacts.title'), descripcion: t('meta.blogManageContacts.description'),
    ogTitulo: t('meta.blogManageContacts.ogTitle'), ogDescripcion: t('meta.blogManageContacts.ogDescription'),
    twitterTitulo: t('meta.blogManageContacts.twitterTitle'), twitterDescripcion: t('meta.blogManageContacts.twitterDescription'),
  });
}

export const jsonld = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Managing Contacts in Odoo: The Practical Guide (v14–19)",
    "description": "Create, organize and clean up your contacts in Odoo: companies vs individuals, merging duplicates, tags and best practices. Works in Odoo 14 through 19.",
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
    "datePublished": "2026-06-16T00:00:00+00:00",
    "dateModified": "2026-06-16T00:00:00+00:00",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://integrationnode.com/gmail-odoo/blog/manage-odoo-contacts.html"
    }
  }
];

export function cuerpo(ctx) {
  const { t } = ctx;
  const p = prefijo(ctx);
  const nota = notaDe(ctx);
  const figura = figuraDe(ctx);
  return articulo(ctx, {
    clave: 'blogManageContacts', campaign: 'manage-odoo-contacts', hrefSalida: t('blogManageContacts.cta.url'),
    contenido: html`
                <p class="entradilla">${t("blogManageContacts.intro")}</p>
                <p>${t("blogManageContacts.introP2")}</p>
                ${figura('18-contacts-liste.png', t("blogManageContacts.introImgAlt"))}
                <h2>${t("blogManageContacts.s1.title")}</h2>
                <p>${t("blogManageContacts.s1.p1")}</p>
                <p>${t("blogManageContacts.s1.p2")}</p>
                ${figura('19-entreprise-particulier.png', t("blogManageContacts.s1.imgAltCompany"))}
                <p>${t("blogManageContacts.s1.p3")}</p>
                <ul>
                    <li>${t("blogManageContacts.s1.addrContact")}</li>
                    <li>${t("blogManageContacts.s1.addrInvoice")}</li>
                    <li>${t("blogManageContacts.s1.addrDelivery")}</li>
                    <li>${t("blogManageContacts.s1.addrOther")}</li>
                </ul>
                ${figura('20-contacts-enfants-adresses.png', t("blogManageContacts.s1.imgAltAddr"))}
                <h2>${t("blogManageContacts.s2.title")}</h2>
                <p>${t("blogManageContacts.s2.p1")}</p>
                <p>${t("blogManageContacts.s2.origins")}</p>
                <ul>
                    <li>${t("blogManageContacts.s2.origin1")}</li>
                    <li>${t("blogManageContacts.s2.origin2")}</li>
                    <li>${t("blogManageContacts.s2.origin3")}</li>
                    <li>${t("blogManageContacts.s2.origin4")}</li>
                </ul>
                <p>${t("blogManageContacts.s2.howTo")}</p>
                <ol>
                    <li>${t("blogManageContacts.s2.step1")}</li>
                    <li>${t("blogManageContacts.s2.step2")}</li>
                    <li>${t("blogManageContacts.s2.step3")}</li>
                    <li>${t("blogManageContacts.s2.step4")}</li>
                </ol>
                ${figura('21-fusion-doublons.png', t("blogManageContacts.s2.imgAltMerge"))}
                ${nota('info', html`<p>${t("blogManageContacts.s2.versionNote")}</p>`)}
                <h2>${t("blogManageContacts.s3.title")}</h2>
                <p>${t("blogManageContacts.s3.p1")}</p>
                <p>${t("blogManageContacts.s3.p2")}</p>
                ${figura('22-etiquettes.png', t("blogManageContacts.s3.imgAltTags"))}
                <p>${t("blogManageContacts.s3.p3")}</p>
                <h2>${t("blogManageContacts.s4.title")}</h2>
                <p>${t("blogManageContacts.s4.p1")}</p>
                ${figura('23-chatter.png', t("blogManageContacts.s4.imgAltChatter"))}
                <p>
                    <span>${t("blogManageContacts.s4.mentionText")}</span>
                    <a target="_blank" href="${t("blogManageContacts.mention.url")}">${t("blogManageContacts.s4.mentionLink")}</a>
                </p>
                <h2>${t("blogManageContacts.s5.title")}</h2>
                <p>${t("blogManageContacts.s5.p1")}</p>
                <p>${t("blogManageContacts.s5.p2")}</p>
                <h2>${t("blogManageContacts.s6.title")}</h2>
                <p>${t("blogManageContacts.s6.p1")}</p>
                <ul>
                    <li>${t("blogManageContacts.s6.tip1")}</li>
                    <li>${t("blogManageContacts.s6.tip2")}</li>
                    <li>${t("blogManageContacts.s6.tip3")}</li>
                    <li>${t("blogManageContacts.s6.tip4")}</li>
                    <li>${t("blogManageContacts.s6.tip5")}</li>
                </ul>
                ${figura('24-import.png', t("blogManageContacts.s6.imgAltImport"))}
                <h2>${t("blogManageContacts.faq.title")}</h2>
                ${preguntasArticulo(ctx, 'contactos')}
                `,
  });
}
