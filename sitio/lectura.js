// Lo común de las páginas de lectura de la web de Gmail con el sistema (spec 123): las notas y las figuras de la prosa
// (LecturaArticuloB: capturas a 920 px) y el artículo del blog entero, con su salida a instalar.
import { html } from '@integrationnode/ui/html';
import { ICON, lecturaArticulo } from '@integrationnode/ui/piezas';
import { cabeceraGmail, pieGmail, tienda } from './marco.js';

/** Una nota de la prosa: información o aviso, con su icono y su nombre accesible. */
export const notaDe = (ctx) => (tipo, contenido) => html`<div class="nota" role="note" aria-label="${ctx.t(tipo === 'aviso' ? 'lectura.aviso' : 'lectura.nota')}">${tipo === 'aviso' ? ICON.aviso : ICON.info}<div>${contenido}</div></div>`;

/** Una captura de la prosa, más ancha que el texto (920 px), con su pie, que es su texto alternativo. */
export const figuraDe = (ctx) => (src, alt) => html`<figure class="ancha">${ctx.imagen({ src, ancho: 920, anchos: [690, 920, 1840], sizes: '(max-width: 967px) calc(100vw - 48px), 920px', alt })}<figcaption>${alt}</figcaption></figure>`;

/**
 * articulo(ctx, { clave, campaign, campaignSalida, contenido }): un artículo del blog. `clave` es la de sus textos
 * (blogApiKeySetup…), `campaign` la de sus UTM (docs/producto/utm-scheme.md; `campaignSalida`, la del botón final si es
 * otra, como hoy en el de contactos) y `contenido` el cuerpo en prosa.
 */
export function articulo(ctx, { clave, campaign, campaignSalida = campaign, hrefSalida, contenido }) {
  const { t } = ctx;
  const utm = { source: 'blog', medium: 'content', campaign };
  const utmSalida = { ...utm, campaign: campaignSalida };
  return html`${cabeceraGmail(ctx, { activa: 'blog', utm, boton: 'navbar' })}
${lecturaArticulo({
    volver: { texto: t('blogArticle.backToBlog'), href: ctx.enlace('blog.html') },
    titulo: t(`${clave}.title`), fecha: t(`${clave}.date`), firma: 'OdooIntegrations Team',
    contenido, visor: { etiqueta: t('lectura.visor') },
    salida: { titulo: t(`${clave}.cta.title`), texto: t(`${clave}.cta.subtitle`), accion: { texto: t(`${clave}.cta.button`), href: hrefSalida || tienda(utmSalida, 'footer_cta') }, secundario: { texto: t('blogArticle.backToBlog'), href: ctx.enlace('blog.html') } },
  })}
${pieGmail(ctx)}`;
}

/** Una ruta de menú con sus pasos en negrita: «Navega a: Icono de perfil → My Profile» (LecturaArticuloB). */
export const rutaDe = () => (texto) => {
  const i = texto.indexOf(': ');
  if (i < 0 || !texto.includes(' → ')) return html`<p>${texto}</p>`;
  const pasos = texto.slice(i + 2).split(' → ');
  return html`<p class="ruta">${texto.slice(0, i)}: ${pasos.map((p, n) => html`${n ? html`<span class="fl"> → </span>` : ''}<b>${p}</b>`)}</p>`;
};

/**
 * tablaProsa({ cabeceras, filas }): una tabla de la prosa que en móvil pasa a fichas (LecturaArticuloB). La primera
 * columna es el nombre de cada fila (el título de su ficha).
 */
export const tablaProsa = ({ cabeceras, filas }) => html`<table class="tabla"><thead><tr>${cabeceras.map((c) => html`<th scope="col">${c}</th>`)}</tr></thead>
<tbody>${filas.map(([nombre, ...resto]) => html`<tr><td>${nombre}</td>${resto.map((v) => html`<td>${v}</td>`)}</tr>`)}</tbody></table>
<div class="fichas">${filas.map(([nombre, ...resto]) => html`<div class="ficha"><h3>${nombre}</h3><dl>${resto.map((v, i) => html`<dt>${cabeceras[i + 1]}</dt><dd>${v}</dd>`)}</dl></div>`)}</div>`;
