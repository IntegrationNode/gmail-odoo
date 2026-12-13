// La portada (index.html) con el sistema de diseño (spec 123): «Portada elegida» de la spec 121, con sus textos
// (decisión de Laciel del 11-dic) en locales/<idioma>.json, `portada.*`. El JSON-LD es el de antes.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { html, raw } from '@integrationnode/ui/html';
import { hero, escenarioGmail, tarjetas, pasos, bloqueNegro, resenas, precios as bloquePrecios, preguntas, cierre, cls, dinero } from '@integrationnode/ui/piezas';
import { cabeceraGmail, pieGmail, tienda, UTM_SITIO } from '../sitio/marco.js';
import { metaDe } from '../sitio/cabecera-head.js';
import { conResenas, citas } from '../sitio/resenas.js';

export const ruta = 'index.html';
export const sistema = true;
export const prioridad = '1.0';
export const frecuencia = 'weekly';
export const precios = true;
export const ogTipo = 'website';
export const scripts = ['social-proof.js', 'regional-pricing.js', 'offers-web.js'];
export const comunes = ['datos/resenas.json'];
export const jsonldDatos = conResenas;
export const cabecera = raw('<meta name="google-site-verification" content="D44F84_WthulfEm9Q9ilxC4VHzi_VbcGm8bE_ablnKg">');

export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld, jsonldDatos }, {
    titulo: t('meta.index.title'), descripcion: t('meta.index.description'),
    ogTitulo: t('meta.index.ogTitle'), ogDescripcion: t('meta.index.ogDescription'),
    twitterTitulo: t('meta.index.twitterTitle'), twitterDescripcion: t('meta.index.twitterDescription'),
  });
}

export const jsonld = [
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": "https://integrationnode.com/gmail-odoo/#software",
        "name": "Odoo Integration for Gmail",
        "description": "Chrome extension that brings Odoo CRM directly into Gmail. View contacts, opportunities, tasks and tickets. Log emails with attachments.",
        "applicationCategory": "BusinessApplication",
        "applicationSubCategory": "CRM Integration",
        "operatingSystem": "Chrome Browser",
        "datePublished": "2025-11-22T00:00:00+00:00",
        "dateModified": "2026-02-22T00:00:00+00:00",
        "url": "https://integrationnode.com/gmail-odoo/",
        "downloadUrl": "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm",
        "installUrl": "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm",
        "image": "https://integrationnode.com/gmail-odoo/assets/og-image.png",
        "screenshot": "https://integrationnode.com/gmail-odoo/assets/hero-screenshot.png",
        "featureList": [
          "View Odoo contacts in Gmail",
          "CRM opportunities with revenue and stage",
          "Project tasks with status",
          "Support tickets with priority",
          "Log emails to Odoo with attachments",
          "Create contacts, opportunities, tasks from Gmail",
          "Real-time search across records",
          "Works with Odoo Online, Odoo.sh and self-hosted"
        ],
        "offers": [
          {
            "@type": "Offer",
            "name": "Free Plan",
            "price": "0",
            "priceCurrency": "USD",
            "description": "5 records per section, basic email logging"
          },
          {
            "@type": "Offer",
            "name": "Plus Plan",
            "price": "19",
            "priceCurrency": "USD",
            "priceValidUntil": "2027-12-31",
            "description": "Every record in each section, real-time search, multi-company, financial insights, priority support"
          }
        ],
        "author": {
          "@id": "https://integrationnode.com/gmail-odoo/#organization"
        },
        "publisher": {
          "@id": "https://integrationnode.com/gmail-odoo/#organization"
        }
      },
      {
        "@type": "Organization",
        "@id": "https://integrationnode.com/gmail-odoo/#organization",
        "name": "IntegrationNode",
        "url": "https://integrationnode.com/gmail-odoo/",
        "email": "odoointegrations.team@gmail.com",
        "description": "Developer of productivity tools for Odoo ERP users"
      },
      {
        "@type": "WebSite",
        "@id": "https://integrationnode.com/gmail-odoo/#website",
        "url": "https://integrationnode.com/gmail-odoo/",
        "name": "Odoo Integration for Gmail",
        "description": "Official website for the Odoo Gmail Chrome Extension",
        "publisher": {
          "@id": "https://integrationnode.com/gmail-odoo/#organization"
        },
        "inLanguage": "en"
      },
      {
        "@type": "FAQPage",
        "@id": "https://integrationnode.com/gmail-odoo/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is Odoo Integration for Gmail free?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, the extension offers a free plan that includes viewing contacts, creating opportunities, tasks and tickets, and logging emails. The PLUS plan ($19/month) adds real-time search, more records per section, and advanced features."
            }
          },
          {
            "@type": "Question",
            "name": "Does it work with self-hosted Odoo instances?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, the extension works with Odoo Online on any plan, Odoo.sh and self-hosted Odoo instances without any code modifications. Just enter your Odoo URL to connect — you're already signed in to Odoo, so no API key is needed."
            }
          },
          {
            "@type": "Question",
            "name": "Which Odoo versions are supported?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The extension supports Odoo 14 and higher. It works with both Community and Enterprise editions."
            }
          },
          {
            "@type": "Question",
            "name": "What can I do with this Gmail-Odoo integration?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can view contact information from Odoo directly in Gmail, create and view CRM opportunities, manage project tasks, handle helpdesk tickets, and log emails to Odoo records with one click."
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
          }
        ]
      }
    ]
  }
];

const instalar = (content) => tienda(UTM_SITIO, content);

