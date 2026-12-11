// El blog (blog.html) con el sistema de diseño (spec 123): «LecturaBlogB» de la spec 121, el último artículo destacado
// con su captura y los demás en lista, con los textos de hoy (`blog.*`).
import { html } from '@integrationnode/ui/html';
import { lecturaIndice } from '@integrationnode/ui/piezas';
import { cabeceraGmail, pieGmail, tienda } from '../sitio/marco.js';
import { metaDe } from '../sitio/cabecera-head.js';

export const ruta = 'blog.html';
export const sistema = true;
export const prioridad = '0.7';
export const frecuencia = 'weekly';
export const ogTipo = 'website';
export const jsonld = [];
const UTM = { source: 'blog', medium: 'content', campaign: 'blog_index' };

export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld }, {
    titulo: t('meta.blog.title'), descripcion: t('meta.blog.description'),
    ogTitulo: t('meta.blog.ogTitle'), ogDescripcion: t('meta.blog.ogDescription'),
    twitterTitulo: t('meta.blog.twitterTitle'), twitterDescripcion: t('meta.blog.twitterDescription'),
  });
}

// Del más reciente al más antiguo: la clave de sus textos en `blog.*` y su ruta.
const ARTICULOS = [['article3', 'blog/manage-odoo-contacts.html'], ['article2', 'blog/odoo-api-key-setup.html'], ['article1', 'blog/odoo-gmail-domain-configuration.html']];

export function cuerpo(ctx) {
  const { t, imagen } = ctx;
  const art = ([k, r]) => ({ titulo: t(`blog.${k}.title`), href: ctx.enlace(r), fecha: t(`blog.${k}.date`), entradilla: t(`blog.${k}.excerpt`) });
  return html`${cabeceraGmail(ctx, { activa: 'blog', utm: UTM, boton: 'navbar' })}
${lecturaIndice({
    titulo: t('blog.title'), subtitulo: t('blog.subtitle'), leer: t('blog.readMore'),
    destacado: { ...art(ARTICULOS[0]), imagen: imagen({ src: '18-contacts-liste.png', ancho: 560, alt: t('blogManageContacts.introImgAlt'), prioridad: true }) },
    articulos: ARTICULOS.slice(1).map(art),
    salida: { titulo: t('blog.cta.title'), texto: t('blog.cta.subtitle'), accion: { texto: t('blog.cta.button'), href: tienda(UTM, 'footer_cta') } },
  })}
${pieGmail(ctx)}`;
}
