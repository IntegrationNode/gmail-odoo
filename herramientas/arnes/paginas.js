// Qué comprueba el arnés (spec 125, data-model «Caso»): las páginas publicadas, los idiomas y los anchos de cada
// capa, y los títulos de las pruebas, que llevan ruta, idioma y ancho para poder filtrar al aprobar (research R10).
import { readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// El repo de la web (donde vive .arnes/) y la raíz servida: la del repo, o otra con ARNES_RAIZ (una web de prueba,
// p. ej. con una página migrada).
export const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const RAIZ = process.env.ARNES_RAIZ ? resolve(process.env.ARNES_RAIZ) : REPO;
export const ORIGEN = 'http://sitio.test';
export const BASE = '/gmail-odoo/';

const LENGUAS_DEL_SITIO = ['es', 'fr', 'de', 'it', 'pt', 'nl', 'pl'];
// Las páginas: las del inglés (sin carpeta de idioma) del manifiesto de lo publicado.
export const RUTAS = JSON.parse(readFileSync(join(RAIZ, '.salida.json'), 'utf8'))
  .filter((f) => f.endsWith('.html') && !LENGUAS_DEL_SITIO.includes(f.split('/')[0]))
  .sort();

export const IDIOMAS = ['es', 'en', 'de', 'pl'];
export const ANCHOS = {
  visual: [390, 768, 1440],
  desborde: [320],
  tactil: [390],
  titulos: [390],
  axe: [390, 1440],
  sistema: [390, 1440],
};

export const urlDe = (ruta, idioma) => `${ORIGEN}${BASE}${idioma === 'en' ? '' : `${idioma}/`}${ruta}`;

// La encuesta de desinstalación (spec 123, research R9) tiene una sola URL y elige el idioma con el fragmento que
// pone la extensión (#l=) y, si no viene, con el del navegador: sus casos son la URL en inglés con un fragmento de
// prueba como el de la extensión (uninstall-url.ts) y el navegador a juego.
export const ENCUESTA = 'uninstall/index.html';
export const fragmentoEncuesta = (l) => `#v=1.0.3.0&p=free&s=connected&i=2026-11-20&ov=18&oe=c&h=demo.odoo.com&l=${l}&a=prueba-arnes`;
const LOCALES = { en: 'en-US', es: 'es-ES', de: 'de-DE', pl: 'pl-PL' };

/** Los casos de una ruta: idioma (el que va en el nombre y el título), URL y locale del navegador. */
export function casosDe(ruta) {
  if (ruta === ENCUESTA) {
    return ['en', 'es'].map((idioma) => ({ idioma, url: `${urlDe(ruta, 'en')}${fragmentoEncuesta(idioma)}`, locale: LOCALES[idioma] }));
  }
  return IDIOMAS.map((idioma) => ({ idioma, url: urlDe(ruta, idioma), locale: 'en-US' }));
}
export const nombreCaptura = (ruta, idioma, ancho) => `${ruta.replace(/\.html$/, '').replace(/\//g, '-')}-${idioma}-${ancho}.png`;
export const tituloCaso = (capa, ruta, idioma, ancho) => `${capa} ${ruta} ${idioma} ${ancho}`;

const escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Filtro exacto para --grep: el título entero, escapado y anclado (un «de» no casa con «user-guide»). Playwright lo
// compara con el título completo, que lleva delante el proyecto y el fichero: el principio se ancla a un espacio.
export const filtroExacto = (titulo) => `(^|\\s)${escapar(titulo)}$`;
// Filtro de una página para aprobar: ruta exacta e idioma o ancho opcionales.
export function filtroAprobar(capa, ruta, { idioma, ancho } = {}) {
  const parte = (v, patron) => (v ? escapar(String(v)) : patron);
  return `(^|\\s)${escapar(capa)} ${escapar(ruta)} ${parte(idioma, '[a-z]{2}')} ${parte(ancho, '\\d+')}$`;
}
