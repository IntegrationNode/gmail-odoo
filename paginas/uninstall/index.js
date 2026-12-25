// La encuesta de desinstalación (uninstall/index.html) con el sistema de diseño (spec 123, research R9): la abre la
// extensión al desinstalarse, con el idioma y el contexto en el fragmento (#l=…&a=…). Una sola página en inglés; los
// textos de los 7 idiomas (datos/encuesta.json, los de la spec 034 sin cambios) viajan dentro de la página y
// uninstall/encuesta.js los aplica, valida con interaccion.js y envía al Google Form. Sin GA4 ni Ahrefs: la página
// recibe el identificador anónimo del usuario. Solo el motivo es obligatorio («What could we improve?» es opcional
// desde la spec 140 de la extensión).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { html, raw } from '@integrationnode/ui/html';
import { formulario, paginaEncuesta, pieMinimo } from '@integrationnode/ui/piezas';
import { cabeceraGmail } from '../../sitio/marco.js';

export const ruta = 'uninstall/index.html';
export const sistema = true;
export const idiomas = ['en'];
export const indexar = false;
export const medicion = false;
// Sin JavaScript el formulario no puede enviar: se oculta y queda el enlace al de Google (spec 123).
export const cabecera = '<noscript><style>#survey, .formulario__intro { display: none; }</style></noscript>';
export const scripts = ['uninstall/encuesta.js'];
export const comunes = ['datos/encuesta.json', 'uninstall/encuesta.js'];

// El formulario de Google para quien no tiene JavaScript (el mismo de la spec 034).
const FORMULARIO_GOOGLE = 'https://docs.google.com/forms/d/e/1FAIpQLSfRhLcliEjGmyu1XCWht0AqP-7ykj7nONW_CVpNm6DV-SRK9Q/viewform';

const leer = (ctx) => JSON.parse(readFileSync(join(ctx.config.raiz, 'datos', 'encuesta.json'), 'utf8'));

export function meta(t, ctx) {
  return { titulo: leer(ctx).textos.en.title, robots: 'noindex, nofollow' };
}

export function cuerpo(ctx) {
  const { t } = ctx;
  const datos = leer(ctx);
  const E = datos.textos.en;
  const encuesta = formulario({
    id: 'survey', variante: 'encuesta', intro: E.intro,
    campos: [
      {
        tipo: 'casillas', id: 'reasons', nombre: 'reason', etiqueta: E.why, obligatorio: true, textoObligatoria: E.required,
        error: E.errReason, opciones: datos.motivos.map((m) => ({ valor: m.valor, texto: E.reasons[m.clave] })),
        otro: { valor: datos.otro, texto: E.other, id: 'reason-other-text', nombre: 'reason-other', etiqueta: E.otherAria, error: E.errOther, maxlength: 500 },
      },
      // Opcional desde la spec 140 de la extensión: sin asterisco, sin error y, si va vacío, no se envía.
      { tipo: 'area', id: 'improve', nombre: 'improve', etiqueta: E.improve, maxlength: 2000 },
      // Solo se preguntan si no llegan de la extensión: encuesta.js los enseña (spec 034, FR-007).
      { tipo: 'texto', id: 'odoo-version', nombre: 'odoo-version', etiqueta: E.odooVersion, placeholder: E.odooPlaceholder, maxlength: 40, corto: true, oculto: true, autocompletar: 'off' },
      { tipo: 'pildoras', id: 'usage', nombre: 'usage', etiqueta: E.usage, opciones: datos.uso.map((valor, i) => ({ valor, texto: E.usageOptions[i] })), oculto: true },
    ],
    enviar: { texto: E.send, enviando: E.sending },
    errorRed: E.netError,
    gracias: E.thanks,
  });
  // El diccionario, para encuesta.js: `<` escapado para que ningún texto cierre el <script>.
  const json = raw(JSON.stringify(datos).replace(/</g, '\\u003c'));
  // La barra y el pie se quedan en inglés aunque encuesta.js cambie el idioma del <html>: lang="en" en los dos.
  const enIngles = (h, etiqueta) => raw(String(h).replace(`<${etiqueta} `, `<${etiqueta} lang="en" `));
  return html`${enIngles(cabeceraGmail(ctx, { producto: false }), 'header')}
${paginaEncuesta({
    titulo: E.heading, aviso: E.reloadNote,
    formulario: html`<noscript><p class="formulario__nota">JavaScript is off — <a href="${FORMULARIO_GOOGLE}">you can answer the survey here</a>.</p></noscript>
${encuesta}`,
  })}
${enIngles(pieMinimo({
    marca: t('nav.brandHome'), legal: `${t('footer.notAffiliated')} ${t('footer.odooTrademark')}`,
    enlaces: [{ texto: t('footer.privacy'), href: ctx.enlace('privacy.html') }], copia: t('footer.copyright'),
  }), 'footer')}
<script type="application/json" id="encuesta-datos">${json}</script>`;
}
