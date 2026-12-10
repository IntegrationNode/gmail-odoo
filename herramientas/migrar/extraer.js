// Reseñas y preguntas desde datos/ (spec 122, US2, research R15). Donde la fuente tiene las tarjetas, el conversor
// escribe la llamada a su pieza de sitio/; volver a convertir no deshace datos/. Si las tarjetas de la fuente no
// coinciden con datos/ (alguien añadió una en src/), se detiene y dice cuál: el cambio se pasa a datos/ a mano.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const leer = (raiz, f) => JSON.parse(readFileSync(join(raiz, 'datos', f), 'utf8'));
const ID_APP = 'https://integrationnode.com/gmail-odoo/#software';

// Quita una lista de hermanos consecutivos (con los espacios entre ellos) y deja en su sitio un texto.
function sustituir($, elementos, texto, fallo) {
  const [primero, ...resto] = elementos;
  for (const el of resto) {
    const antes = el.prev;
    if (antes && antes.type === 'text' && !antes.data.trim()) $(antes).remove();
    else if (antes && !elementos.includes(antes)) fallo('las tarjetas no van seguidas');
    $(el).remove();
  }
  $(primero).replaceWith(texto);
}

const PAGINAS = {
  'index.html'({ $, raiz, llamada, fallo }) {
    const datos = leer(raiz, 'resenas.json').resenas;
    const tarjetas = $('.testimonials-grid > figure.testimonial-card').toArray();
    const vistas = tarjetas.map((el) => ({
      clave: ($(el).find('[data-t$=".quote"]').attr('data-t') || '').replace(/^testimonials\.items\.|\.quote$/g, ''),
      estrellas: $(el).find('.testimonial-rating .material-symbols-outlined').length,
      aria: $(el).find('.testimonial-rating').attr('aria-label'),
    }));
    const esperadas = datos.map((r) => ({ clave: r.clave, estrellas: r.valoracion, aria: `${r.valoracion} out of 5 stars` }));
    if (JSON.stringify(vistas) !== JSON.stringify(esperadas)) {
      fallo(`las reseñas de src/index.html no coinciden con datos/resenas.json:\n  fuente: ${vistas.map((v) => v.clave).join(', ')}\n  datos:  ${datos.map((r) => r.clave).join(', ')}`);
    }
    sustituir($, tarjetas, llamada('resenas(ctx)'), fallo);
    return {
      imports: ["import { resenas, conResenas } from '../sitio/resenas.js';"],
      comunes: ['datos/resenas.json'],
      extra: 'export const jsonldDatos = conResenas;\n',
      jsonld: (bloques) => bloques.map((b) => {
        const app = (b['@graph'] || []).find((n) => n['@id'] === ID_APP);
        if (app) {
          if (!app.review || !app.aggregateRating) fallo('el JSON-LD de la portada no tiene review ni aggregateRating');
          delete app.review;
          delete app.aggregateRating;
        }
        return b;
      }),
    };
  },

  'team.html'({ $, raiz, llamada, fallo }) {
    const datos = leer(raiz, 'preguntas-team.json').preguntas;
    const items = $('.team-faq > .team-faq__item').toArray();
    const vistas = items.map((el) => ({ q: $(el).find('h3').attr('data-t'), a: $(el).find('p').attr('data-t') }));
    if (JSON.stringify(vistas) !== JSON.stringify(datos)) fallo('las preguntas de src/team.html no coinciden con datos/preguntas-team.json');
    sustituir($, items, llamada('preguntasTeam(ctx)'), fallo);
    return {
      imports: ["import { preguntasTeam } from '../sitio/preguntas.js';"],
      comunes: ['datos/preguntas-team.json'],
      extra: '',
      jsonld: (b) => b,
    };
  },

  'blog/manage-odoo-contacts.html'({ $, raiz, llamada, fallo }) {
    const datos = leer(raiz, 'preguntas-contactos.json').preguntas;
    const elementos = datos.flatMap(({ q, a }) => {
      const h = $(`h3[data-t="${q}"]`);
      const p = $(`p[data-t="${a}"]`);
      if (h.length !== 1 || p.length !== 1) fallo(`la pregunta ${q} de datos/preguntas-contactos.json no está en la fuente`);
      return [h[0], p[0]];
    });
    const sobran = $('[data-t^="blogManageContacts.faq.q"], [data-t^="blogManageContacts.faq.a"]').toArray().filter((el) => !elementos.includes(el));
    if (sobran.length) fallo(`la fuente tiene preguntas que no están en datos/preguntas-contactos.json: ${sobran.map((el) => $(el).attr('data-t')).join(', ')}`);
    sustituir($, elementos, llamada("preguntasArticulo(ctx, 'contactos')"), fallo);
    return {
      imports: ["import { preguntasArticulo, conFaqPage } from '../sitio/preguntas.js';"],
      comunes: ['datos/preguntas-contactos.json'],
      extra: "export const jsonldDatos = (ctx, bloques) => conFaqPage(ctx, bloques, 'contactos');\n",
      jsonld: (bloques) => {
        if (!bloques.some((b) => b['@type'] === 'FAQPage')) fallo('el artículo no tiene FAQPage');
        return bloques.filter((b) => b['@type'] !== 'FAQPage');
      },
    };
  },
};

export function extraer({ ruta, $, raiz, llamada, fallo }) {
  const pagina = PAGINAS[ruta];
  if (pagina) return pagina({ $, raiz, llamada, fallo });
  if ($('.testimonial-card, .team-faq__item').length) {
    fallo('tiene reseñas o preguntas de Team y el conversor no sabe sacarlas a datos/');
  }
  return { imports: [], comunes: [], extra: '', jsonld: (b) => b };
}
