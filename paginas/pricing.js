// Precios (pricing.html) con el sistema de diseño (spec 123): «Precios elegida» de la spec 121 (Team en franja,
// selector Mensual / Anual y tabla de Gratis y Plus), con los textos de hoy (`pricingPage.*`) y los que trae el diseño
// (los de la portada para la tarjeta de Plus y las preguntas). El JSON-LD es el de antes.
import { precios as bloquePrecios, franjaTeam, tablaPrecios, preguntas, cierre } from '@integrationnode/ui/piezas';
import { html } from '@integrationnode/ui/html';
import { cabeceraGmail, pieGmail, tienda, UTM_SITIO, importeEn } from '../sitio/marco.js';
import { metaDe } from '../sitio/cabecera-head.js';

export const ruta = 'pricing.html';
export const sistema = true;
export const prioridad = '0.9';
export const frecuencia = 'monthly';
export const precios = true;
export const ogTipo = 'website';
export const scripts = ['regional-pricing.js', 'offers-web.js'];
export const precargarFuente = false;

export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld }, {
    titulo: t('meta.pricing.title'), descripcion: t('meta.pricing.description'),
    ogTitulo: t('meta.pricing.ogTitle'), ogDescripcion: t('meta.pricing.ogDescription'),
    twitterTitulo: t('meta.pricing.twitterTitle'), twitterDescripcion: t('meta.pricing.twitterDescription'),
  });
}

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
            "description": "Every record in each section, real-time search, multi-company, financial insights, messages in Odoo, internal notes in the chatter, automatic logging (private beta), priority support"
          },
          {
            "@type": "Offer",
            "name": "PLUS Yearly",
            "price": "182.40",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2027-12-31",
            "itemCondition": "https://schema.org/NewCondition",
            "description": "Every record in each section, real-time search, multi-company, financial insights, messages in Odoo, internal notes in the chatter, automatic logging (private beta), priority support. Save 20% vs monthly."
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
              "text": "PLUS adds real-time search across all lists, every record in each section page by page (vs the first 5 in Free), multi-company support, financial insights for your contacts, customizable email quote depth, Contact/Company tabs, related contacts by domain, customizable sections, group records by stage, the other contacts in the thread, messages in Odoo (emails and notes), internal notes in a record's chatter with @mentions, Odoo notifications organized in Gmail and automatic logging of Gmail threads (private beta)."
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

const instalar = (content) => tienda(UTM_SITIO, content);

export function cuerpo(ctx) {
  const { t } = ctx;
  const T = (k) => t(`pricingPage.${k}`);
  const P = (k) => t(`portada.${k}`);
  const plus = P('pricing.plus.price');
  const team = html`<span>${T('team.badge')}. ${T('team.feature3')}. ${T('taxNote')}.</span>`;
  const franja = franjaTeam({
    nivel: 2, // junto a los planes, que aquí son <h2> (bajo el <h1> de la página)
    nombre: T('team.name'), texto: T('comparison.teamNote'),
    precio: { importe: plus, per: T('team.perSeatMonth'), anterior: T('previousPrice') },
    nota: team,
    // El anual de Team, como el de Plus: tachado de 12 meses a precio de lista e insignia del ahorro anual (Laciel, 11-dic).
    anual: { importe: P('pricing.plus.annualPrice'), lista: importeEn(ctx, 228), ancla: 'annualList', ahorroFijo: T('plus.save'), per: P('pricing.perAnual'), nota: html`${T('team.annualPerSeat')} ${T('team.badge')}. ${T('taxNote')}.` },
    ahorro: T('savePercent'),
    accion: { texto: T('team.ctaTeamPage'), href: ctx.enlace('team.html') },
  });
  const C = (k) => T(`comparison.${k}`);
  const fila = (k, gratis, conPlus = true) => ({ texto: C(k), valores: [gratis, conPlus] });
  return html`${cabeceraGmail(ctx, { activa: 'pricing', boton: 'pricing_navbar' })}
<main>
${bloquePrecios({
    pagina: 'precios', id: 'precios', h1: true, titulo: T('hero.title'), subtitulo: T('hero.subtitle'),
    selector: { leyenda: t('pricing.periodLegend'), mensual: T('monthly'), anual: T('annualToggle') },
    gratis: {
      nombre: T('free.name'), precio: P('pricing.free.price'), per: T('perMonth'), nota: P('pricing.free.note'),
      accion: { texto: t('nav.install'), href: instalar('pricing_free') },
      items: [1, 2, 3, 4, 5, 6].map((n) => T(`free.feature${n}`)),
    },
    plus: {
      nombre: P('pricing.plus.name'), mensual: plus, anual: P('pricing.plus.annualPrice'), anclaAnual: '228', per: T('perMonth'), perAnual: T('plus.perYear'),
      notaAnual: P('pricing.plus.note'), impuestos: P('pricing.plus.taxes'), ahorro: T('savePercent'), ahorroAnual: T('plus.save'), anterior: T('previousPrice'),
      accion: { texto: P('pricing.plus.cta'), href: instalar('pricing_plus') },
      items: [t.lista('portada.pricing.plus.items')[0], ...[1, 2, 12, 13, 14, 10, 16, 11, 3].map((n) => T(`plus.feature${n}`))],
      prueba: P('pricing.plus.trial'),
    },
    franja,
    enlaces: [{ texto: P('pricing.compare'), href: '#full-comparison' }],
  })}
${tablaPrecios({
    id: 'full-comparison', titulo: C('title'), etiquetaFuncion: C('feature'), etiquetas: { si: C('included'), no: C('notIncluded') },
    columnas: [
      { nombre: T('free.name'), precio: { importe: P('pricing.free.price') } },
      { nombre: P('pricing.plus.name'), precio: { importe: plus, per: T('perMonth'), plan: 'plus', clave: 'monthly' }, destacado: true },
    ],
    grupos: [
      { titulo: C('coreFeatures'), filas: [fila('viewContacts', true), fila('createRecords', true), fila('logEmails', true), fila('smartDetection', true)] },
      { titulo: C('dataSearch'), filas: [{ texto: C('recordsPerSection'), valores: ['5', C('allRecords')] }, fila('realtimeSearch', false), fila('contactCompanyTabs', false), fila('relatedContacts', false)] },
      { titulo: C('customization'), filas: ['financialInsights', 'customizeSections', 'groupByStage', 'emailParticipants', 'recentActivities', 'chatterNotes', 'notificationOrganization', 'customQuoteLevels'].map((k) => fila(k, false)) },
      { titulo: C('automation'), filas: [fila('autoLogging', false), fila('multiCompany', false)] },
    ],
    nota: { texto: C('teamNote'), enlace: { texto: T('team.ctaTeamPage'), href: ctx.enlace('team.html') } },
  })}
${preguntas({ titulo: P('faq.title'), items: [[T('faqTrialQ'), P('pricing.plus.trial')], ...[5, 4, 0].map((i) => t.lista('portada.faq.items')[i])] })}
${cierre({ titulo: T('cta.title'), subtitulo: T('cta.subtitle'), accion: { texto: t('nav.install'), href: instalar('pricing_cta_free') }, secundario: { texto: P('pricing.plus.cta'), href: instalar('pricing_cta_plus') } })}
</main>
${pieGmail(ctx)}`;
}
