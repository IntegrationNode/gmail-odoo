// Planes para equipos (team.html) con el sistema de diseño (spec 123): «Equipos» de la spec 121, con los textos de hoy
// (`teamPage.*`) sin las etiquetas sobre los títulos, que el diseño prohíbe. El JSON-LD es el de antes.
import { html } from '@integrationnode/ui/html';
import { hero, ilustracionEquipo, columnas, listaConCaptura, tablaTramos, preguntas, cierre } from '@integrationnode/ui/piezas';
import { cabeceraGmail, pieGmail, tienda, UTM_SITIO, importeEn } from '../sitio/marco.js';
import { metaDe } from '../sitio/cabecera-head.js';
import { itemsPreguntas } from '../sitio/preguntas.js';

export const ruta = 'team.html';
export const sistema = true;
export const prioridad = '0.8';
export const frecuencia = 'monthly';
export const precios = true;
export const ogTipo = 'website';
export const scripts = ['regional-pricing.js'];
export const comunes = ['datos/preguntas-team.json'];

export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld }, {
    titulo: t('meta.team.title'), descripcion: t('meta.team.description'),
    ogTitulo: t('meta.team.ogTitle'), ogDescripcion: t('meta.team.ogDescription'),
    twitterTitulo: t('meta.team.twitterTitle'), twitterDescripcion: t('meta.team.twitterDescription'),
  });
}

export const jsonld = [
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "name": "Odoo Integration for Gmail · Team",
        "description": "Plus for the whole team on a single invoice, with per-seat volume pricing. Minimum 3 seats; 20% less from 5 seats and 28% less from 10.",
        "brand": {
          "@type": "Brand",
          "name": "IntegrationNode"
        },
        "offers": [
          {
            "@type": "Offer",
            "name": "Team Monthly",
            "price": "19",
            "priceCurrency": "USD",
            "priceValidUntil": "2027-12-31",
            "description": "Per seat per month, 3-4 seats. 15.20 USD from 5 seats and 13.68 USD from 10.",
            "url": "https://integrationnode.com/gmail-odoo/team.html",
            "availability": "https://schema.org/InStock"
          },
          {
            "@type": "Offer",
            "name": "Team Yearly",
            "price": "182.40",
            "priceCurrency": "USD",
            "priceValidUntil": "2027-12-31",
            "description": "Per seat per year, 3-4 seats. 145.92 USD from 5 seats and 131.33 USD from 10.",
            "url": "https://integrationnode.com/gmail-odoo/team.html",
            "availability": "https://schema.org/InStock"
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
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Team",
            "item": "https://integrationnode.com/gmail-odoo/team.html"
          }
        ]
      }
    ]
  }
];

// Los precios de cada tramo (los de PLANS en regional-pricing.js; el script los cambia con el descuento del país).
const TRAMOS = [['tier1', null, 't1', 19, 182.4], ['tier2', 'tier2badge', 't2', 15.2, 145.92], ['tier3', 'tier3badge', 't3', 13.68, 131.33]];
const PERSONAS = [['A', 'Ana López', 'ana', true], ['L', 'Luis Martín', 'luis', true], ['M', 'Marta Gil', 'marta', true], ['J', 'Jorge Ruiz', 'jorge', false]];

export function cuerpo(ctx) {
  const { t, imagen } = ctx;
  const T = (k) => t(`teamPage.${k}`);
  const pago = { texto: T('hero.cta'), href: tienda(UTM_SITIO, 'team_page'), extra: { 'data-team-checkout': true } };
  const conPrecio = (n, plan, clave) => {
    const texto = importeEn(ctx, n);
    const [, pre, num, post] = texto.match(/^(\D*?)(\d[\d.,]*)(\D*)$/);
    return html`${pre}<span data-plan="${plan}" data-price="${clave}">${num}</span>${post}`;
  };
  const sinFlecha = (s) => s.replace(/\s*[→›]\s*$/, '');
  return html`${cabeceraGmail(ctx, { activa: null, boton: 'pricing_navbar' })}
<main>
${hero({
    titulo: `${T('hero.title1')} ${T('hero.title2')}`, subtitulo: T('hero.subtitle'),
    accion: pago, secundario: { texto: sinFlecha(T('hero.seePrices')), href: '#team-pricing' },
    lineas: [[T('hero.eyebrow'), T('hero.chip1'), T('hero.chip2'), T('hero.chip3')], [T('hero.trialNote')]],
    claseEscenario: 'escenario--figura',
    escenario: ilustracionEquipo({
      titulo: T('illus.team'), asientos: { etiqueta: T('illus.seats'), valor: '5' },
      personas: PERSONAS.map(([inicial, nombre, usuario, activo]) => ({ inicial, nombre, correo: `${usuario}@${T('illus.domain')}`, estado: T(activo ? 'illus.active' : 'illus.invited'), activo })),
      quitar: T('illus.remove'), invitar: { placeholder: T('illus.placeholder'), boton: T('illus.invite') },
      factura: { texto: T('illus.invoice'), importe: conPrecio(76, 'team', 'illus') }, pie: T('illus.caption'),
    }),
  })}
${columnas({ titulo: T('why.title'), subtitulo: T('why.subtitle'), items: [1, 2, 3].map((n) => [T(`why.c${n}t`), T(`why.c${n}x`)]) })}
${listaConCaptura({ titulo: T('plus.title'), items: [1, 2, 3, 4].map((n) => T(`plus.p${n}`)), imagen: imagen({ src: 'panel-plus.png', ancho: 340, alt: T('plus.imgAlt'), claseImg: 'mv-c' }) })}
${tablaTramos({
    id: 'team-pricing', titulo: T('price.title'), subtitulo: T('price.subtitle'), etiqueta: T('price.title'),
    // «· 20 % less» no se parte (en móvil dejaba «less» sola en otra línea): si no cabe, baja entero.
    columnas: [T('price.colSize'), T('price.colMonthly'), `${T('price.colAnnual')} ${T('price.annualSave').replace(/ /g, ' ')}`],
    tramos: TRAMOS.map(([k, nota, clave, m, a]) => ({
      nombre: T(`price.${k}`), nota: nota ? T(`price.${nota}`) : '',
      mensual: { importe: importeEn(ctx, m), per: T('price.perMonth'), plan: 'team', clave: `${clave}m`, anterior: T('price.previous') },
      anual: { importe: importeEn(ctx, a), per: T('price.perYear'), plan: 'team', clave: `${clave}a`, anterior: T('price.previous') },
    })),
    lineas: T('price.footnote').split(' · '), accion: pago,
  })}
${preguntas({ titulo: T('faq.title'), items: itemsPreguntas(ctx, 'team') })}
${cierre({ titulo: T('final.title'), accion: pago, secundario: { texto: sinFlecha(T('final.guide')), href: `${ctx.enlace('user-guide.html')}#team` }, linea: T('final.subtitle').split(' · ') })}
</main>
${pieGmail(ctx)}`;
}
