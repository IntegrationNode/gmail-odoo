// Alternativa al plugin oficial (odoo-gmail-plugin-alternative.html) con el sistema de diseño (spec 123):
// «Alternativa» de la spec 121, con los textos de hoy (`alternative.*`). El JSON-LD es el de antes.
import { html } from '@integrationnode/ui/html';
import { hero, escenarioGmail, tarjetasComparacion, tablaComparativa, negroDosColumnas, columnas, pasos, cierre } from '@integrationnode/ui/piezas';
import { urlDe } from '@integrationnode/ui/sitios';
import { cabeceraGmail, pieGmail, tienda } from '../sitio/marco.js';
import { metaDe } from '../sitio/cabecera-head.js';

export const ruta = 'odoo-gmail-plugin-alternative.html';
export const sistema = true;
export const prioridad = '0.8';
export const frecuencia = 'monthly';
export const ogTipo = 'website';
const UTM = { source: 'alternative', medium: 'content', campaign: 'odoo_plugin_alternative' };

export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld }, {
    titulo: t('meta.alternative.title'), descripcion: t('meta.alternative.description'),
    ogTitulo: t('meta.alternative.ogTitle'), ogDescripcion: t('meta.alternative.ogDescription'),
    twitterTitulo: t('meta.alternative.twitterTitle'), twitterDescripcion: t('meta.alternative.twitterDescription'),
  });
}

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

/** Lo común de las dos comparativas: el bloque negro, la migración y la nota de Outlook del cierre. */
function negro(ctx, k) {
  const { t } = ctx;
  const P = (x) => t(`${k}.onPremise.${x}`);
  return negroDosColumnas({
    titulo: P('title'), texto: P('intro'),
    izquierda: { titulo: P('officialTitle'), pasos: [1, 2, 3, 4, 5].map((n) => P(`step${n}`)) },
    derecha: { titulo: P('oursTitle'), frase: P('oursBody') }, nota: P('footnote'),
  });
}
function migracion(ctx, k) {
  const { t, imagen } = ctx;
  const M = (x) => t(`${k}.migration.${x}`);
  return pasos({
    titulo: M('title'), subtitulo: M('subtitle'), pasos: [1, 2, 3].map((n) => [M(`step${n}.title`), M(`step${n}.description`)]),
    nota: { titulo: M('noDataMigration.title'), texto: M('noDataMigration.description') },
    imagen: imagen({ src: 'form-conectar.png', ancho: 320, alt: t('portada.steps.alt'), claseImg: 'captura mv-c mv-d2' }),
  });
}
const notaOutlook = (ctx) => ({ texto: ctx.t('outlookWaitlist.text'), enlace: { texto: ctx.t('outlookWaitlist.cta'), href: urlDe('outlook', '', ctx.idioma, { src: 'comparison' }) } });

export function cuerpo(ctx) {
  const { t, imagen } = ctx;
  const A = (k) => t(`alternative.${k}`);
  return html`${cabeceraGmail(ctx, { activa: null, utm: UTM, boton: 'navbar' })}
<main>
${hero({
    titulo: A('hero.title'), subtitulo: A('hero.subtitle'),
    accion: { texto: A('hero.cta'), href: tienda(UTM, 'hero') }, secundario: { texto: A('cta.seeComparison'), href: ctx.enlace('comparison.html') },
    escenario: escenarioGmail({ imagen, src: 'hero-screenshot.png', alt: t('portada.hero.imgAlt') }),
  })}
${columnas({ titulo: A('whySwitch.title'), subtitulo: A('whySwitch.subtitle'), items: ['session', 'compatibility', 'features'].map((k) => [A(`whySwitch.${k}.title`), A(`whySwitch.${k}.description`)]) })}
${negro(ctx, 'alternative')}
${migracion(ctx, 'alternative')}
${cierre({ titulo: A('cta.title'), subtitulo: A('cta.subtitle'), accion: { texto: A('cta.tryFree'), href: tienda(UTM, 'footer_cta') }, secundario: { texto: A('cta.seeComparison'), href: ctx.enlace('comparison.html') }, nota: notaOutlook(ctx) })}
</main>
${pieGmail(ctx)}`;
}
