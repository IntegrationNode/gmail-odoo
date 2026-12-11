// Inventario de lo que no se ve y no puede cambiar al migrar una página al sistema (spec 123, research R8): el
// <head> de cada página e idioma (SEO, medición, verificación) y los botones de instalar con su utm_content.
// `node herramientas/inventario.js` lo saca de la raíz construida y lo escribe en test/inventario/; la prueba
// (test/web.test.js) lo vuelve a sacar del build y lo compara. Se graba una vez, sobre main, antes de migrar.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { leer, buscar, attr, recorrer, esElemento } from './comparar/normalizar.js';

export const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const DIR = join(RAIZ, 'test', 'inventario');
const IDIOMAS_CARPETA = ['es', 'fr', 'de', 'it', 'pt', 'nl', 'pl'];
const TIENDA = 'chromewebstore.google.com';

const texto = (n) => [...recorrer(n)].filter((x) => x.nodeName === '#text').map((x) => x.value).join('').trim();
const ordenado = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));

/** Las rutas publicadas (del manifiesto) agrupadas: ruta en inglés → { idioma: fichero }. */
export function paginasPublicadas(raiz = RAIZ, extra = []) {
  const ficheros = [...JSON.parse(readFileSync(join(raiz, '.salida.json'), 'utf8')), ...extra]
    .filter((f) => f.endsWith('.html'));
  const rutas = {};
  for (const f of ficheros) {
    const [primera, ...resto] = f.split('/');
    const idioma = IDIOMAS_CARPETA.includes(primera) ? primera : 'en';
    const ruta = idioma === 'en' ? f : resto.join('/');
    (rutas[ruta] ||= {})[idioma] = f;
  }
  return ordenado(Object.fromEntries(Object.entries(rutas).map(([r, l]) => [r, ordenado(l)])));
}

/** El <head> que importa de una página. */
export function cabeza(html) {
  const doc = leer(html);
  const metas = buscar(doc, (n) => n.tagName === 'meta');
  const grupo = (prefijo, clave) => ordenado(Object.fromEntries(metas
    .filter((m) => (attr(m, clave) || '').startsWith(`${prefijo}:`))
    .map((m) => [attr(m, clave), attr(m, 'content')])));
  const meta = (nombre) => metas.find((m) => attr(m, 'name') === nombre)?.attrs.find((a) => a.name === 'content')?.value ?? null;
  const enlaces = buscar(doc, (n) => n.tagName === 'link');
  const scripts = buscar(doc, (n) => n.tagName === 'script');
  const ga4 = scripts.map((s) => attr(s, 'src') || '').find((s) => s.includes('googletagmanager.com/gtag/js'));
  return {
    titulo: texto(buscar(doc, (n) => n.tagName === 'title')[0] || { childNodes: [] }) || null,
    descripcion: meta('description'),
    robots: meta('robots'),
    verificacion: meta('google-site-verification'),
    canonical: attr(enlaces.find((l) => attr(l, 'rel') === 'canonical') || {}, 'href') ?? null,
    hreflang: ordenado(Object.fromEntries(enlaces.filter((l) => attr(l, 'rel') === 'alternate' && attr(l, 'hreflang'))
      .map((l) => [attr(l, 'hreflang'), attr(l, 'href')]))),
    og: grupo('og', 'property'),
    twitter: grupo('twitter', 'name'),
    article: grupo('article', 'property'),
    ga4: ga4 ? new URL(ga4).searchParams.get('id') : null,
    ahrefs: attr(scripts.find((s) => (attr(s, 'src') || '').includes('analytics.ahrefs.com')) || {}, 'data-key') ?? null,
    jsonld: scripts.filter((s) => attr(s, 'type') === 'application/ld+json')
      .map((s) => JSON.parse(texto(s))),
  };
}

/** Los enlaces a la Chrome Web Store, en el orden del documento, como «source/medium/campaign/content» de sus UTM
 *  (docs/producto/utm-scheme.md: cada familia de páginas tiene sus tres primeros; el cuarto es la posición). */
export function instalar(html) {
  const doc = leer(html);
  return [...recorrer(doc)].filter((n) => esElemento(n) && n.tagName === 'a' && (attr(n, 'href') || '').includes(TIENDA))
    .map((a) => {
      try {
        const q = new URL(attr(a, 'href')).searchParams;
        return ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map((k) => q.get(k) ?? '-').join('/');
      } catch { return null; }
    });
}

/** El inventario de una ruta: por idioma, su <head> y sus botones de instalar. */
export function inventarioDe(raiz, ruta, idiomas) {
  const porIdioma = {};
  for (const [idioma, fichero] of Object.entries(idiomas)) {
    const html = readFileSync(join(raiz, fichero), 'utf8');
    porIdioma[idioma] = { head: cabeza(html), instalar: instalar(html) };
  }
  return { ruta, idiomas: porIdioma, instalarNuevos: [], cambiosBuscados: {} };
}

export const ficheroDe = (ruta) => join(DIR, `${ruta.replace(/\.html$/, '').replace(/\//g, '__')}.json`);

/** El sitemap sin lastmod: cada <loc> con sus alternativas. */
export function sitemap(raiz = RAIZ) {
  const xml = readFileSync(join(raiz, 'sitemap.xml'), 'utf8');
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => ({
    loc: u.match(/<loc>([^<]+)<\/loc>/)[1],
    alternos: [...u.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(([, l, h]) => `${l} ${h}`).sort(),
  })).sort((a, b) => a.loc.localeCompare(b.loc));
}

export function grabar(raiz = RAIZ, { extra = [] } = {}) {
  mkdirSync(DIR, { recursive: true });
  const paginas = paginasPublicadas(raiz, extra);
  for (const [ruta, idiomas] of Object.entries(paginas)) {
    const f = ficheroDe(ruta);
    // Lo anotado a mano (botones nuevos, cambios buscados) se conserva al volver a grabar.
    const antes = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null;
    const nuevo = inventarioDe(raiz, ruta, idiomas);
    if (antes) Object.assign(nuevo, { instalarNuevos: antes.instalarNuevos, cambiosBuscados: antes.cambiosBuscados });
    writeFileSync(f, `${JSON.stringify(nuevo, null, 2)}\n`);
  }
  writeFileSync(join(DIR, '_sitio.json'), `${JSON.stringify({ rutas: Object.fromEntries(Object.entries(paginas).map(([r, l]) => [r, Object.keys(l)])), sitemap: sitemap(raiz) }, null, 2)}\n`);
  return Object.keys(paginas).length;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(`[inventario] ${grabar(process.argv[2] ? resolve(process.argv[2]) : RAIZ)} rutas en ${DIR}`);
}
