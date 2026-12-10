// Prueba de humo de la spec 122 (quickstart §3, T019): lo publicado hoy (static-i18n, de main) y la salida nueva
// (la raíz del repo), lado a lado, con los mismos casos. Fragmento de Playwright para browser_run_code_unsafe
// (parámetro filename), sin servidor: los dos sitios se sirven con ctx.route bajo /gmail-odoo/, como en
// producción. Sin red: ParityDeals, offers/v1.json y la medición se simulan; lo demás se corta y se anota.
//
// Antes: `git archive main | tar -x -C <MAIN>` y `npm run build`. Devuelve un informe con, por cada caso, lo
// visto en cada sitio y si coincide; las capturas (390 y 1440 px) se comparan píxel a píxel.
async (page) => {
  const REPO = '/home/lacho/PycharmProjects/mail-client-extensions/odoo-integration-gmail-docs/';
  const MAIN = '/home/lacho/PycharmProjects/mail-client-extensions/.playwright-mcp/web-main/';
  const CAPTURAS = '/home/lacho/PycharmProjects/mail-client-extensions/.playwright-mcp/humo-122/';
  const SITIOS = { viejo: MAIN, nuevo: REPO };
  const ORIGEN = 'http://sitio.test';
  const B = '/gmail-odoo/';

  const hoy = new Date();
  const dia = (d) => new Date(hoy.getTime() + d * 864e5).toISOString().slice(0, 16);
  // La oferta real de offers/v1.json (todos sus idiomas: offers-web.js descarta una oferta a la que le falte
  // uno), con las fechas movidas para que esté en curso.
  const OFERTA = { offers: [{ id: 'humo-122', starts: dia(-1), ends: dia(5), audience: 'free', texts: {"en": {"label": "Black Friday", "title": "Extra 25% off Plus yearly", "body": "On top of your price, for the first year.", "banner": "Extra 25% off your price on the yearly plan, for the first year"}, "es": {"label": "Black Friday", "title": "25 % extra en Plus anual", "body": "Sobre tu precio, el primer año.", "banner": "25 % extra sobre tu precio en el plan anual, el primer año"}, "fr": {"label": "Black Friday", "title": "25 % de remise en plus sur Plus annuel", "body": "Sur votre prix, la première année.", "banner": "25 % de remise en plus sur votre prix avec le plan annuel, la première année"}, "de": {"label": "Black Friday", "title": "Zusätzlich 25 % auf Plus jährlich", "body": "Auf Ihren Preis, im ersten Jahr.", "banner": "Zusätzlich 25 % auf Ihren Preis im Jahresplan, im ersten Jahr"}, "it": {"label": "Black Friday", "title": "25% di sconto in più su Plus annuale", "body": "Sul tuo prezzo, per il primo anno.", "banner": "25% di sconto in più sul tuo prezzo con il piano annuale, per il primo anno"}, "nl": {"label": "Black Friday", "title": "25% extra korting op Plus jaarlijks", "body": "Op uw prijs, het eerste jaar.", "banner": "25% extra korting op uw prijs bij het jaarplan, het eerste jaar"}, "pt_BR": {"label": "Black Friday", "title": "25% a mais de desconto no Plus anual", "body": "Sobre o seu preço, no primeiro ano.", "banner": "25% a mais de desconto sobre o seu preço no plano anual, no primeiro ano"}} }] };
  const PAIS = { discountPercentage: 40, country: 'Prueba', countryCode: 'XX', couponCode: 'PRUEBA40' };
  const TIPOS = { html: 'text/html', js: 'application/javascript', css: 'text/css', json: 'application/json', png: 'image/png', webp: 'image/webp', svg: 'image/svg+xml', woff2: 'font/woff2', mp4: 'video/mp4', webm: 'video/webm', jpg: 'image/jpeg', gif: 'image/gif' };

  async function abrir(sitio, ruta, { ancho = 1440, alto = 900, locale = 'en-US' } = {}) {
    const raiz = SITIOS[sitio];
    const ctx = await page.context().browser().newContext({ viewport: { width: ancho, height: alto }, locale, reducedMotion: 'reduce' });
    const fuera = [];
    const produccion = [];
    await ctx.route('**/*', (r) => {
      const u = new URL(r.request().url());
      let local = null;
      if (u.origin === ORIGEN && u.pathname.startsWith(B)) local = u.pathname.slice(B.length);
      else if (u.origin === 'https://integrationnode.com' && u.pathname.startsWith(B)) { produccion.push(u.pathname); local = u.pathname.slice(B.length); }
      if (u.hostname === 'api.paritydeals.com') return r.fulfill({ json: PAIS });
      if (local === null) { fuera.push(u.origin + u.pathname); return r.abort(); }
      local = decodeURIComponent(local);
      if (local === 'offers/v1.json') return r.fulfill({ json: OFERTA });
      if (local === '' || local.endsWith('/')) local += 'index.html';
      const ext = local.split('.').pop();
      return r.fulfill({ path: raiz + local, contentType: TIPOS[ext] || 'application/octet-stream' }).catch(() => r.fulfill({ status: 404, body: 'no existe' }));
    });
    await ctx.addInitScript(() => { window.dataLayer = []; try { sessionStorage.clear(); } catch (e) {} });
    const p = await ctx.newPage();
    const errores = [];
    p.on('pageerror', (e) => errores.push(e.message));
    const resp = await p.goto(ORIGEN + B + ruta, { waitUntil: 'networkidle' });
    await p.waitForTimeout(1800); // contador, precios y oferta
    return { ctx, p, errores, fuera, produccion, status: resp && resp.status() };
  }
  const eventos = (p) => p.evaluate(() => (window.dataLayer || []).map((a) => Array.from(a)).filter((a) => a[0] === 'event').map((a) => [a[1], a[2]]));

  // Lo que debe salir igual en los dos sitios para cada caso.
  const CASOS = {
    async precios(sitio, ruta) {
      const { ctx, p, errores, fuera, produccion } = await abrir(sitio, ruta);
      // El contador se anima al entrar en pantalla.
      if (await p.locator('.social-proof').count()) {
        await p.locator('.social-proof').scrollIntoViewIfNeeded();
        await p.waitForTimeout(1800);
      }
      const r = await p.evaluate(() => {
        const textos = (s) => [...document.querySelectorAll(s)].map((e) => e.textContent.replace(/\s+/g, ' ').trim());
        return {
          precios: textos('[data-plan][data-price]'), anclas: textos('[data-plan][data-anchor]'), ahorro: textos('[data-save]'),
          franja: textos('.offer-banner'), etiqueta: textos('.offer-tag'), usuarios: textos('#cws-user-count'),
          opacidad: [...document.querySelectorAll('[data-plan][data-price]')].map((e) => getComputedStyle(e).opacity).join(','),
        };
      });
      r.eventos = await eventos(p);
      const cta = p.locator('.offer-banner__cta');
      if (await cta.count()) {
        await cta.evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()));
        await cta.click();
        r.eventosTrasFranja = (await eventos(p)).filter(([n]) => n === 'offer_banner_clicked');
      }
      const team = p.locator('[data-team-checkout]').first();
      if (await team.count()) {
        r.hrefTeam = await team.getAttribute('href');
        await team.evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()));
        await team.click();
        r.eventosTrasTeam = (await eventos(p)).filter(([n]) => n === 'team_checkout_clicked');
      }
      await ctx.close();
      return { r, errores, fuera, produccion };
    },
    async carrusel(sitio) {
      const { ctx, p, errores } = await abrir(sitio, '');
      const antes = await p.evaluate(() => document.querySelector('.carousel-track')?.style.transform || '');
      await p.locator('.carousel-next').click();
      await p.waitForTimeout(600);
      const despues = await p.evaluate(() => document.querySelector('.carousel-track')?.style.transform || '');
      await ctx.close();
      return { r: { antes, despues, mueve: antes !== despues }, errores };
    },
    async menu(sitio, ruta) {
      const { ctx, p, errores } = await abrir(sitio, ruta, { ancho: 390, alto: 844 });
      await p.locator('.nav-menu-toggle').click();
      await p.waitForTimeout(300);
      const r = await p.evaluate(() => {
        const panel = document.getElementById('nav-menu-panel');
        return {
          abierto: !!panel && !panel.hidden, expandido: document.querySelector('.nav-menu-toggle').getAttribute('aria-expanded'),
          enlaces: panel ? [...panel.querySelectorAll('a')].map((a) => `${a.textContent.trim()} → ${a.href}`) : [],
        };
      });
      await ctx.close();
      return { r, errores };
    },
    async idioma(sitio, ruta) {
      const { ctx, p, errores } = await abrir(sitio, ruta);
      await p.locator('.lang-toggle').click();
      await p.waitForTimeout(200);
      const r = await p.evaluate(() => ({
        abierto: document.getElementById('lang-dropdown').classList.contains('open'),
        enlaces: [...document.querySelectorAll('.lang-menu a')].map((a) => `${a.dataset.lang} ${a.textContent.trim()} → ${a.href}`),
      }));
      r.unicos = new Set(r.enlaces).size === r.enlaces.length && r.enlaces.length === 7;
      await p.mouse.click(5, 600);
      r.cierraFuera = await p.evaluate(() => !document.getElementById('lang-dropdown').classList.contains('open'));
      // Cada enlace lleva a la misma página en el otro idioma, y existe.
      r.destinos = await p.evaluate(() => Promise.all([...document.querySelectorAll('.lang-menu a')]
        .map((a) => fetch(a.href).then((q) => q.status, () => 'error'))));
      await ctx.close();
      return { r, errores };
    },
    async guia(sitio) {
      const { ctx, p, errores } = await abrir(sitio, 'user-guide.html');
      const ids = await p.evaluate(() => [...document.querySelectorAll('.guide-section[id]')].map((s) => s.id));
      const objetivo = ids[Math.floor(ids.length / 2)];
      await p.evaluate((id) => window.scrollTo(0, document.getElementById(id).getBoundingClientRect().top + window.scrollY - 100), objetivo);
      await p.waitForTimeout(400);
      const activa = await p.evaluate(() => document.querySelector('.guide-nav a.active')?.getAttribute('href'));
      await ctx.close();
      return { r: { objetivo, activa, marca: activa === `#${objetivo}` }, errores };
    },
    async redireccion(sitio) {
      const { ctx, p, errores } = await abrir(sitio, 'user-guide.html?from=checkout', { locale: 'es-ES' });
      const url = new URL(p.url());
      await ctx.close();
      return { r: { destino: url.pathname + url.hash }, errores };
    },
    async lightbox(sitio, ruta) {
      const { ctx, p, errores, fuera, produccion } = await abrir(sitio, ruta);
      await p.locator('.lightbox-img').first().click();
      await p.waitForTimeout(300);
      const abierto = await p.evaluate(() => !!document.querySelector('.lightbox-overlay img'));
      await p.keyboard.press('Escape');
      const cerrado = await p.evaluate(() => !document.querySelector('.lightbox-overlay'));
      const sinCargar = await p.evaluate(() => [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src));
      await ctx.close();
      return { r: { abierto, cerrado, sinCargar }, errores, fuera, produccion };
    },
  };

  const informe = { casos: [], capturas: [] };
  const comparar = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const ejecutar = async (nombre, ...args) => {
    const viejo = await CASOS[nombre]('viejo', ...args);
    const nuevo = await CASOS[nombre]('nuevo', ...args);
    informe.casos.push({ caso: [nombre, ...args].join(' '), igual: comparar(viejo.r, nuevo.r), viejo: viejo.r, nuevo: nuevo.r,
      errores: { viejo: viejo.errores, nuevo: nuevo.errores }, produccionNuevo: nuevo.produccion || [] });
  };

  for (const ruta of ['', 'pricing.html', 'es/pricing.html', 'de/team.html', 'team.html', 'es/']) await ejecutar('precios', ruta);
  await ejecutar('carrusel');
  for (const ruta of ['pricing.html', 'es/blog/odoo-api-key-setup.html']) await ejecutar('menu', ruta);
  for (const ruta of ['', 'es/pricing.html', 'blog/manage-odoo-contacts.html', 'pl/blog/odoo-api-key-setup.html', 'fr/']) await ejecutar('idioma', ruta);
  await ejecutar('guia');
  await ejecutar('redireccion');
  for (const ruta of ['blog/odoo-api-key-setup.html', 'es/blog/manage-odoo-contacts.html']) await ejecutar('lightbox', ruta);

  // Capturas: página entera, con el movimiento reducido; se cuentan los píxeles distintos.
  const PAGINAS = ['', 'pricing.html', 'team.html', 'user-guide.html', 'comparison.html', 'odoo-gmail-plugin-alternative.html',
    'blog.html', 'changelog.html', 'privacy.html', 'blog/odoo-api-key-setup.html', 'es/', 'de/pricing.html', 'pl/blog/manage-odoo-contacts.html'];
  for (const ancho of [390, 1440]) {
    for (const ruta of PAGINAS) {
      const img = {};
      for (const sitio of ['viejo', 'nuevo']) {
        const { ctx, p } = await abrir(sitio, ruta, { ancho, alto: ancho === 390 ? 844 : 900 });
        await p.evaluate(() => document.querySelectorAll('video').forEach((v) => { v.pause(); v.removeAttribute('autoplay'); }));
        const nombre = `${CAPTURAS}${ancho}-${sitio}-${(ruta || 'index').replace(/\//g, '_')}.png`;
        img[sitio] = (await p.screenshot({ fullPage: true, animations: 'disabled', path: nombre })).toString('base64');
        await ctx.close();
      }
      const diff = await page.evaluate(async ({ a, b }) => {
        const cargar = (s) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = `data:image/png;base64,${s}`; });
        const [ia, ib] = await Promise.all([cargar(a), cargar(b)]);
        if (ia.width !== ib.width || ia.height !== ib.height) return { tamano: `${ia.width}×${ia.height} → ${ib.width}×${ib.height}` };
        const datos = (i) => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); return x.getImageData(0, 0, i.width, i.height).data; };
        const da = datos(ia); const db = datos(ib);
        let n = 0; let primera = null;
        for (let k = 0; k < da.length; k += 4) {
          if (da[k] !== db[k] || da[k + 1] !== db[k + 1] || da[k + 2] !== db[k + 2]) { n++; if (primera === null) primera = Math.floor(k / 4 / ia.width); }
        }
        return { distintos: n, porcentaje: +(100 * n / (ia.width * ia.height)).toFixed(4), primeraFila: primera, alto: ia.height };
      }, { a: img.viejo, b: img.nuevo });
      informe.capturas.push({ ancho, ruta: ruta || 'index', ...diff });
    }
  }
  informe.resumen = {
    casosDistintos: informe.casos.filter((c) => !c.igual).map((c) => c.caso),
    capturasDistintas: informe.capturas.filter((c) => c.tamano || c.distintos).map((c) => `${c.ancho} ${c.ruta}: ${c.tamano || `${c.distintos} px (${c.porcentaje} %) desde la fila ${c.primeraFila}`}`),
    erroresNuevo: informe.casos.flatMap((c) => c.errores.nuevo),
    produccionDesdeNuevo: [...new Set(informe.casos.flatMap((c) => c.produccionNuevo))],
  };
  return informe;
}