/** El importe de Plus para regional-pricing.js dentro de un texto con {price} (FR-006: nada escrito a mano). */
function conPrecio(texto, importe) {
  const d = dinero(importe);
  const [antes, despues = ''] = texto.split('{price}');
  return html`${antes}${d.pre}<span data-plan="plus" data-price="monthly" data-price-format="text">${d.num}</span>${d.post}${despues}`;
}

// Las cifras de la tienda en el HTML (las del último build): sin JavaScript, o si falla assets/data/cws-stats.json,
// la frase no se queda en «— usuarios». social-proof.js las pone al día al cargar.
function cifrasTienda(ctx) {
  try {
    const { users, countries } = JSON.parse(readFileSync(join(ctx.config.raiz, 'assets', 'data', 'cws-stats.json'), 'utf8'));
    const u = parseInt(users, 10); const c = parseInt(countries, 10);
    return u > 0 && c > 0 ? { usuarios: `${u}+`, paises: String(c) } : undefined;
  } catch { return undefined; }
}

export function cuerpo(ctx) {
  const { t, imagen } = ctx;
  const P = (k) => t(`portada.${k}`);
  const captura = (src, alt, sangra) => imagen({ src, ancho: 360, anchos: [321], alt, claseImg: cls('captura', sangra && 'captura--sangra', 'mv-c mv-d2') });
  const plusPrecio = P('pricing.plus.price');
  const [, usuariosYUnion, paisesYFin] = t('portada.reviews.stats', { users: '\u0000', countries: '\u0001' }).match(/^\u0000 (.*)\u0001(.*)$/) || [];
  const partes = (usuariosYUnion || '').trim().split(' ');
  const [, paises, fin] = (paisesYFin || '').match(/^ ?(.*?)([.!]?)$/) || [];
  return html`${cabeceraGmail(ctx, { activa: null, boton: 'home_navbar', flotante: { boton: 'home_floating' } })}
<main>
${hero({
    titulo: P('hero.title'), subtitulo: P('hero.subtitle'),
    accion: { texto: t('nav.install'), href: instalar('home_hero') },
    secundario: { texto: P('hero.how'), href: '#pasos' },
    lineas: [t.lista('portada.hero.compat'), [conPrecio(t.lista('portada.hero.price')[0], plusPrecio), t.lista('portada.hero.price')[1]]],
    insignia: { texto: P('hero.featured'), href: instalar('home_hero_badge') },
    escenario: escenarioGmail({ imagen, src: 'hero-screenshot.png', alt: P('hero.imgAlt') }),
  })}
${tarjetas({
    id: 'features', titulo: P('features.title'),
    ancha: { titulo: P('features.who.title'), texto: P('features.who.body'), imagen: captura('p-contacto.png', P('features.who.alt')) },
    medias: [
      { titulo: P('features.opps.title'), texto: P('features.opps.body'), imagen: captura('p-oport.png', P('features.opps.alt')) },
      { titulo: P('features.tasks.title'), texto: P('features.tasks.body'), imagen: captura('p-tareas.png', P('features.tasks.alt'), true), sangra: true },
    ],
  })}
${pasos({ id: 'pasos', titulo: P('steps.title'), pasos: t.lista('portada.steps.items'), accion: { texto: t('nav.install'), href: instalar('home_howitworks') }, imagen: imagen({ src: 'form-conectar.png', ancho: 320, alt: P('steps.alt'), claseImg: 'captura mv-c mv-d2' }) })}
${bloqueNegro({ titulo: P('privacy.title'), texto: P('privacy.body'), enlace: { texto: P('privacy.link'), href: ctx.enlace('privacy.html') } })}
${resenas({
    titulo: P('reviews.title'), etiquetaEstrellas: P('reviews.stars'),
    cifras: { usuarios: partes.slice(0, -1).join(' '), union: partes.slice(-1)[0] || '', paises, fin, valores: cifrasTienda(ctx) },
    citas: citas(ctx, { portada: true }),
  })}
${bloquePrecios({
    pagina: 'portada', id: 'precios', titulo: P('pricing.title'),
    selector: { leyenda: t('pricing.periodLegend'), mensual: '', anual: '' },
    gratis: { nombre: P('pricing.free.name'), precio: P('pricing.free.price'), per: P('pricing.per'), nota: P('pricing.free.note'), accion: { texto: t('nav.install'), href: instalar('home_pricing_free') }, items: t.lista('portada.pricing.free.items') },
    plus: {
      nombre: P('pricing.plus.name'), mensual: plusPrecio, anual: P('pricing.plus.annualPrice'), anclaAnual: '228', per: P('pricing.per'), perAnual: P('pricing.perAnual'),
      notaAnual: P('pricing.plus.note'), impuestos: P('pricing.plus.taxes'), ahorro: t('pricing.savePercent'), ahorroAnual: t('pricing.plus.save'), anterior: t('pricing.previousPrice'),
      accion: { texto: P('pricing.plus.cta'), href: instalar('home_pricing_plus') }, items: t.lista('portada.pricing.plus.items'), prueba: P('pricing.plus.trial'),
    },
    enlaces: [{ texto: P('pricing.compare'), href: ctx.enlace('comparison.html') }, { texto: P('pricing.teams'), href: ctx.enlace('team.html') }],
  })}
${preguntas({ titulo: P('faq.title'), items: t.lista('portada.faq.items') })}
${cierre({ titulo: P('close.title'), accion: { texto: t('nav.install'), href: instalar('home_close') }, secundario: { texto: P('close.pricing'), href: '#precios' }, linea: t.lista('portada.close.line') })}
</main>
${pieGmail(ctx)}`;
}
