// El historial de cambios (changelog.html) con el sistema de diseño (spec 123): la plantilla de lectura (tableros
// Historial e HistorialMovil) pintando datos/historial.json, que lista las versiones; sus textos siguen en
// `changelogPage.<clave>.*` de locales/ (research R6). Una versión nueva se añade al principio del JSON.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { html } from '@integrationnode/ui/html';
import { lecturaArticulo } from '@integrationnode/ui/piezas';
import { cabeceraGmail, pieGmail, tienda, UTM_SITIO } from '../sitio/marco.js';
import { metaDe } from '../sitio/cabecera-head.js';
import { notaDe } from '../sitio/lectura.js';

export const ruta = 'changelog.html';
export const sistema = true;
export const prioridad = '0.5';
export const frecuencia = 'weekly';
export const ogTipo = 'article';
export const jsonld = [];
export const comunes = ['datos/historial.json'];

export const leerHistorial = (raiz) => JSON.parse(readFileSync(join(raiz, 'datos', 'historial.json'), 'utf8'));

export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld }, {
    titulo: t('meta.changelog.title'), descripcion: t('meta.changelog.description'),
    ogTitulo: t('meta.changelog.ogTitle'), ogDescripcion: t('meta.changelog.ogDescription'),
    twitterTitulo: t('meta.changelog.twitterTitle'), twitterDescripcion: t('meta.changelog.twitterDescription'),
  });
}

// Entre el nombre de un cambio y su descripción va un punto, salvo que el nombre ya acabe en signo (tablero Historial).
const conPunto = (nombre) => (/[.?!:…]$/.test(nombre) ? ' ' : '. ');

function cambio(t, clave, c) {
  const k = (x) => t(`changelogPage.${clave}.${x}`);
  const nombre = c.nombre ? k(c.nombre) : '';
  return html`<li>${nombre ? html`<strong>${nombre}</strong>` : ''}${c.plus ? html` <span class="etiqueta">PLUS</span>` : ''}${nombre && c.descripcion ? conPunto(nombre) : ''}${c.descripcion ? k(c.descripcion) : ''}${c.sub ? html`<ul>${c.sub.map((s) => cambio(t, clave, s))}</ul>` : ''}</li>`;
}

function version(ctx, v) {
  const { t } = ctx;
  return html`<section class="version" id="v${v.version.replaceAll('.', '-')}">
<h2>${t('changelogPage.version')} ${v.version}</h2>
<p class="fecha-version">${v.fecha}</p>
${v.secciones.map((s) => html`<h3>${t(`changelogPage.sections.${s.tipo}`)}</h3>
<ul>${s.cambios.map((c) => cambio(t, v.clave, c))}</ul>`)}
${v.aviso ? notaDe(ctx)('info', html`<p><strong>${t(`changelogPage.${v.aviso.titulo}`)}</strong> ${t(`changelogPage.${v.aviso.texto}`)}</p>`) : ''}
</section>`;
}

export function cuerpo(ctx) {
  const { t } = ctx;
  const utm = { ...UTM_SITIO };
  return html`${cabeceraGmail(ctx, { utm, boton: 'changelog_navbar' })}
${lecturaArticulo({
    titulo: t('changelogPage.header.title'),
    contenido: html`<p class="entradilla">${t('changelogPage.header.subtitle')}</p>
${leerHistorial(ctx.config.raiz).map((v) => version(ctx, v))}`,
    salida: {
      titulo: t('changelogPage.cta.title'), texto: t('changelogPage.cta.subtitle'),
      accion: { texto: t('changelogPage.cta.install'), href: tienda(utm, 'changelog_cta') },
      secundario: { texto: t('changelogPage.cta.viewPricing'), href: ctx.enlace('pricing.html') },
    },
  })}
${pieGmail(ctx)}`;
}
