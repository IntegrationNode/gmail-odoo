// El documento HTML de cada página de la web de Gmail (contracts/paquete-cambios.md): el <head> de hoy, en su
// orden, y el cuerpo con la cabecera, el contenido de la página (que trae su <main>), el pie y lo que va tras él.
// Cambios buscados (FR-011 a FR-015b): el menú de idiomas en el HTML, los scripts del sitio con defer en el
// <head>, una sola huella del CSS y las mismas metas en todas las páginas.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from './prefijo.js';
import { cabecera } from './cabecera.js';
import { pie } from './pie.js';
import { bloquesJsonLd } from './jsonld.js';

const SITE_NAME = 'Odoo Integration for Gmail';
const OG_IMAGE = 'https://integrationnode.com/gmail-odoo/assets/og-image.png';

const MEDICION = raw(`<!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-0YPS5MV3D6"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-0YPS5MV3D6');
    </script>
    <!-- Ahrefs Analytics -->
    <script src="https://analytics.ahrefs.com/analytics.js" data-key="nVghWS1eMCEwMEz5xTbG+Q" async></script>`);

const ESTILO_PRECIOS = raw('<style id="regional-pricing-hide">[data-plan][data-price], [data-plan][data-anchor] { opacity: 0; }</style>');

// La huella del contenido de style.css: cambia sola cuando cambia el CSS (FR-014).
const huellas = new Map();
export const huellaCss = (raiz) => {
  if (!huellas.has(raiz)) huellas.set(raiz, createHash('sha1').update(readFileSync(join(raiz, 'style.css'))).digest('hex').slice(0, 8));
  return huellas.get(raiz);
};

// Lo propio de la página puede depender de la ruta relativa: valor o función de ctx.
const deLaPagina = (v, ctx) => (typeof v === 'function' ? v(ctx) : v) || '';

// JSON dentro de <script>, con «<» escapado para que un texto no cierre el bloque.
const jsonLd = (o) => raw(JSON.stringify(o, null, 4).replace(/</g, '\\u003c'));

export default function documento(o) {
  const { ctx, mod, idioma, alternos, xDefault, canonical } = o;
  const m = o.meta;
  const p = prefijo(ctx);
  return html`<!DOCTYPE html>
<html lang="${idioma}">
<head>
    ${MEDICION}

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${m.descripcion}">
    <meta name="robots" content="index, follow">${deLaPagina(mod.extrasMeta, ctx)}

    <!-- Canonical URL -->
    <link rel="canonical" href="${canonical}">

    <!-- Hreflang -->
${alternos.map((a) => html`    <link rel="alternate" hreflang="${a.idioma}" href="${a.url}">
`)}    <link rel="alternate" hreflang="x-default" href="${xDefault}">

    <!-- Open Graph -->
    <meta property="og:type" content="${mod.ogTipo || 'website'}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:title" content="${m.ogTitulo}">
    <meta property="og:description" content="${m.ogDescripcion}">
    <meta property="og:image" content="${OG_IMAGE}">
    <meta property="og:site_name" content="${SITE_NAME}">
${Object.entries(mod.article || {}).map(([k, v]) => html`    <meta property="article:${k}" content="${v}">
`)}
    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${m.twitterTitulo}">
    <meta name="twitter:description" content="${m.twitterDescripcion}">
    <meta name="twitter:image" content="${OG_IMAGE}">

    <title>${m.titulo}</title>
    <link rel="icon" type="image/png" href="${p}favicon.png">${deLaPagina(mod.extrasRecursos, ctx)}
    <link rel="stylesheet" href="${p}fonts/outlined.css">
    <link rel="stylesheet" href="${p}style.css?v=${huellaCss(ctx.config.raiz)}">${mod.precios ? html`
    <!-- Hide prices until regional pricing JS processes them -->
    ${ESTILO_PRECIOS}` : ''}${deLaPagina(mod.estilo, ctx)}
${bloquesJsonLd(ctx, mod).map((b) => html`
    <script type="application/ld+json">
    ${jsonLd(b)}
    </script>`)}
${(mod.scripts || []).map((s) => html`    <script defer src="${p}${s}"></script>
`)}</head>
<body>
    <!-- Header with Navigation -->
    ${cabecera(ctx, { activa: mod.activa, urlBoton: mod.urlBoton })}

    ${o.cuerpo}

    <!-- Footer -->
    ${pie(ctx, { conServicios: mod.pieConServicios !== false })}
${deLaPagina(mod.final, ctx)}
</body>
</html>
`;
}
