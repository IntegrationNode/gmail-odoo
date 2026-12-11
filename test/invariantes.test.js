// Lo que la migración al sistema de diseño no puede cambiar (spec 123, contracts/pagina.md, invariantes 1 a 8),
// comparado con el inventario grabado de main (test/inventario/). Se mira lo publicado en la raíz, que es lo que sirve
// GitHub Pages: hay que construir antes (npm run build).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import {
  RAIZ, DIR, paginasPublicadas, inventarioDe, ficheroDe, sitemap, cabeza,
} from '../herramientas/inventario.js';
import { leer, recorrer, esElemento, attr } from '../herramientas/comparar/normalizar.js';

const ENCUESTA = 'uninstall/index.html';
const publicadas = paginasPublicadas(RAIZ);
const migrada = (html) => /<link[^>]+href="[^"]*assets\/ui\/sitio\.[0-9a-f]+\.css"/.test(html);
const leerRaiz = (f) => readFileSync(join(RAIZ, f), 'utf8');

/** a ⊆ b como multiconjuntos; devuelve lo de a que falta en b. */
function faltan(a, b) {
  const resto = [...b];
  return a.filter((x) => { const i = resto.indexOf(x); if (i < 0) return true; resto.splice(i, 1); return false; });
}

test('1. el <head> de cada página e idioma es el del inventario, salvo los cambios buscados anotados', () => {
  const errores = [];
  for (const [ruta, idiomas] of Object.entries(publicadas)) {
    if (!existsSync(ficheroDe(ruta))) { errores.push(`${ruta}: sin inventario`); continue; }
    const inv = JSON.parse(readFileSync(ficheroDe(ruta), 'utf8'));
    const hoy = inventarioDe(RAIZ, ruta, idiomas);
    for (const [idioma, datos] of Object.entries(inv.idiomas)) {
      const actual = hoy.idiomas[idioma];
      if (!actual) { errores.push(`${ruta} [${idioma}]: ya no se publica`); continue; }
      for (const [campo, esperado] of Object.entries(datos.head)) {
        if (campo in (inv.cambiosBuscados || {})) continue;
        try { assert.deepEqual(actual.head[campo], esperado); } catch { errores.push(`${ruta} [${idioma}] ${campo}: ${JSON.stringify(actual.head[campo]).slice(0, 160)} (antes ${JSON.stringify(esperado).slice(0, 160)})`); }
      }
    }
  }
  assert.deepEqual(errores, []);
});

test('2. los botones de instalar conservan su utm_content; los nuevos están anotados', () => {
  const errores = [];
  for (const [ruta, idiomas] of Object.entries(publicadas)) {
    if (!existsSync(ficheroDe(ruta))) continue;
    const inv = JSON.parse(readFileSync(ficheroDe(ruta), 'utf8'));
    const hoy = inventarioDe(RAIZ, ruta, idiomas);
    for (const [idioma, datos] of Object.entries(inv.idiomas)) {
      const actual = hoy.idiomas[idioma]?.instalar || [];
      const perdidos = faltan(datos.instalar, actual);
      if (perdidos.length) errores.push(`${ruta} [${idioma}]: faltan ${perdidos.join(', ')}`);
      const sobran = faltan(faltan(actual, datos.instalar), inv.instalarNuevos || []);
      if (sobran.length) errores.push(`${ruta} [${idioma}]: sin anotar en instalarNuevos ${sobran.join(', ')}`);
    }
  }
  assert.deepEqual(errores, []);
});

test('3. las rutas × idiomas y el sitemap (sin lastmod) son los del inventario', () => {
  const sitio = JSON.parse(readFileSync(join(DIR, '_sitio.json'), 'utf8'));
  const rutas = Object.fromEntries(Object.entries(publicadas).filter(([r]) => r !== ENCUESTA).map(([r, l]) => [r, Object.keys(l)]));
  assert.deepEqual(rutas, sitio.rutas);
  assert.deepEqual(sitemap(RAIZ), sitio.sitemap);
  assert.ok(!readFileSync(join(RAIZ, 'sitemap.xml'), 'utf8').includes('uninstall'), 'la encuesta no va en el sitemap');
});

