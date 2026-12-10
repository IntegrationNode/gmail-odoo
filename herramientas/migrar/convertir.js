// Conversor de un solo uso (spec 122, research R3): src/**/*.html (static-i18n) → paginas/**/*.js (build propio).
// Se borra con static-i18n tras el rebase final; hasta entonces, si main cambia una página fuente, se vuelve a
// convertir esa página. Usa el cheerio de static-i18n (0.22, decodeEntities: false), el mismo que generaba
// lo publicado, para leer y volver a escribir el HTML.
//
//   node herramientas/migrar/convertir.js [ruta.html ...]     (sin argumentos, las 12)
//
// Lo que reproduce de static-i18n: data-t → contenido = t(clave) (como texto); en elementos con data-attr-t,
// cada atributo «x-t» → «x» = t(clave); las rutas relativas de img/script/link/source/audio/video y los url()
// de los style="" llevan el prefijo de la página (fixPaths). Lo que cambia a propósito: las URLs absolutas de
// producción de los recursos del blog pasan a relativas (FR-015), los scripts del sitio van al <head> con
// defer (FR-013) y el contenido entre la cabecera y el pie va dentro de <main> (FR-012).
import cheerio from 'cheerio';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { extraer } from './extraer.js';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const PRODUCCION = 'https://integrationnode.com/gmail-odoo/';
const ABSOLUTA = /^(?:[a-z]+:)?\/\//i;

// Sitemap de hoy (generate-sitemap.js, research R12).
const SITEMAP = {
  'index.html': ['1.0', 'weekly'],
  'pricing.html': ['0.9', 'monthly'],
  'odoo-gmail-plugin-alternative.html': ['0.9', 'monthly'],
  'team.html': ['0.8', 'monthly'],
  'user-guide.html': ['0.8', 'monthly'],
  'comparison.html': ['0.8', 'monthly'],
  'blog/manage-odoo-contacts.html': ['0.8', 'monthly'],
  'blog/odoo-api-key-setup.html': ['0.8', 'monthly'],
  'blog/odoo-gmail-domain-configuration.html': ['0.8', 'monthly'],
  'blog.html': ['0.7', 'weekly'],
  'changelog.html': ['0.5', 'weekly'],
  'privacy.html': ['0.3', 'yearly'],
};
const ACTIVA = { 'pricing.html': 'pricing', 'user-guide.html': 'guide', 'blog.html': 'blog' };

// Marcadores que sobreviven a la serialización de cheerio y se sustituyen al final por ${…}.
const M = { T: 'T', P: 'P', I: 'I', X: 'X', FIN: '' };

function listar(dir, base = dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? listar(p, base) : [relative(base, p).split(sep).join('/')];
  });
}

const escaparPlantilla = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

