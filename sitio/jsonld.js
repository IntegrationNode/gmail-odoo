// JSON-LD de una página (research R12, R15): los bloques en inglés de la página; por idioma, sustituidos con
// schemas/<idioma>/<ruta>.json como hacía patch-schemas.js (por @graph o por @type); y encima, en todos los
// idiomas, lo que la página genera desde datos/ (reseñas, preguntas).
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const copia = (o) => JSON.parse(JSON.stringify(o));

export function schemasDe(raiz, idioma, ruta) {
  const f = join(raiz, 'schemas', idioma, ruta.replace(/\.html$/, '.json'));
  if (!existsSync(f)) return [];
  const s = JSON.parse(readFileSync(f, 'utf8'));
  return Array.isArray(s) ? s : [s];
}

export function bloquesJsonLd(ctx, mod) {
  const bloques = (mod.jsonld || []).map(copia);
  const schemas = schemasDe(ctx.config.raiz, ctx.idioma, ctx.ruta);
  const grafo = schemas.find((s) => s['@graph']);
  const porTipo = Object.fromEntries(schemas.filter((s) => !s['@graph'] && s['@type']).map((s) => [s['@type'], s]));
  const traducidos = bloques.map((b) => (b['@graph'] && grafo ? copia(grafo) : porTipo[b['@type']] ? copia(porTipo[b['@type']]) : b));
  return mod.jsonldDatos ? mod.jsonldDatos(ctx, traducidos) : traducidos;
}
