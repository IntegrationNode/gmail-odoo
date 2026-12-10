// Diff de aceptación de la spec 122 (research R8, FR-008): lo publicado por static-i18n (leído de git) frente a
// la salida nueva de dist/. Compara el DOM normalizado (normalizar.js) y aplica solo las reglas de los cambios
// buscados, cada una con su comprobación en positivo. Sale con error si queda alguna diferencia.
//
//   npm run comparar [-- --ref <git-ref>] [--salida dist] [--solo <ruta>] [--informe <fichero>]
import { readFileSync, existsSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep, dirname, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import {
  leer, piezas, diferencias, buscar, attr, tieneClase, quitar, desenvolver, textoDe, esElemento, resolverUrl, recorrer,
} from './normalizar.js';

export const BASE = 'https://integrationnode.com/gmail-odoo/';
export const IDIOMAS = ['en', 'es', 'fr', 'de', 'it', 'pt', 'nl', 'pl'];
export const NOMBRES = {
  en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', it: 'Italiano', pt: 'Português', nl: 'Nederlands', pl: 'Polski',
};
const SITE_NAME = 'Odoo Integration for Gmail';
const OG_IMAGE = `${BASE}assets/og-image.png`;

export const huellaCss = (raiz) => createHash('sha1').update(readFileSync(join(raiz, 'style.css'))).digest('hex').slice(0, 8);
export const urlDe = (idioma, ruta) => `${BASE}${idioma === 'en' ? '' : `${idioma}/`}${ruta}`;
export const prefijoDe = (idioma, ruta) => '../'.repeat((idioma === 'en' ? 0 : 1) + ruta.split('/').length - 1);

// Página → { idioma, ruta } a partir de su fichero en la raíz publicada.
export function idiomaYRuta(fichero) {
  const [primero, ...resto] = fichero.split('/');
  return IDIOMAS.includes(primero) && primero !== 'en' && resto.length
    ? { idioma: primero, ruta: resto.join('/') } : { idioma: 'en', ruta: fichero };
}

const esScriptDelSitio = (n, url) => n.tagName === 'script' && attr(n, 'src') != null
  && resolverUrl(attr(n, 'src'), url).startsWith(BASE);
const esScriptIdioma = (n) => n.tagName === 'script' && attr(n, 'src') == null && attr(n, 'type') !== 'application/ld+json'
  && n.childNodes.some((x) => (x.value || '').includes('lang-dropdown'));
const head = (doc) => buscar(doc, (n) => n.tagName === 'head')[0];
const ponerTexto = (n, texto) => { n.childNodes = [{ nodeName: '#text', value: texto, parentNode: n }]; };

/**
 * Reglas de los cambios buscados. Cada una comprueba que el cambio está bien hecho en la salida nueva y
 * después lo neutraliza en los dos árboles para que el resto se compare tal cual. Devuelven los errores.
 */
export const REGLAS = {
  // FR-011: los 7 enlaces del selector en el HTML (la referencia los creaba con el script).
  menuIdiomas({ viejo, nuevo, idioma, ruta }) {
    const errores = [];
    const [mv] = buscar(viejo, (n) => tieneClase(n, 'lang-menu'));
    const mn = buscar(nuevo, (n) => tieneClase(n, 'lang-menu'));
    if (mn.length !== 1) return [`.lang-menu: ${mn.length} en la salida nueva (se espera 1)`];
    const enlaces = mn[0].childNodes.filter(esElemento);
    const esperados = IDIOMAS.filter((l) => l !== idioma);
    const vistos = enlaces.map((a) => `${a.tagName} ${attr(a, 'href')} ${attr(a, 'role')} ${attr(a, 'data-lang')} ${textoDe(a)}`);
    const deseados = esperados.map((l) => `a ${prefijoDe(idioma, ruta)}${l === 'en' ? '' : `${l}/`}${ruta} menuitem ${l} ${NOMBRES[l]}`);
    if (vistos.join('\n') !== deseados.join('\n')) {
      errores.push(`.lang-menu: enlaces distintos de los esperados:\n      ${vistos.join('\n      ')}\n    esperados:\n      ${deseados.join('\n      ')}`);
    }
    if (mv && mv.childNodes.some(esElemento)) errores.push('.lang-menu: la referencia ya tenía enlaces');
    mn[0].childNodes = [];
    if (mv) mv.childNodes = [];
    return errores;
  },

  // El script del idioma: uno solo, sin la parte que construye los enlaces y con apertura y cierre.
  scriptIdioma({ viejo, nuevo }) {
    const errores = [];
    const sv = buscar(viejo, esScriptIdioma);
    const sn = buscar(nuevo, esScriptIdioma);
    if (sn.length !== 1) errores.push(`script del idioma: ${sn.length} en la salida nueva (se espera 1)`);
    for (const s of sn) {
      const js = textoDe(s);
      if (/createElement\(\s*['"]a['"]\s*\)|LANGUAGES/.test(js)) errores.push('script del idioma: aún construye los enlaces');
      for (const [que, re] of [['abre y cierra', /aria-expanded/], ['alterna la clase open', /classList\.toggle\(\s*['"]open['"]\s*\)/],
        ['cierra al pulsar fuera', /document\.addEventListener\(\s*['"]click['"][\s\S]*contains\(\s*e\.target\s*\)/]]) {
        if (!re.test(js)) errores.push(`script del idioma: no ${que}`);
      }
    }
    sv.forEach(quitar); sn.forEach(quitar);
    return errores;
  },

  // FR-012: un único <main>; donde la referencia no lo tenía, envuelve lo que hay entre cabecera y pie.
  main({ viejo, nuevo }) {
    const mv = buscar(viejo, (n) => n.tagName === 'main');
    const mn = buscar(nuevo, (n) => n.tagName === 'main');
    if (mn.length !== 1) return [`<main>: ${mn.length} en la salida nueva (se espera 1)`];
    if (mv.length) return [];
    const errores = [];
    if (mn[0].attrs.length) errores.push('<main>: lleva atributos que la referencia no tenía');
    if (mn[0].parentNode.tagName !== 'body') errores.push('<main>: no cuelga del <body>');
    desenvolver(mn[0]);
    return errores;
  },

  // FR-013: los scripts externos del sitio, en el mismo orden entre ellos, con defer y en el <head>.
  scripts({ viejo, nuevo, url }) {
    const errores = [];
    const sv = buscar(viejo, (n) => esScriptDelSitio(n, url));
    const sn = buscar(nuevo, (n) => esScriptDelSitio(n, url));
    const lista = (ss) => ss.map((s) => resolverUrl(attr(s, 'src'), url));
    if (lista(sv).join(' ') !== lista(sn).join(' ')) {
      errores.push(`scripts: otro orden o lista\n      antes: ${lista(sv).join(' ')}\n      ahora: ${lista(sn).join(' ')}`);
    }
    const h = head(nuevo);
    for (const s of sn) {
      if (s.parentNode !== h) errores.push(`scripts: ${attr(s, 'src')} no está en el <head>`);
      if (attr(s, 'defer') == null) errores.push(`scripts: ${attr(s, 'src')} sin defer`);
    }
    sv.forEach(quitar); sn.forEach(quitar);
    return errores;
  },

  // FR-014: style.css con la huella de su contenido (la misma en todas las páginas).
  estilo({ viejo, nuevo, url, huella }) {
    const errores = [];
    const esEstilo = (n) => n.tagName === 'link' && /(^|\/)style\.css(\?|$)/.test(attr(n, 'href') || '');
    const en = buscar(nuevo, esEstilo);
    if (en.length !== 1) errores.push(`style.css: ${en.length} enlaces en la salida nueva`);
    for (const l of en) {
      const v = new URL(attr(l, 'href'), url).searchParams.get('v');
      if (v !== huella) errores.push(`style.css: ?v=${v}, se espera la huella ${huella}`);
    }
    for (const l of [...buscar(viejo, esEstilo), ...en]) {
      const a = l.attrs.find((x) => x.name === 'href');
      const u = new URL(a.value, url); u.search = ''; a.value = u.href;
    }
    return errores;
  },

  // FR-015b: la alternativa gana og:site_name y twitter:image, como las demás páginas.
  metasAlternativa({ viejo, nuevo, ruta }) {
    if (ruta !== 'odoo-gmail-plugin-alternative.html') return [];
    const errores = [];
    for (const [k, nombre, valor] of [['property', 'og:site_name', SITE_NAME], ['name', 'twitter:image', OG_IMAGE]]) {
      const es = (n) => n.tagName === 'meta' && attr(n, k) === nombre;
      const n = buscar(nuevo, es);
      if (n.length !== 1 || attr(n[0], 'content') !== valor) errores.push(`alternativa: falta <meta ${k}="${nombre}" content="${valor}">`);
      if (buscar(viejo, es).length) errores.push(`alternativa: la referencia ya tenía ${nombre}`);
      n.forEach(quitar);
    }
    return errores;
  },

  // FR-015c: espacio no separable antes de «·», en textos y atributos.
  punto({ viejo, nuevo }) {
    const errores = new Set();
    for (const [doc, esNuevo] of [[viejo, false], [nuevo, true]]) {
      for (const n of recorrer(doc)) {
        if (n.parentNode && ['script', 'style'].includes(n.parentNode.tagName)) continue;
        if (n.nodeName === '#text') {
          if (esNuevo && / ·/.test(n.value)) errores.add(`«·» con espacio normal: «${n.value.trim().slice(0, 60)}»`);
          n.value = n.value.replace(/ ·/g, ' ·');
        }
        for (const a of n.attrs || []) {
          if (esNuevo && / ·/.test(a.value)) errores.add(`«·» con espacio normal en ${a.name}: «${a.value.slice(0, 60)}»`);
          a.value = a.value.replace(/ ·/g, ' ·');
        }
      }
    }
    return [...errores];
  },

  // FR-015d: en inglés, las respuestas 2 a 5 del FAQPage del artículo de contactos pasan a ser las visibles.
  faqContactos({ viejo, nuevo, idioma, ruta }) {
    if (ruta !== 'blog/manage-odoo-contacts.html' || idioma !== 'en') return [];
    const errores = [];
    const faq = (doc) => {
      for (const s of buscar(doc, (n) => n.tagName === 'script' && attr(n, 'type') === 'application/ld+json')) {
        const json = JSON.parse(textoDe(s));
        const nodos = json['@graph'] || [json];
        const f = nodos.find((x) => x['@type'] === 'FAQPage');
        if (f) return { s, json, f };
      }
      return null;
    };
    const fv = faq(viejo);
    const fn = faq(nuevo);
    if (!fv || !fn) return ['artículo de contactos: falta el FAQPage'];
    const visibles = new Map();
    for (const h of buscar(nuevo, (n) => n.tagName === 'h3')) {
      const hermanos = h.parentNode.childNodes.filter(esElemento);
      const p = hermanos[hermanos.indexOf(h) + 1];
      if (p?.tagName === 'p') visibles.set(textoDe(h), textoDe(p));
    }
    fn.f.mainEntity.forEach((q, i) => {
      const visible = visibles.get(q.name);
      if (visible == null) errores.push(`FAQPage: la pregunta ${i + 1} no está visible`);
      else if (q.acceptedAnswer.text.replace(/\s+/g, ' ').trim() !== visible) errores.push(`FAQPage: la respuesta ${i + 1} no es la visible`);
      if (i >= 1 && i <= 4 && fv.f.mainEntity[i]) fv.f.mainEntity[i].acceptedAnswer.text = q.acceptedAnswer.text;
    });
    ponerTexto(fv.s, JSON.stringify(fv.json));
    return errores;
  },
};

/** compararPagina(htmlViejo, htmlNuevo, { idioma, ruta, huella, reglas = true }) → { errores, tramos } */
export function compararPagina(htmlViejo, htmlNuevo, { idioma, ruta, huella, reglas = true }) {
  const url = urlDe(idioma, ruta);
  const viejo = leer(htmlViejo);
  const nuevo = leer(htmlNuevo);
  const errores = [];
  if (reglas) {
    for (const [nombre, regla] of Object.entries(REGLAS)) {
      for (const e of regla({ viejo, nuevo, idioma, ruta, url, huella })) errores.push(`[${nombre}] ${e}`);
    }
  }
  return { errores, tramos: diferencias(piezas(viejo, url), piezas(nuevo, url)) };
}

// Sitemap: conjunto de entradas por loc (alternativas, prioridad como texto, frecuencia); lastmod aparte.
export function entradasSitemap(xml) {
  const m = new Map();
  for (const [, cuerpo] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = cuerpo.match(/<loc>([^<]*)<\/loc>/)?.[1]?.trim();
    const alt = [...cuerpo.matchAll(/hreflang="([^"]+)"\s+href="([^"]+)"/g)].map(([, l, h]) => `${l}=${h}`).sort().join(' ');
    m.set(loc, {
      alt,
      prioridad: cuerpo.match(/<priority>([^<]*)<\/priority>/)?.[1]?.trim() ?? null,
      frecuencia: cuerpo.match(/<changefreq>([^<]*)<\/changefreq>/)?.[1]?.trim() ?? null,
      lastmod: cuerpo.match(/<lastmod>([^<]*)<\/lastmod>/)?.[1]?.trim() ?? null,
    });
  }
  return m;
}

export function compararSitemap(xmlViejo, xmlNuevo) {
  const v = entradasSitemap(xmlViejo);
  const n = entradasSitemap(xmlNuevo);
  const errores = [];
  const lastmods = [];
  for (const loc of v.keys()) if (!n.has(loc)) errores.push(`falta ${loc}`);
  for (const [loc, e] of n) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.lastmod || '')) errores.push(`${loc}: sin lastmod válido (${e.lastmod})`);
    const a = v.get(loc);
    if (!a) { errores.push(`sobra ${loc}`); continue; }
    for (const k of ['alt', 'prioridad', 'frecuencia']) if (a[k] !== e[k]) errores.push(`${loc}: ${k} «${a[k]}» → «${e[k]}»`);
    if (a.lastmod !== e.lastmod) lastmods.push(`${loc}: ${a.lastmod} → ${e.lastmod}`);
  }
  return { errores, lastmods };
}

// Las páginas publicadas: todo .html de la raíz y de las carpetas de idioma, salvo uninstall/.
const esPagina = (f) => f.endsWith('.html') && !f.startsWith('uninstall/') && !f.startsWith('node_modules/')
  && (!f.includes('/') || IDIOMAS.includes(f.split('/')[0]) || f.startsWith('blog/'));
export const paginasDeRef = (raiz, ref) => execFileSync('git', ['ls-tree', '-r', '--name-only', ref], { cwd: raiz })
  .toString().split('\n').filter(esPagina);
function listar(dir, base = dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? listar(p, base) : [relative(base, p).split(sep).join('/')];
  });
}
export const deRef = (raiz, ref, f) => execFileSync('git', ['show', `${ref}:${f}`], { cwd: raiz, maxBuffer: 64 << 20 }).toString();

/** compararTodo({ raiz, ref, salida, reglas, solo }) → { paginas: [{ fichero, errores, tramos }], sitemap, huellas } */
export function compararTodo({ raiz, ref, salida = 'dist', reglas = true, solo = null, leerNuevo }) {
  const dist = resolve(raiz, salida);
  const viejas = paginasDeRef(raiz, ref);
  const nuevas = leerNuevo ? viejas : listar(dist).filter(esPagina);
  const todas = [...new Set([...viejas, ...nuevas])].sort().filter((f) => !solo || idiomaYRuta(f).ruta === solo);
  const huella = existsSync(join(raiz, 'style.css')) ? huellaCss(raiz) : null;
  const leer2 = leerNuevo || ((f) => readFileSync(join(dist, f), 'utf8'));
  const paginas = [];
  const huellas = new Set();
  for (const f of todas) {
    if (!viejas.includes(f)) { paginas.push({ fichero: f, errores: ['página que no estaba publicada'], tramos: [] }); continue; }
    if (!nuevas.includes(f)) { paginas.push({ fichero: f, errores: ['página que ya no se genera'], tramos: [] }); continue; }
    const nuevo = leer2(f);
    for (const [, v] of nuevo.matchAll(/style\.css\?v=([^"'&]+)/g)) huellas.add(v);
    paginas.push({ fichero: f, ...compararPagina(deRef(raiz, ref, f), nuevo, { ...idiomaYRuta(f), huella, reglas }) });
  }
  const smNuevo = leerNuevo ? leerNuevo('sitemap.xml') : readFileSync(join(dist, 'sitemap.xml'), 'utf8');
  const sitemap = solo ? { errores: [], lastmods: [] } : compararSitemap(deRef(raiz, ref, 'sitemap.xml'), smNuevo);
  if (reglas && !solo && huellas.size > 1) sitemap.errores.push(`style.css con ${huellas.size} huellas distintas: ${[...huellas].join(', ')}`);
  return { paginas, sitemap, huellas: [...huellas] };
}

export function informe({ paginas, sitemap }, { ref }) {
  const lineas = [`Diff de aceptación · referencia ${ref} · ${new Date().toISOString()}`, ''];
  let mal = 0;
  for (const p of paginas) {
    if (!p.errores.length && !p.tramos.length) { lineas.push(`ok  ${p.fichero}`); continue; }
    mal++;
    lineas.push(`MAL ${p.fichero}`);
    for (const e of p.errores) lineas.push(`    regla ${e}`);
    for (const t of p.tramos) lineas.push(`    en ${t.donde}`, ...t.lineas.map((l) => `      ${l}`));
  }
  lineas.push('', `sitemap.xml: ${sitemap.errores.length ? 'MAL' : 'ok'}`);
  for (const e of sitemap.errores) lineas.push(`    ${e}`);
  if (sitemap.lastmods.length) lineas.push(`  lastmod que cambian (informativo): ${sitemap.lastmods.length}`, ...sitemap.lastmods.map((l) => `    ${l}`));
  lineas.push('', `${paginas.length} páginas, ${mal} con diferencias fuera de las reglas; sitemap ${sitemap.errores.length ? 'con errores' : 'ok'}`);
  return { texto: lineas.join('\n'), ok: mal === 0 && !sitemap.errores.length };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const opcion = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : null; };
  const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
  const ref = opcion('ref') || execFileSync('git', ['merge-base', 'HEAD', 'main'], { cwd: raiz }).toString().trim();
  const resultado = compararTodo({ raiz, ref, salida: opcion('salida') || 'dist', solo: opcion('solo'), reglas: !args.includes('--sin-reglas') });
  const { texto, ok } = informe(resultado, { ref });
  if (opcion('informe')) writeFileSync(opcion('informe'), `${texto}\n`);
  console.log(texto.split('\n').filter((l) => !l.startsWith('ok  ')).join('\n'));
  process.exit(ok ? 0 : 1);
}
