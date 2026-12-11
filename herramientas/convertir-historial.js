// Conversor de un solo uso (spec 123, research R6): saca `datos/historial.json` del `paginas/changelog.js` de la 122,
// el que pintaba el historial como 1341 líneas de HTML. Tras cada rebase sobre `main`, si trajo una versión nueva, se
// vuelve a pasar sobre el changelog.js de `main` (`git show main:paginas/changelog.js > /tmp/x.js`). Se borra al
// publicar, cuando la skill `release` ya escribe la versión directamente en el JSON.
// Uso: node herramientas/convertir-historial.js [paginas/changelog.js] > datos/historial.json
import { readFileSync } from 'node:fs';

const CLAVE = /\$\{t\("changelogPage\.([^"]+)"\)\}/;
const claveDe = (s) => (s.match(CLAVE) || [])[1];

/** Separa los <li> de primer nivel de una lista, con sus sublistas dentro. */
function itemsDe(ul) {
  const items = [];
  let prof = 0; let ini = -1;
  for (const m of ul.matchAll(/<(\/?)(li|ul)\b[^>]*>/g)) {
    const [, cierra, tag] = m;
    if (tag === 'ul') { prof += cierra ? -1 : 1; continue; }
    if (!cierra && prof === 0 && ini < 0) ini = m.index + m[0].length;
    else if (cierra && prof === 0 && ini >= 0) { items.push(ul.slice(ini, m.index)); ini = -1; }
  }
  return items;
}

function cambio(li, prefijo) {
  const sub = li.match(/<ul>([\s\S]*)<\/ul>/);
  const sinSub = sub ? li.slice(0, sub.index) : li;
  const fuerte = sinSub.match(/<strong>([\s\S]*?)<\/strong>/);
  const resto = fuerte ? sinSub.slice(fuerte.index + fuerte[0].length) : sinSub;
  const quitar = (k) => {
    if (!k) return k;
    if (!k.startsWith(`${prefijo}.`)) throw new Error(`La clave ${k} no es de ${prefijo}`);
    return k.slice(prefijo.length + 1);
  };
  const c = {};
  if (fuerte) c.nombre = quitar(claveDe(fuerte[1]));
  const desc = claveDe(resto);
  if (desc) c.descripcion = quitar(desc);
  if (/class="badge-new"/.test(sinSub)) c.plus = true;
  if (sub) c.sub = itemsDe(sub[1]).map((x) => cambio(x, prefijo));
  if (!c.nombre && !c.descripcion) throw new Error(`Cambio sin textos: ${li.trim().slice(0, 120)}`);
  return c;
}

export function convertir(fuente) {
  const bloques = fuente.split('<div class="release">').slice(1);
  return bloques.map((b) => {
    const version = b.match(/changelogPage\.version"\)\}<\/span>\s*([\d.]+)/)[1];
    const fecha = b.match(/<div class="release-date">([^<]+)<\/div>/)[1].trim();
    const claves = [...b.matchAll(/changelogPage\.(v\d{4})\./g)].map((m) => m[1]);
    const clave = claves[0];
    if (claves.some((k) => k !== clave)) throw new Error(`La versión ${version} mezcla claves: ${[...new Set(claves)]}`);
    if (version.split('.').length !== 4) throw new Error(`Versión sin cuatro números: ${version}`);
    const secciones = [...b.matchAll(/<h3>[\s\S]*?changelogPage\.sections\.(\w+)[\s\S]*?<\/h3>\s*<ul>/g)].map((m) => {
      const ini = m.index + m[0].length;
      let prof = 1; let i = ini;
      for (const t of b.slice(ini).matchAll(/<(\/?)ul\b[^>]*>/g)) { prof += t[1] ? -1 : 1; if (!prof) { i = ini + t.index; break; } }
      return { tipo: m[1], cambios: itemsDe(b.slice(ini, i)).map((li) => cambio(li, clave)) };
    });
    const v = { version, fecha, clave, secciones };
    const aviso = b.match(/<div class="subscription-notice">([\s\S]*?)<\/div>/);
    if (aviso) {
      const [titulo, texto] = [...aviso[1].matchAll(/changelogPage\.([\w.]+)/g)].map((m) => m[1]);
      v.aviso = { titulo, texto };
    }
    return v;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const fuente = readFileSync(process.argv[2] || 'paginas/changelog.js', 'utf8');
  process.stdout.write(`${JSON.stringify(convertir(fuente), null, 2)}\n`);
}