export function convertir(ruta, html = readFileSync(join(RAIZ, 'src', ruta), 'utf8')) {
  const $ = cheerio.load(html, { decodeEntities: false });
  const claves = [];
  const marca = (clave) => { claves.push(clave); return `${M.T}${claves.length - 1}${M.FIN}`; };
  const llamadas = [];
  const llamada = (js) => { llamadas.push(js); return `${M.X}${llamadas.length - 1}${M.FIN}`; };
  const fallo = (msg) => { throw new Error(`[convertir] ${ruta}: ${msg}`); };

  // 0. Reseñas y preguntas: sus tarjetas pasan a una llamada a su pieza de sitio/, con los datos de datos/
  //    (extraer.js comprueba que la fuente coincide con ellos y se detiene si no).
  const extraido = extraer({ ruta, $, raiz: RAIZ, llamada, fallo });

  // 1. Traducciones, en el orden de static-i18n: primero los atributos, después los contenidos.
  $('[data-attr-t]').each((_, el) => {
    for (const [k, v] of Object.entries(el.attribs)) {
      if (!v || k === 'data-attr-t' || k === 'data-t' || !k.endsWith('-t')) continue;
      $(el).attr(k.slice(0, -2), marca(v));
      $(el).removeAttr(k);
    }
    $(el).removeAttr('data-attr-t');
  });
  $('[data-t]').each((_, el) => {
    const clave = $(el).attr('data-t') || $(el).text();
    if (!clave) return;
    $(el).removeAttr('data-t');
    $(el).text(marca(clave));
  });

  // 2. Rutas de los recursos: relativas con el prefijo de la página; las absolutas de producción, también.
  const conPrefijo = (src) => {
    if (src.startsWith(PRODUCCION)) return `${M.P}${M.FIN}${src.slice(PRODUCCION.length)}`;
    if (src[0] === '/' || ABSOLUTA.test(src) || src.startsWith(M.T)) return src;
    return `${M.P}${M.FIN}${src}`;
  };
  for (const [sel, a] of [['audio[src]', 'src'], ['img[src]', 'src'], ['link[href]', 'href'], ['script[src]', 'src'], ['source[src]', 'src'], ['video[src]', 'src']]) {
    $(sel).each((_, el) => { $(el).attr(a, conPrefijo($(el).attr(a))); });
  }
  $('[style]').each((_, el) => {
    const estilo = $(el).attr('style');
    $(el).attr('style', estilo.replace(/url\( *['"`]?(.+?)['"`]? *\)/gmi, (todo, src) => (
      src[0] === '/' || ABSOLUTA.test(src) ? todo : `url('${M.P}${M.FIN}${src}')`)));
  });

  // 3. El <head>: cada pieza a su sitio; lo que no se reconoce detiene la conversión.
  const meta = {};
  const extrasMeta = [];
  const extrasRecursos = [];
  const estilos = [];
  const jsonld = [];
  let precios = false;
  let ogTipo = 'website';
  const article = {};
  const clave = (v) => { const m = v.match(new RegExp(`^${M.T}(\\d+)${M.FIN}$`)); return m ? claves[Number(m[1])] : fallo(`se esperaba una traducción: ${v}`); };
  $('head').children().each((_, el) => {
    const $el = $(el);
    const tag = el.tagName;
    const name = $el.attr('name');
    const prop = $el.attr('property');
    const rel = $el.attr('rel');
    if (tag === 'script' && $el.attr('type') === 'application/ld+json') { jsonld.push(JSON.parse($el.html())); return; }
    if (tag === 'script') {
      const src = $el.attr('src') || '';
      if (src.startsWith('https://www.googletagmanager.com/') || src.startsWith('https://analytics.ahrefs.com/') || /gtag\('config'/.test($el.html())) return;
      fallo(`script desconocido en el <head>: ${$.html(el).slice(0, 80)}`);
    }
    if (tag === 'meta') {
      if ($el.attr('charset') || name === 'viewport' || name === 'robots' || name === 'twitter:card' || name === 'twitter:image'
        || ['og:url', 'og:image', 'og:site_name'].includes(prop)) return;
      if (name === 'description') { meta.descripcion = clave($el.attr('content')); return; }
      if (prop === 'og:title') { meta.ogTitulo = clave($el.attr('content')); return; }
      if (prop === 'og:description') { meta.ogDescripcion = clave($el.attr('content')); return; }
      if (name === 'twitter:title') { meta.twitterTitulo = clave($el.attr('content')); return; }
      if (name === 'twitter:description') { meta.twitterDescripcion = clave($el.attr('content')); return; }
      if (prop === 'og:type') { ogTipo = $el.attr('content'); return; }
      if (prop?.startsWith('article:')) { article[prop.slice(8)] = $el.attr('content'); return; }
      if (name) { extrasMeta.push($.html(el)); return; }
    }
    if (tag === 'title') { meta.titulo = clave($el.text()); return; }
    if (tag === 'link') {
      if (['canonical', 'alternate', 'icon'].includes(rel)) return;
      if (rel === 'stylesheet' && /(^|)(fonts\/outlined\.css|style\.css(\?.*)?)$/.test($el.attr('href'))) return;
      if (rel === 'preload') { extrasRecursos.push($.html(el)); return; }
    }
    if (tag === 'style') {
      if ($el.attr('id') === 'regional-pricing-hide') { precios = true; return; }
      estilos.push($.html(el));
      return;
    }
    fallo(`elemento desconocido en el <head>: ${$.html(el).slice(0, 100)}`);
  });
  for (const k of ['titulo', 'descripcion', 'ogTitulo', 'ogDescripcion', 'twitterTitulo', 'twitterDescripcion']) {
    if (!meta[k]) fallo(`falta ${k} en el <head>`);
  }

  // 4. Cabecera y pie: solo los datos que cambian por página (sitio/cabecera.js y sitio/pie.js los pintan).
  const $header = $('body > header.pricing-header');
  const $footer = $('body > footer.footer');
  if ($header.length !== 1 || $footer.length !== 1) fallo('se espera un header.pricing-header y un footer.footer hijos del <body>');
  const hrefActiva = $header.find('.nav-links > a.active').attr('href') || '';
  const activa = ACTIVA[hrefActiva.replace(/^\.\.\//, '')] || null;
  const urlBoton = ($header.find('.nav-links > a.btn-primary').attr('href') || fallo('sin botón en la cabecera')).replace(/&amp;/g, '&');
  const pieConServicios = $footer.find('a[href^="https://integrationnode.com/services/"]').length > 0;

  // 5. El cuerpo (entre cabecera y pie) y lo que va tras el pie (sin los scripts del sitio, que van al <head>).
  const nodos = $('body').contents().toArray();
  const iH = nodos.indexOf($header[0]);
  const iF = nodos.indexOf($footer[0]);
  let cuerpo = nodos.slice(iH + 1, iF).map((n) => $.html(n)).join('');
  const scripts = [];
  const final = [];
  for (const n of nodos.slice(iF + 1)) {
    if (n.type === 'script' || n.tagName === 'script') {
      const src = $(n).attr('src');
      if (src) {
        const sinPrefijo = src.replace(new RegExp(`^${M.P}${M.FIN}`), '');
        if (ABSOLUTA.test(sinPrefijo) || sinPrefijo.startsWith('/')) fallo(`script externo inesperado tras el pie: ${src}`);
        scripts.push(sinPrefijo);
        continue;
      }
      if ($(n).html().includes('lang-dropdown')) { final.push(`${M.I}${M.FIN}`); continue; }
    }
    // El comentario que acompaña a un script del sitio se va con él.
    if (n.type === 'comment' && /Regional Pricing|Menú de la cabecera|Demo Carousel|Social Proof|Language Switcher/.test(n.data)) continue;
    final.push($.html(n));
  }
  if (!final.some((s) => s.includes(M.I))) fallo('sin el script del selector de idioma');
  const conMain = /<main[\s>]/.test(cuerpo);
  if (!conMain) cuerpo = `\n    <main>${cuerpo.replace(/\s+$/, '')}\n    </main>\n`;

  // 6. Lo que ahora sale de datos/ se quita de los bloques en inglés (sin copias muertas, research R15).
  const jsonldFinal = extraido.jsonld(jsonld);

  // 7. Escribir el módulo.
  const comoPlantilla = (s) => escaparPlantilla(s)
    .replace(new RegExp(`${M.T}(\\d+)${M.FIN}`, 'g'), (_, i) => `\${t(${JSON.stringify(claves[Number(i)])})}`)
    .replace(new RegExp(`${M.P}${M.FIN}`, 'g'), '${p}')
    .replace(new RegExp(`${M.I}${M.FIN}`, 'g'), '${idiomaScript()}')
    .replace(new RegExp(`${M.X}(\\d+)${M.FIN}`, 'g'), (_, i) => `\${${llamadas[Number(i)]}}`);
  const restos = (s) => { if (/[]/.test(s)) fallo('quedó un marcador sin sustituir'); return s; };
  const funcion = (nombre, s) => (s.trim()
    ? `export const ${nombre} = (ctx) => {\n  const { t } = ctx;\n  const p = prefijo(ctx);\n  return html\`${restos(comoPlantilla(s))}\`;\n};\n`
    : '');
  const fijo = (nombre, s) => (s ? `export const ${nombre} = raw(\`${restos(escaparPlantilla(s))}\`);\n` : '');
  const sube = '../'.repeat(ruta.split('/').length);
  const [prioridad, frecuencia] = SITEMAP[ruta] || fallo('sin prioridad ni frecuencia de sitemap');

  const js = `// Generado por herramientas/migrar/convertir.js desde src/${ruta} (spec 122). Mientras exista src/, se
// cambia la fuente y se vuelve a convertir; después, se edita aquí.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '${sube}sitio/prefijo.js';
import { idiomaScript } from '${sube}sitio/idioma.js';
${extraido.imports.map((i) => `${i.replace("from '../sitio/", `from '${sube}sitio/`)}\n`).join('')}
export const ruta = ${JSON.stringify(ruta)};
export const prioridad = ${JSON.stringify(prioridad)};
export const frecuencia = ${JSON.stringify(frecuencia)};
export const activa = ${JSON.stringify(activa)};
export const urlBoton = ${JSON.stringify(urlBoton)};
export const pieConServicios = ${pieConServicios};
export const precios = ${precios};
export const ogTipo = ${JSON.stringify(ogTipo)};
${Object.keys(article).length ? `export const article = ${JSON.stringify(article, null, 2)};\n` : ''}export const scripts = ${JSON.stringify(scripts)};
${extraido.comunes.length ? `export const comunes = ${JSON.stringify(extraido.comunes)};\n` : ''}${extraido.extra}
export const meta = (t) => ({
${Object.entries(meta).map(([k, v]) => `  ${k}: t(${JSON.stringify(v)}),`).join('\n')}
});

${fijo('extrasMeta', extrasMeta.map((s) => `\n    ${s}`).join(''))}${extrasRecursos.length ? funcion('extrasRecursos', extrasRecursos.map((s) => `\n    ${s}`).join('')) : ''}${fijo('estilo', estilos.map((s) => `\n    ${s}`).join(''))}
export const jsonld = ${JSON.stringify(jsonldFinal, null, 2)};

${funcion('cuerpo', cuerpo)}
${funcion('final', final.join(''))}`;
  return js;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const rutas = process.argv.slice(2).length ? process.argv.slice(2) : listar(join(RAIZ, 'src')).filter((f) => f.endsWith('.html'));
  for (const ruta of rutas) {
    const destino = join(RAIZ, 'paginas', ruta.replace(/\.html$/, '.js'));
    mkdirSync(dirname(destino), { recursive: true });
    writeFileSync(destino, convertir(ruta));
    console.log(`[convertir] src/${ruta} → ${relative(RAIZ, destino)}`);
  }
}
