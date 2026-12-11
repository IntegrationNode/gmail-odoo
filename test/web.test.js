// La web se construye con el build propio (T018): las 96 rutas y el sitemap, el manifiesto de lo publicado y una
// clave que falta detiene el build. Cada prueba trabaja en una copia del sitio en una carpeta temporal.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, cpSync, rmSync, symlinkSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { construir, publicar, leerManifiesto, ignorarPublicado } from '../construir.js';
import { IDIOMAS } from '../sitio/prefijo.js';
import { deRef } from '../herramientas/comparar/comparar.js';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RUTAS = ['index.html', 'pricing.html', 'team.html', 'user-guide.html', 'changelog.html', 'privacy.html', 'comparison.html',
  'odoo-gmail-plugin-alternative.html', 'blog.html', 'blog/manage-odoo-contacts.html', 'blog/odoo-api-key-setup.html',
  'blog/odoo-gmail-domain-configuration.html'];
const PUBLICADAS = IDIOMAS.flatMap((l) => RUTAS.map((r) => (l === 'en' ? r : `${l}/${r}`)));

function copia() {
  const dir = mkdtempSync(join(tmpdir(), 'web-gmail-'));
  // Lo que lee el build: las páginas y sus partes, los datos, las imágenes y los scripts del sitio que copia.
  for (const f of ['paginas', 'sitio', 'locales', 'schemas', 'style.css', 'datos', 'imagenes', '.cache', 'regional-pricing.js', 'offers-web.js', 'social-proof.js', 'uninstall/encuesta.js']) {
    if (existsSync(join(RAIZ, f))) cpSync(join(RAIZ, f), join(dir, f), { recursive: true });
  }
  symlinkSync(join(RAIZ, 'node_modules'), join(dir, 'node_modules'), 'dir');
  return { dir, borrar: () => rmSync(dir, { recursive: true, force: true }) };
}
const callado = async (fn) => {
  const log = console.log;
  console.log = () => {};
  try { return await fn(); } finally { console.log = log; }
};

test('el build sale con las 96 rutas y el sitemap, y el manifiesto los lista', async () => {
  const { dir, borrar } = copia();
  try {
    const r = await callado(() => construir(dir));
    assert.equal(r.paginas, 12);
    for (const f of PUBLICADAS) assert.ok(existsSync(join(dir, f)), `falta ${f} publicada`);
    const manifiesto = leerManifiesto(dir);
    for (const f of [...PUBLICADAS, 'sitemap.xml']) assert.ok(manifiesto.includes(f), `el manifiesto no lista ${f}`);
    // Además de las páginas: los recursos del sistema, las imágenes, los scripts del sitio y la encuesta (spec 123).
    const otros = manifiesto.filter((f) => !PUBLICADAS.includes(f) && f !== 'sitemap.xml');
    assert.deepEqual(otros.filter((f) => !/^(assets\/ui\/|img\/|uninstall\/|[\w-]+\.js$)/.test(f)), []);
    assert.equal((readFileSync(join(dir, 'sitemap.xml'), 'utf8').match(/<loc>/g) || []).length, 96);
  } finally { borrar(); }
});

test('publicar borra lo que ya no se genera y no toca lo que no es del build', async () => {
  const { dir, borrar } = copia();
  try {
    writeFileSync(join(dir, 'paginas', 'prueba.js'), readFileSync(join(dir, 'paginas', 'privacy.js'), 'utf8').replace('"privacy.html"', '"prueba.html"'));
    mkdirSync(join(dir, 'uninstall'));
    writeFileSync(join(dir, 'uninstall', 'index.html'), 'a mano');
    writeFileSync(join(dir, 'suelto.html'), 'no es del build');
    await callado(() => construir(dir));
    assert.ok(existsSync(join(dir, 'de', 'prueba.html')));
    rmSync(join(dir, 'paginas', 'prueba.js'));
    const r = await callado(() => construir(dir));
    assert.ok(!existsSync(join(dir, 'de', 'prueba.html')), 'la página quitada desaparece de la raíz');
    assert.equal(r.borrados.length, 8);
    assert.equal(readFileSync(join(dir, 'uninstall', 'index.html'), 'utf8'), 'a mano');
    assert.equal(readFileSync(join(dir, 'suelto.html'), 'utf8'), 'no es del build');
    assert.ok(!leerManifiesto(dir).includes('prueba.html'));
  } finally { borrar(); }
});

