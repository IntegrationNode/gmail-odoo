// Preguntas frecuentes desde datos/preguntas-*.json (spec 122, research R15): las tarjetas visibles y, donde la
// página lo pide, su FAQPage con los mismos textos (las directrices de Google piden que coincidan).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { html } from '@integrationnode/ui/html';
import { texto } from './jsonld.js';

export const leerPreguntas = (raiz, nombre) => JSON.parse(readFileSync(join(raiz, 'datos', `preguntas-${nombre}.json`), 'utf8'));

// Team: cada pregunta en su .team-faq__item.
export function preguntasTeam(ctx) {
  const { t } = ctx;
  return leerPreguntas(ctx.config.raiz, 'team').preguntas.map((p) => html`
                <div class="team-faq__item"><h3>${t(p.q)}</h3><p>${t(p.a)}</p></div>`);
}

// Artículo: <h3> y <p> seguidos, dentro del texto.
export function preguntasArticulo(ctx, nombre) {
  const { t } = ctx;
  return leerPreguntas(ctx.config.raiz, nombre).preguntas.map((p) => html`
                <h3>${t(p.q)}</h3>
                <p>${t(p.a)}</p>`);
}

// El FAQPage de la página, en su idioma, en lugar del que hubiera (después de schemas/<idioma>/).
export function conFaqPage(ctx, bloques, nombre) {
  const t = (clave) => texto(ctx, clave);
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${ctx.url}#faq`,
    mainEntity: leerPreguntas(ctx.config.raiz, nombre).preguntas.map((p) => ({
      '@type': 'Question', name: t(p.q), acceptedAnswer: { '@type': 'Answer', text: t(p.a) },
    })),
  };
  return [...bloques.filter((b) => b['@type'] !== 'FAQPage'), faq];
}

// Para la pieza `preguntas` del sistema (spec 123): [[pregunta, respuesta]] con los textos de hoy.
export function itemsPreguntas(ctx, nombre) {
  const { t } = ctx;
  return leerPreguntas(ctx.config.raiz, nombre).preguntas.map((p) => [t(p.q), t(p.a)]);
}
