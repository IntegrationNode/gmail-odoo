// La cabecera y el pie de las páginas del sistema en la web de Gmail (spec 123, contracts/pagina.md), con las piezas
// del paquete y los textos de locales/. Los enlaces dentro del sitio salen de ctx.enlace() (camino absoluto bajo
// /gmail-odoo/, que también sirve en la vista previa); los de los otros sitios, de urlDe() con su ?src=.
import { html } from '@integrationnode/ui/html';
import { barraGlobal, barraProducto, barraFlotante, cabecera, pie } from '@integrationnode/ui/piezas';
import { urlDe } from '@integrationnode/ui/sitios';
import { NOMBRES } from './prefijo.js';

const TIENDA = 'https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/';

/**
 * El enlace a la Chrome Web Store con las UTM de su familia de páginas (docs/producto/utm-scheme.md):
 * utm = { source, medium, campaign } de la página y `content`, la posición del botón.
 */
export function tienda({ source, medium, campaign }, content) {
  const q = new URLSearchParams({ utm_source: source, utm_medium: medium, utm_campaign: campaign, utm_content: content });
  return `${TIENDA}?${q}`;
}

/** Las UTM de las páginas «landing / utilidad» (index, pricing, changelog, privacy, user-guide, team). */
export const UTM_SITIO = { source: 'landing', medium: 'web', campaign: 'site' };

/**
 * cabeceraGmail(ctx, { activa, utm, boton, flotante, producto })
 * - activa: 'features' | 'pricing' | 'guide' | 'blog' | null, la sección de la barra de producto que se marca;
 * - utm y boton: las UTM de la página y el utm_content del botón de la barra (p. ej. 'pricing_navbar');
 * - flotante: { boton } con el utm_content del botón de la barra flotante, si la página la lleva;
 * - producto: false para no pintar la barra de producto (la encuesta).
 */
export function cabeceraGmail(ctx, { activa = null, utm = UTM_SITIO, boton, flotante = null, producto = true } = {}) {
  const { t, idioma } = ctx;
  const nombre = NOMBRES[idioma];
  const global = barraGlobal({
    marca: { texto: t('nav.brandHome'), href: urlDe('hub', '', idioma) },
    productos: [
      // En la barra global, el nombre de cada producto a secas (Portada elegida): son marcas, iguales en los 8 idiomas.
      { texto: 'Gmail', href: ctx.enlace('index.html'), actual: true },
      { texto: 'Shopify', href: urlDe('shopify', '', idioma) },
      { texto: t('nav.outlook'), href: urlDe('outlook', '', idioma, { src: 'menu' }) },
    ],
    servicios: { texto: t('nav.services'), href: urlDe('hub', 'services/', idioma, { src: 'gmail' }) },
    idioma: {
      // El nombre accesible empieza por lo que se ve («ES»), como pide axe (label-content-name-mismatch).
      texto: t('nav.currentLang'), etiqueta: `${t('nav.currentLang')} · ${t('nav.langLabel', { lang: nombre })}`, nombre,
      opciones: ctx.idiomas.map((l) => ({ idioma: l, texto: NOMBRES[l], href: ctx.enlaceIdioma(l), actual: l === idioma })),
    },
    menu: { abrir: t('nav.menuOpen'), cerrar: t('nav.menuClose'), volver: t('nav.menuBack'), etiqueta: t('nav.menu') },
  });
  // «Saltar al contenido»: el primer enlace de la página, a <main id="contenido"> (lo pone el documento del paquete).
  const saltar = html`<a class="saltar" href="#contenido">${t('nav.skipToContent')}</a>`;
  if (!producto) return html`${saltar}${cabecera({ global })}`;
  const accion = { texto: t('nav.install'), href: tienda(utm, boton) };
  const barra = barraProducto({
    nombre: t('nav.productGmail'), href: ctx.enlace('index.html'), etiquetaSecciones: t('nav.sections'),
    secciones: [
      { texto: t('nav.features'), href: `${ctx.enlace('index.html')}#features`, actual: activa === 'features' },
      { texto: t('nav.pricing'), href: ctx.enlace('pricing.html'), actual: activa === 'pricing' },
      { texto: t('nav.userGuide'), href: ctx.enlace('user-guide.html'), actual: activa === 'guide' },
      { texto: t('nav.blog'), href: ctx.enlace('blog.html'), actual: activa === 'blog' },
    ],
    accion: { ...accion, corto: t('nav.installShort') },
  });
  const arriba = flotante ? barraFlotante({
    nombre: t('nav.productGmail'), href: ctx.enlace('index.html'),
    secundario: { texto: t('nav.pricing'), href: ctx.enlace('pricing.html') },
    accion: { texto: t('nav.install'), corto: t('nav.installShort'), href: tienda(utm, flotante.boton) },
  }) : '';
  return html`${saltar}${cabecera({ global, producto: barra, flotante: arriba })}`;
}

/** El pie de la web de Gmail (Portada elegida): marca y aviso legal, productos, Gmail e IntegrationNode. */
export function pieGmail(ctx) {
  const { t, idioma } = ctx;
  return pie({
    marca: t('nav.brandHome'),
    legal: `${t('footer.notAffiliated')} ${t('footer.odooTrademark')}`,
    columnas: [
      { titulo: t('nav.productsLabel'), enlaces: [
        { texto: t('nav.productGmail'), href: ctx.enlace('index.html') },
        { texto: t('nav.productShopify'), href: urlDe('shopify', '', idioma) },
        { texto: t('footer.outlookWaitlist'), href: urlDe('outlook', '', idioma, { src: 'home' }) },
      ] },
      { titulo: t('footer.gmailColumn'), enlaces: [
        { texto: t('footer.pricing'), href: ctx.enlace('pricing.html') },
        { texto: t('footer.userGuide'), href: ctx.enlace('user-guide.html') },
        { texto: t('footer.changelog'), href: ctx.enlace('changelog.html') },
      ] },
      { titulo: t('nav.brandHome'), enlaces: [
        { texto: t('footer.comparison'), href: ctx.enlace('comparison.html') },
        { texto: t('footer.blog'), href: ctx.enlace('blog.html') },
        { texto: t('footer.privacy'), href: ctx.enlace('privacy.html') },
      ] },
    ],
    copia: t('footer.copyright'),
  });
}

/**
 * Un importe en el formato de la página (spec 123): la moneda donde la pone cada idioma (la de `portada.pricing.plus.price`)
 * y los decimales del idioma. importeEn(ctx, 15.2) → «$15,20» en es, «15,20 $» en de.
 */
export function importeEn(ctx, numero) {
  const modelo = ctx.t('portada.pricing.plus.price');
  const [, pre, , post] = modelo.match(/^(\D*?)(\d[\d.,]*)(\D*)$/) || ['', '$', '', ''];
  const entero = Number.isInteger(numero);
  const n = entero ? String(numero) : new Intl.NumberFormat(ctx.idioma, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false }).format(numero);
  return `${pre}${n}${post}`;
}