const RETIRADO = ['style.css', 'fonts/outlined.css', 'nav-menu.js', 'carousel.js', 'testimonials-clamp.js'];
test('4. ninguna página migrada enlaza la hoja de estilos ni los scripts retirados (SC-006)', () => {
  const errores = [];
  for (const ficheros of Object.values(publicadas)) {
    for (const f of Object.values(ficheros)) {
      const html = leerRaiz(f);
      if (!migrada(html)) continue;
      for (const r of RETIRADO) if (new RegExp(`(href|src)="[^"]*${r.replace('.', '\\.')}`).test(html)) errores.push(`${f}: ${r}`);
    }
  }
  assert.deepEqual(errores, []);
});

// Un importe con moneda en el texto visible: «$19», «19 $», «182,40 €», «19 USD». Los de cero (el plan Gratis) no
// cuentan: ningún descuento por país los cambia.
const IMPORTE = /(?:\$|€|£)\s?(\d+(?:[.,]\d{2})?)|(\d+(?:[.,]\d{2})?)\s?(?:\$|€|£|USD|EUR)/g;
const conImporte = (texto) => [...texto.matchAll(IMPORTE)].some((m) => Number((m[1] || m[2]).replace(',', '.')) !== 0);
test('5. ningún importe escrito a mano en el texto visible de una página migrada (FR-006)', () => {
  const errores = [];
  for (const ficheros of Object.values(publicadas)) {
    for (const f of Object.values(ficheros)) {
      const html = leerRaiz(f);
      if (!migrada(html)) continue;
      const cuerpo = [...recorrer(leer(html))].find((n) => n.tagName === 'body');
      const dentro = (n) => { for (let p = n.parentNode; p; p = p.parentNode) { if (esElemento(p) && (['script', 'style', 'template'].includes(p.tagName) || attr(p, 'data-price') != null || attr(p, 'data-anchor') != null || attr(p, 'data-plan') != null)) return true; } return false; };
      for (const n of recorrer(cuerpo)) {
        if (n.nodeName !== '#text' || !conImporte(n.value) || dentro(n)) continue;
        // La cifra la escribe el script en un hermano: «$<span data-price>19</span>» no es un importe a mano.
        errores.push(`${f}: «${n.value.trim().slice(0, 60)}»`);
      }
    }
  }
  assert.deepEqual(errores, []);
});

test('6. cada oferta que no ha terminado tiene su porcentaje en OFFER_PCT de offers-web.js', (t) => {
  const contexto = { module: { exports: {} }, document: undefined, console };
  vm.runInNewContext(leerRaiz('offers-web.js'), contexto);
  const api = contexto.module.exports;
  if (!api.OFFER_PCT) { t.skip('offers-web.js aún no tiene OFFER_PCT (llega en US1)'); return; }
  const ahora = new Date().toISOString().slice(0, 16);
  const vigentes = JSON.parse(leerRaiz('offers/v1.json')).offers.filter((o) => o.ends >= ahora);
  assert.deepEqual(vigentes.filter((o) => typeof api.OFFER_PCT[o.id] !== 'number').map((o) => o.id), []);
});

test('7. la encuesta no carga GA4 ni Ahrefs y dice noindex, nofollow una sola vez', (t) => {
  const f = join(RAIZ, ENCUESTA);
  const html = readFileSync(f, 'utf8');
  if (!migrada(html)) { t.skip('la encuesta aún no está en el build (llega en US4)'); return; }
  const h = cabeza(html);
  assert.equal(h.ga4, null);
  assert.equal(h.ahrefs, null);
  assert.equal((html.match(/<meta name="robots"/g) || []).length, 1);
  assert.equal(h.robots, 'noindex, nofollow');
});

test('8. los 8 idiomas tienen las mismas claves', () => {
  const plana = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? plana(v, `${p}${k}.`) : [`${p}${k}`]));
  const claves = Object.fromEntries(readdirSync(join(RAIZ, 'locales')).filter((f) => f.endsWith('.json'))
    .map((f) => [f, new Set(plana(JSON.parse(readFileSync(join(RAIZ, 'locales', f), 'utf8'))))]));
  const en = claves['en.json'];
  const errores = Object.entries(claves).flatMap(([f, c]) => [...en].filter((k) => !c.has(k)).map((k) => `${f}: falta ${k}`)
    .concat([...c].filter((k) => !en.has(k)).map((k) => `${f}: sobra ${k}`)));
  assert.deepEqual(errores, []);
});
