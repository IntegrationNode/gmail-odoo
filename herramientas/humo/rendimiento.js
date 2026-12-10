// Quickstart §7 (SC-007, T032): LCP y CLS en móvil de la portada y de Precios, lo publicado hoy (de main) frente a la
// salida nueva, con el procedimiento de la spec 121 (galeria/comprobaciones/medir.js del paquete): 390 px, CPU ×4 y
// 150 ms por petición. 5 medidas por página y sitio, alternando para que el ruido caiga igual en los dos; se
// compara la mediana. Criterio: el LCP no sube más de un 10 % o 50 ms (lo mayor) y el CLS no sube.
// Fragmento para browser_run_code_unsafe (parámetro filename); antes, `git archive main | tar -x -C <MAIN>`.
async (page) => {
  const REPO = '/home/lacho/PycharmProjects/mail-client-extensions/odoo-integration-gmail-docs/';
  const MAIN = '/home/lacho/PycharmProjects/mail-client-extensions/.playwright-mcp/web-main/';
  const SITIOS = { viejo: MAIN, nuevo: REPO };
  const B = '/gmail-odoo/';
  const RTT = 150;
  const VECES = 5;

  async function medir(sitio, ruta) {
    const ctx = await page.context().browser().newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await ctx.route('**/*', async (r) => {
      const u = new URL(r.request().url());
      if (u.hostname === 'api.paritydeals.com') return r.fulfill({ json: { discountPercentage: 0 } });
      if (u.origin !== 'http://sitio.test' || !u.pathname.startsWith(B)) return r.abort();
      await new Promise((ok) => setTimeout(ok, RTT));
      let local = decodeURIComponent(u.pathname.slice(B.length));
      if (local === '' || local.endsWith('/')) local += 'index.html';
      if (local === 'offers/v1.json') return r.fulfill({ json: { offers: [] } });
      return r.fulfill({ path: SITIOS[sitio] + local });
    });
    const p = await ctx.newPage();
    const cdp = await ctx.newCDPSession(p);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await p.addInitScript(() => {
      window.__lcp = 0; window.__cls = 0;
      new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
    });
    await p.goto(`http://sitio.test${B}${ruta}`, { waitUntil: 'load' });
    await p.waitForTimeout(2000);
    const m = await p.evaluate(() => ({ lcp: Math.round(window.__lcp), cls: +window.__cls.toFixed(4) }));
    await ctx.close();
    return m;
  }

  const mediana = (xs) => { const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };
  const resultado = {};
  for (const ruta of ['', 'pricing.html']) {
    const medidas = { viejo: [], nuevo: [] };
    for (let i = 0; i < VECES; i++) {
      for (const sitio of i % 2 ? ['nuevo', 'viejo'] : ['viejo', 'nuevo']) medidas[sitio].push(await medir(sitio, ruta));
    }
    const lcp = (s) => mediana(medidas[s].map((m) => m.lcp));
    const cls = (s) => mediana(medidas[s].map((m) => m.cls));
    const margen = Math.max(lcp('viejo') * 0.1, 50);
    resultado[ruta || 'index'] = {
      lcp: { antes: lcp('viejo'), despues: lcp('nuevo'), margen: Math.round(margen), cumple: lcp('nuevo') - lcp('viejo') <= margen },
      cls: { antes: cls('viejo'), despues: cls('nuevo'), cumple: cls('nuevo') <= cls('viejo') },
      medidas,
    };
  }
  return resultado;
}
