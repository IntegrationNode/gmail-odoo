// Capa de contratos (spec 123, research R8): lo que no se ve en una captura y no puede cambiar al migrar una página:
// los eventos de medición con sus parámetros, el enlace de pago de Team, el contador de usuarios y la franja de la
// oferta, con ParityDeals, offers/v1.json y la medición simulados. Compara con lo grabado de main en
// test/inventario/contratos/ (`check:design -- inventario` lo graba, con ARNES_GRABAR).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect, abrir, AHORA } from './sitio.js';
import { REPO, urlDe } from './paginas.js';

const DIR = join(REPO, 'test', 'inventario', 'contratos');
const grabando = !!process.env.ARNES_GRABAR;
const solo = process.env.ARNES_SOLO;

// La oferta con todos sus idiomas (offers-web.js descarta una a la que le falte uno), en curso respecto al reloj fijo.
const dia = (d) => new Date(AHORA.getTime() + d * 864e5).toISOString().slice(0, 16);
const TEXTOS = {
  en: { label: 'Black Friday', title: 'Extra 25% off Plus yearly', body: 'On top of your price, for the first year.', banner: 'Extra 25% off your price on the yearly plan, for the first year' },
  es: { label: 'Black Friday', title: '25 % extra en Plus anual', body: 'Sobre tu precio, el primer año.', banner: '25 % extra sobre tu precio en el plan anual, el primer año' },
  fr: { label: 'Black Friday', title: '25 % de remise en plus sur Plus annuel', body: 'Sur votre prix, la première année.', banner: '25 % de remise en plus sur votre prix avec le plan annuel, la première année' },
  de: { label: 'Black Friday', title: 'Zusätzlich 25 % auf Plus jährlich', body: 'Auf Ihren Preis, im ersten Jahr.', banner: 'Zusätzlich 25 % auf Ihren Preis im Jahresplan, im ersten Jahr' },
  it: { label: 'Black Friday', title: '25% di sconto in più su Plus annuale', body: 'Sul tuo prezzo, per il primo anno.', banner: '25% di sconto in più sul tuo prezzo con il piano annuale, per il primo anno' },
  nl: { label: 'Black Friday', title: '25% extra korting op Plus jaarlijks', body: 'Op uw prijs, het eerste jaar.', banner: '25% extra korting op uw prijs bij het jaarplan, het eerste jaar' },
  pt_BR: { label: 'Black Friday', title: '25% a mais de desconto no Plus anual', body: 'Sobre o seu preço, no primeiro ano.', banner: '25% a mais de desconto sobre o seu preço no plano anual, no primeiro ano' },
};
export const OFERTA = { offers: [{ id: 'black-friday-2026', starts: dia(-1), ends: dia(5), audience: 'free', texts: TEXTOS }] };
export const PAIS = { discountPercentage: 40, country: 'Prueba', countryCode: 'XX', couponCode: 'PRUEBA40' };

const CASOS = [
  { nombre: 'portada-es-sin-descuento', ruta: 'index.html', idioma: 'es', contador: true },
  { nombre: 'portada-en-descuento-oferta', ruta: 'index.html', idioma: 'en', pais: true, oferta: true, clicFranja: true },
  { nombre: 'precios-es-sin-descuento', ruta: 'pricing.html', idioma: 'es' },
  { nombre: 'precios-en-descuento', ruta: 'pricing.html', idioma: 'en', pais: true },
  { nombre: 'precios-es-oferta', ruta: 'pricing.html', idioma: 'es', oferta: true, clicFranja: true },
  { nombre: 'precios-de-paritydeals-caido', ruta: 'pricing.html', idioma: 'de', caido: true },
  { nombre: 'precios-es-segunda-pagina-con-cache', ruta: 'index.html', luego: 'pricing.html', idioma: 'es', pais: true, oferta: true },
  { nombre: 'team-es-descuento', ruta: 'team.html', idioma: 'es', pais: true, clicTeam: true },
  { nombre: 'team-en-sin-descuento', ruta: 'team.html', idioma: 'en', clicTeam: true },
];

/** Las respuestas simuladas del caso, por delante de las del fixture (las rutas se prueban de la última a la primera). */
async function simular(context, caso) {
  await context.route('**/*', async (ruta) => {
    const url = new URL(ruta.request().url());
    if (url.hostname === 'api.paritydeals.com') {
      if (caso.caido) return ruta.fulfill({ status: 503, body: '' });
      return ruta.fulfill({ json: caso.pais ? PAIS : { discountPercentage: 0 } });
    }
    if (url.pathname.endsWith('/offers/v1.json')) return ruta.fulfill({ json: caso.oferta ? OFERTA : { offers: [] } });
    return ruta.fallback();
  });
}

const eventos = (page) => page.evaluate(() => (window.dataLayer || []).map((a) => Array.from(a))
  .filter((a) => a[0] === 'event').map(([, nombre, parametros]) => ({ nombre, parametros: parametros || {} })));

async function observar(page, caso) {
  const r = {};
  r.franja = await page.locator('.offer-banner').count() > 0;
  if (caso.contador) {
    await page.locator('.social-proof').first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(1800);
    r.usuarios = (await page.locator('#cws-user-count').first().textContent())?.trim() ?? null;
  }
  if (caso.clicFranja && r.franja) {
    await page.locator('.offer-banner__cta').evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()));
    await page.locator('.offer-banner__cta').click();
  }
  if (caso.clicTeam) {
    const team = page.locator('[data-team-checkout]').first();
    r.hrefTeam = await team.getAttribute('href');
    await team.evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()));
    await team.click();
  }
  r.eventos = (await eventos(page)).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
  return r;
}

for (const caso of CASOS.filter((c) => !solo || c.ruta === solo || c.luego === solo)) {
  test(`contratos ${caso.nombre}`, async ({ page, context }) => {
    await simular(context, caso);
    await context.addInitScript(() => { window.dataLayer = window.dataLayer || []; });
    await abrir(page, urlDe(caso.ruta, caso.idioma));
    await page.waitForTimeout(1500);
    if (caso.luego) {
      // La segunda página de la misma visita: el descuento ya está en la caché de sesión.
      await abrir(page, urlDe(caso.luego, caso.idioma));
      await page.waitForTimeout(1500);
    }
    const visto = await observar(page, caso);
    const fichero = join(DIR, `${caso.nombre}.json`);
    if (grabando) {
      mkdirSync(DIR, { recursive: true });
      writeFileSync(fichero, `${JSON.stringify(visto, null, 2)}\n`);
      return;
    }
    expect(existsSync(fichero), `falta el inventario de ${caso.nombre} (check:design -- inventario)`).toBe(true);
    expect(visto).toEqual(JSON.parse(readFileSync(fichero, 'utf8')));
  });
}