test('una clave que falta detiene el build con la página, el idioma y la clave (FR-003)', async () => {
  const { dir, borrar } = copia();
  try {
    const fr = JSON.parse(readFileSync(join(dir, 'locales', 'fr.json'), 'utf8'));
    delete fr.nav.blog;
    writeFileSync(join(dir, 'locales', 'fr.json'), JSON.stringify(fr));
    await assert.rejects(callado(() => construir(dir)), { message: /\[fr\]: falta la clave «nav\.blog»/ });
    assert.ok(!existsSync(join(dir, 'fr', 'index.html')), 'no se publica nada');
  } finally { borrar(); }
});

test('el modo de desarrollo ignora lo que publica el build', () => {
  const ignorar = ignorarPublicado(RAIZ);
  for (const f of ['.salida.json', 'es/pricing.html', 'blog/odoo-api-key-setup.html', 'es', 'es/blog', 'sitemap.xml', '.arnes', '.arnes/informe/resumen.txt']) assert.ok(ignorar(f), f);
  for (const f of ['paginas/pricing.js', 'locales/es.json', 'sitio/cabecera.js', 'style.css', 'paginas/blog']) assert.ok(!ignorar(f), f);
});

test('publicar no borra nada fuera del repo aunque el manifiesto lo pida', async () => {
  const { dir, borrar } = copia();
  try {
    await callado(() => construir(dir));
    writeFileSync(join(dir, '.salida.json'), JSON.stringify(['../fuera.html']));
    assert.throws(() => publicar(dir), /fuera del repo/);
  } finally { borrar(); }
});

// SC-009: el JSON-LD publicado es JSON válido y cada tipo lleva lo que piden sus resultados enriquecidos (las
// propiedades obligatorias de la documentación de Google para Article, FAQPage, BreadcrumbList, Product,
// SoftwareApplication, Review y HowTo). Se mira lo publicado en la raíz, que es lo que lee Google.
test('el JSON-LD de las 96 páginas publicadas es válido para los resultados enriquecidos (SC-009)', () => {
  const falta = (n, campos) => campos.filter((c) => c.split('.').reduce((o, k) => (o == null ? o : o[k]), n) == null);
  const REQUISITOS = {
    Article: ['headline', 'author', 'datePublished'], TechArticle: ['headline', 'author', 'datePublished'],
    BreadcrumbList: ['itemListElement'], Product: ['name', 'offers'], SoftwareApplication: ['name', 'offers'],
    FAQPage: ['mainEntity'], HowTo: ['name', 'step'], Organization: ['name', 'url'], WebSite: ['name', 'url'],
  };
  const errores = [];
  let bloques = 0;
  for (const f of PUBLICADAS) {
    const html = readFileSync(join(RAIZ, f), 'utf8');
    for (const [, texto] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      bloques++;
      let j;
      try { j = JSON.parse(texto); } catch (e) { errores.push(`${f}: JSON inválido (${e.message})`); continue; }
      if (j['@context'] !== 'https://schema.org') errores.push(`${f}: @context ${j['@context']}`);
      for (const n of j['@graph'] || [j]) {
        const tipo = n['@type'];
        if (!REQUISITOS[tipo]) { errores.push(`${f}: tipo sin comprobar ${tipo}`); continue; }
        for (const c of falta(n, REQUISITOS[tipo])) errores.push(`${f}: ${tipo} sin ${c}`);
        if (tipo === 'FAQPage') {
          n.mainEntity.forEach((q, i) => falta(q, ['name', 'acceptedAnswer.text']).forEach((c) => errores.push(`${f}: pregunta ${i + 1} sin ${c}`)));
        }
        if (tipo === 'BreadcrumbList') {
          n.itemListElement.forEach((e, i) => falta(e, ['position', 'name']).forEach((c) => errores.push(`${f}: miga ${i + 1} sin ${c}`)));
        }
        for (const o of [].concat(n.offers || [])) {
          falta(o, [o['@type'] === 'AggregateOffer' ? 'lowPrice' : 'price', 'priceCurrency']).forEach((c) => errores.push(`${f}: oferta sin ${c}`));
        }
        if (n.aggregateRating) {
          falta(n.aggregateRating, ['ratingValue', 'ratingCount']).forEach((c) => errores.push(`${f}: aggregateRating sin ${c}`));
          for (const r of n.review || []) falta(r, ['author.name', 'reviewRating.ratingValue']).forEach((c) => errores.push(`${f}: reseña sin ${c}`));
        }
      }
    }
  }
  assert.deepEqual(errores, []);
  const antes = PUBLICADAS.reduce((n, f) => n + (deRef(RAIZ, 'main', f).match(/<script type="application\/ld\+json">/g) || []).length, 0);
  assert.equal(bloques, antes, 'los mismos bloques de JSON-LD que lo publicado con static-i18n');
});
