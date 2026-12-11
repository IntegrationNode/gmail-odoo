// El diff de aceptación (T009): la referencia contra sí misma no da diferencias, una página con los cambios
// buscados bien hechos pasa limpia, y cada alteración a propósito salta en su regla o como diferencia.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import {
  compararTodo, compararPagina, compararSitemap, deRef, informe, NOMBRES, IDIOMAS,
} from '../herramientas/comparar/comparar.js';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// Lo publicado antes del build propio (spec 122, diff de aceptación del 10-dic): desde que main es el build propio,
// main ya no sirve de referencia.
const REF = 'dc3d028f5db596807cb923fd6c760c0745b4aadf';
// La huella del style.css de la referencia (desde la spec 123 la web ya no tiene style.css).
const huella = createHash('sha1').update(deRef(raiz, REF, 'style.css')).digest('hex').slice(0, 8);

test('la referencia contra sí misma: 0 diferencias en las 96 páginas y el sitemap', () => {
  const r = compararTodo({ raiz, ref: REF, reglas: false, leerNuevo: (f) => deRef(raiz, REF, f) });
  assert.equal(r.paginas.length, 96);
  const { ok, texto } = informe(r, { ref: REF });
  assert.ok(ok, texto);
});

// La portada en español publicada, con los cambios buscados hechos a mano: es lo que debe dar el build.
const viejo = deRef(raiz, REF, 'es/index.html');
const SCRIPT_IDIOMA = `<script>(function(){var d=document.getElementById('lang-dropdown');if(!d)return;var t=d.querySelector('.lang-toggle');
t.addEventListener('click',function(e){e.preventDefault();var x=t.getAttribute('aria-expanded')==='true';t.setAttribute('aria-expanded',!x);d.classList.toggle('open');});
document.addEventListener('click',function(e){if(!d.contains(e.target)){t.setAttribute('aria-expanded','false');d.classList.remove('open');}});})();</script>`;
function correcta(html) {
  const enlaces = IDIOMAS.filter((l) => l !== 'es')
    .map((l) => `<a href="../${l === 'en' ? '' : `${l}/`}index.html" role="menuitem" data-lang="${l}">${NOMBRES[l]}</a>`).join('');
  const externos = [];
  let h = html
    .replace('<div class="lang-menu" role="menu"></div>', `<div class="lang-menu" role="menu">${enlaces}</div>`)
    .replace(/<script>\s*\(function\(\) \{\s*\/\/ Configuration[\s\S]*?<\/script>/, SCRIPT_IDIOMA)
    .replace(/<script src="(?!https?:)([^"]+)"( defer)?><\/script>/g, (m, src) => { externos.push(src); return ''; })
    .replace(/style\.css\?v=\w+/, `style.css?v=${huella}`)
    .replace(/ ·/g, ' ·');
  h = h.replace('</head>', `${externos.map((s) => `<script defer src="${s}"></script>`).join('\n')}\n</head>`);
  const ini = h.indexOf('</header>') + '</header>'.length;
  const fin = h.indexOf('<footer');
  return `${h.slice(0, ini)}\n<main>${h.slice(ini, fin)}</main>\n${h.slice(fin)}`;
}
const nuevo = correcta(viejo);
const comparar = (n) => compararPagina(viejo, n, { idioma: 'es', ruta: 'index.html', huella });
const reglasQueFallan = (r) => [...new Set(r.errores.map((e) => e.match(/^\[(\w+)\]/)[1]))];

test('una página con los cambios buscados bien hechos pasa limpia', () => {
  const r = comparar(nuevo);
  assert.deepEqual(r.errores, []);
  assert.deepEqual(r.tramos, []);
});

test('cada regla detecta lo suyo', () => {
  const casos = [
    ['menuIdiomas', nuevo.replace(/<a href="\.\.\/pl\/index\.html"[^>]*>Polski<\/a>/, '')],
    ['main', nuevo.replace('</header>', '</header><main></main>')],
    ['scripts', nuevo.replace(/(<script defer src="\.\.\/carousel\.js"><\/script>)\n(<script defer src="\.\.\/testimonials-clamp\.js"><\/script>)/, '$2\n$1')],
    ['scripts', nuevo.replace('<script defer src="../carousel.js">', '<script src="../carousel.js">')],
    ['estilo', nuevo.replace(`style.css?v=${huella}`, 'style.css?v=099')],
    ['estilo', nuevo.replace('</head>', `<link rel="stylesheet" href="style.css?v=${huella}"></head>`)],
    ['punto', nuevo.replace('Plus ·', 'Plus ·')],
    ['scriptIdioma', nuevo.replace("d.classList.toggle('open');", '')],
    ['scriptIdioma', nuevo.replace('</body>', `${SCRIPT_IDIOMA}</body>`)],
  ];
  casos.forEach(([regla, n]) => assert.notEqual(n, nuevo, `la alteración de ${regla} cambia la página`));
  for (const [regla, n] of casos) assert.deepEqual(reglasQueFallan(comparar(n)), [regla], regla);
});

test('lo que no es un cambio buscado sale como diferencia', () => {
  assert.ok(/<\/span> <span/.test(nuevo), 'la portada tiene un espacio entre dos <span>');
  const sinEspacio = comparar(nuevo.replace('</span> <span', '</span><span'));
  assert.equal(sinEspacio.tramos.length, 1, 'un espacio perdido entre elementos en línea');
  const texto = comparar(nuevo.replace('Registro automático', 'Registro automatico'));
  assert.equal(texto.tramos.length, 1, 'un texto cambiado');
  const jsonld = comparar(nuevo.replace('"ratingValue": "5"', '"ratingValue": "4"'));
  assert.ok(viejo.includes('"ratingValue": "5"'));
  assert.equal(jsonld.tramos.length, 1, 'un JSON-LD cambiado');
  assert.match(jsonld.tramos[0].lineas.join('\n'), /ld\+json/);
});

test('el sitemap se compara como conjunto y cada entrada nueva lleva lastmod', () => {
  const sm = deRef(raiz, REF, 'sitemap.xml');
  const urls = sm.match(/ {2}<url>[\s\S]*?<\/url>\n/g);
  const reordenado = sm.replace(urls.join(''), [...urls].reverse().join(''));
  assert.deepEqual(compararSitemap(sm, reordenado).errores, []);
  const sinLastmod = sm.replace(/\s*<lastmod>[^<]*<\/lastmod>/, '');
  assert.equal(compararSitemap(sm, sinLastmod).errores.length, 1);
  const otraFecha = sm.replace(/<lastmod>[^<]*<\/lastmod>/, '<lastmod>2030-01-01</lastmod>');
  const r = compararSitemap(sm, otraFecha);
  assert.deepEqual(r.errores, []);
  assert.equal(r.lastmods.length, 1, 'un lastmod que cambia es informativo');
});
