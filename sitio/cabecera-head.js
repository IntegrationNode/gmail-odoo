// Lo propio de la web de Gmail en el <head> de las páginas del sistema (spec 123, research R1): la `cabecera` que
// recibe construirSitio (GA4 y Ahrefs, salvo `medicion = false`; el favicon; lo que añada la página con su propia
// `cabecera`), y `metaDe`, el ayudante de meta() con los og:*, twitter:*, article:*, robots y JSON-LD de hoy.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from './prefijo.js';
import { bloquesJsonLd } from './jsonld.js';

const SITE_NAME = 'Odoo Integration for Gmail';
const OG_IMAGE = 'https://integrationnode.com/gmail-odoo/assets/og-image.png';

const MEDICION = raw(`<script async src="https://www.googletagmanager.com/gtag/js?id=G-0YPS5MV3D6"></script>
<script>window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-0YPS5MV3D6');</script>
<script src="https://analytics.ahrefs.com/analytics.js" data-key="nVghWS1eMCEwMEz5xTbG+Q" async></script>`);

/** La cabecera del sitio para construirSitio: (datos) => cadena. */
export function cabeceraSitio({ ctx, mod }) {
  const propia = typeof mod.cabecera === 'function' ? mod.cabecera(ctx) : mod.cabecera || '';
  return String(html`${mod.medicion === false ? '' : MEDICION}
<meta name="color-scheme" content="light">
<link rel="icon" type="image/png" href="${prefijo(ctx)}favicon.png">
${raw(String(propia))}`);
}

/**
 * metaDe(ctx, mod, textos): el meta() de una página del sistema con lo de hoy. `textos`: { titulo, descripcion,
 * ogTitulo, ogDescripcion, twitterTitulo, twitterDescripcion, robots }.
 */
export function metaDe(ctx, mod, textos) {
  return {
    titulo: textos.titulo,
    descripcion: textos.descripcion,
    robots: textos.robots || 'index, follow',
    og: {
      type: mod.ogTipo || 'website', url: ctx.url, title: textos.ogTitulo, description: textos.ogDescripcion,
      image: OG_IMAGE, site_name: SITE_NAME,
    },
    twitter: { card: 'summary_large_image', title: textos.twitterTitulo, description: textos.twitterDescripcion, image: OG_IMAGE },
    article: mod.article || undefined,
    jsonld: bloquesJsonLd(ctx, mod),
  };
}
