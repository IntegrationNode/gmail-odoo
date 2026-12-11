// Reseñas de la portada desde datos/resenas.json (spec 122, research R15): las tarjetas y su JSON-LD. El JSON-LD
// lleva los textos en inglés en todas las páginas salvo la francesa, que lleva los suyos (como hasta ahora).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { html } from '@integrationnode/ui/html';
import { texto } from './jsonld.js';

export const leerResenas = (raiz) => JSON.parse(readFileSync(join(raiz, 'datos', 'resenas.json'), 'utf8'));
const ID_APP = 'https://integrationnode.com/gmail-odoo/#software';

const estrellas = (n) => Array.from({ length: n }, () => html`
                        <span class="material-symbols-outlined">star</span>`);

export function resenas(ctx) {
  const { t } = ctx;
  return leerResenas(ctx.config.raiz).resenas.map((r) => {
    const k = `testimonials.items.${r.clave}`;
    return html`
                <figure class="testimonial-card">
                    <div class="testimonial-rating" aria-label="${r.valoracion} out of 5 stars">${estrellas(r.valoracion)}
                    </div>
                    <blockquote class="testimonial-quote">
                        <p>${t(`${k}.quote`)}</p>
                    </blockquote>
                    <button class="testimonial-readmore" type="button" aria-expanded="false" hidden>
                        <span class="readmore-more">${t('testimonials.readMore')}</span>
                        <span class="readmore-less">${t('testimonials.readLess')}</span>
                    </button>
                    <figcaption class="testimonial-meta">
                        <span class="testimonial-author">${t(`${k}.author`)}</span>
                        <span class="testimonial-source">
                            <span class="material-symbols-outlined">verified</span>
                            <span>${t(`${k}.source`)}</span>
                        </span>
                        <time class="testimonial-date">${t(`${k}.date`)}</time>
                    </figcaption>
                </figure>`;
  });
}

// Pone aggregateRating y review en el nodo de la aplicación del @graph (después de schemas/<idioma>/).
export function conResenas(ctx, bloques) {
  const { tienda = {}, resenas: lista } = leerResenas(ctx.config.raiz);
  const idioma = ctx.idioma === 'fr' ? 'fr' : 'en';
  const media = lista.reduce((s, r) => s + r.valoracion, 0) / (lista.length || 1);
  for (const b of bloques) {
    const app = (b['@graph'] || [b]).find((n) => n['@id'] === ID_APP);
    if (!app) continue;
    app.aggregateRating = {
      '@type': 'AggregateRating', ratingValue: tienda.ratingValue ?? String(+media.toFixed(1)), bestRating: '5', worstRating: '1',
      ratingCount: tienda.ratingCount ?? String(lista.length), reviewCount: String(lista.length),
    };
    app.review = lista.map((r) => ({
      '@type': 'Review',
      reviewRating: { '@type': 'Rating', ratingValue: String(r.valoracion), bestRating: '5', worstRating: '1' },
      author: { '@type': 'Person', name: r.autor },
      datePublished: r.fecha,
      reviewBody: texto(ctx, `testimonials.items.${r.clave}.quote`, idioma),
      publisher: { '@type': 'Organization', name: 'Chrome Web Store' },
    }));
    return bloques;
  }
  throw new Error(`[resenas] ${ctx.ruta} [${ctx.idioma}]: no hay nodo ${ID_APP} en el JSON-LD`);
}

// Para la pieza `resenas` del sistema (spec 123): las citas con sus textos de hoy. Con `portada`, solo las elegidas
// para la portada (datos/resenas.json, `portada`), en ese orden.
export function citas(ctx, { portada = false } = {}) {
  const { t } = ctx;
  const datos = leerResenas(ctx.config.raiz);
  const lista = portada && datos.portada ? datos.portada.map((c) => datos.resenas.find((r) => r.clave === c)).filter(Boolean) : datos.resenas;
  return lista.map((r) => {
    const k = `testimonials.items.${r.clave}`;
    return { texto: t(`${k}.quote`), autor: t(`${k}.author`), fecha: t(`${k}.date`) };
  });
}
