// Comparativa (comparison.html) con el sistema de diseño (spec 123): «Comparativa» de la spec 121 (tabla
// reorganizada en móvil), con los textos de hoy (`comparison.*`). El JSON-LD es el de antes.
import { html } from '@integrationnode/ui/html';
import { hero, escenarioGmail, tarjetasComparacion, tablaComparativa, negroDosColumnas, columnas, pasos, cierre } from '@integrationnode/ui/piezas';
import { urlDe } from '@integrationnode/ui/sitios';
import { cabeceraGmail, pieGmail, tienda } from '../sitio/marco.js';
import { metaDe } from '../sitio/cabecera-head.js';

export const ruta = 'comparison.html';
export const sistema = true;
export const prioridad = '0.8';
export const frecuencia = 'monthly';
export const ogTipo = 'website';
const UTM = { source: 'comparison', medium: 'content', campaign: 'vs_appsscript' };

export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld }, {
    titulo: t('meta.comparison.title'), descripcion: t('meta.comparison.description'),
    ogTitulo: t('meta.comparison.ogTitle'), ogDescripcion: t('meta.comparison.ogDescription'),
    twitterTitulo: t('meta.comparison.twitterTitle'), twitterDescripcion: t('meta.comparison.twitterDescription'),
  });
}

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
              "text": "Yes, unlike the official plugin which requires modifying your Odoo repository for self-hosted instances, our extension works with any Odoo instance (Odoo Online on any plan, Odoo.sh or self-hosted) without any code modifications."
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
              "text": "Yes. The official plugin shows contacts, the first 5 opportunities, tasks and tickets, and logs emails. Our extension also brings quotations and confirmed sales orders, financial insights with outstanding and overdue amounts, messages in Odoo, internal notes with @mentions on any record, related contacts by domain, multi-company support, real-time search with every record page by page, automatic logging of a thread's replies (private beta), and Odoo notifications organized inside Gmail. The one thing the official plugin has and we do not is IAP company enrichment."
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
  const { t } = ctx;
  const C = (k) => t(`comparison.${k}`);
  const T = (k) => C(`table.${k}`);
  const etiquetas = { si: t('pricingPage.comparison.included'), no: t('pricingPage.comparison.notIncluded') };
  const fila = (k, a, b) => ({ texto: T(k), valores: [a, b] });
  const si = (texto) => ({ si: true, texto });
  return html`${cabeceraGmail(ctx, { activa: null, utm: UTM, boton: 'navbar' })}
<main>
${hero({ titulo: C('hero.title'), subtitulo: C('hero.subtitle') })}
${tarjetasComparacion({
    etiquetas,
    tarjetas: [
      { destacada: true, titulo: C('cards.extension.name'), texto: C('cards.extension.description'), accion: { texto: C('cards.extension.cta'), href: tienda(UTM, 'card') },
        subtitulo: C('cards.extension.highlights'), items: [3, 4, 5, 6, 7, 8, 9].map((n) => ({ si: true, texto: C(`cards.extension.feature${n}`) })) },
      { titulo: C('cards.plugin.name'), texto: C('cards.plugin.description'), enlace: { texto: C('cards.plugin.cta'), href: 'https://www.odoo.com/documentation/18.0/applications/general/integrations/mail_plugins/gmail.html' },
        subtitulo: C('cards.plugin.highlights'), items: [[1, true], [2, true], [3, true], [6, false], [7, false]].map(([n, s]) => ({ si: s, texto: C(`cards.plugin.feature${n}`) })) },
    ],
  })}
${tablaComparativa({
    id: 'comparativa', titulo: T('title'), etiquetaColumna: T('feature'), columnas: [C('cards.extension.name'), C('cards.plugin.name')], etiquetas,
    grupos: [
      { titulo: T('setup'), filas: [fila('connection', si(T('connectionOurs')), T('connectionPlugin')), fila('apiKeyRow', T('apiKeyOurs'), T('apiKeyPlugin')), fila('store', T('storeOurs'), T('storePlugin')), fila('technology', T('chromeAPIs'), 'Apps Script')] },
      { titulo: T('userExperience'), filas: [fila('realtimeSearch', true, false), fila('pagination', true, false), fila('hideSections', true, false), fila('emailLogging', T('enhanced'), T('basic'))] },
      { titulo: T('odooData'), filas: [fila('contactsRow', true, true), fila('recordsRow', si(T('recordsOurs')), T('recordsPlugin')), ...['quotationsRow', 'financialRow', 'activitiesRow', 'relatedContactsRow', 'multiCompanyRow'].map((k) => fila(k, true, false)), fila('enrichmentRow', false, si(T('enrichmentPlugin')))] },
      { titulo: T('automation'), filas: ['autoLogRow', 'notificationsRow', 'recordMenuRow', 'chatterNotesRow'].map((k) => fila(k, true, false)) },
      { titulo: T('compatibility'), filas: [{ texto: 'Odoo Online', valores: [true, true] }, { texto: 'Odoo.sh', valores: [true, true] }, fila('selfHosted', si(T('noCodeChanges')), T('requiresRepoMod')), fila('odooVersions', '14+', '14+')] },
    ],
  })}
${negro(ctx, 'comparison')}
${migracion(ctx, 'comparison')}
${cierre({ titulo: C('cta.title'), subtitulo: C('cta.subtitle'), accion: { texto: C('cta.tryFree'), href: tienda(UTM, 'footer_cta') }, secundario: { texto: C('cta.seePricing'), href: ctx.enlace('pricing.html') }, nota: notaOutlook(ctx) })}
</main>
${pieGmail(ctx)}`;
}
