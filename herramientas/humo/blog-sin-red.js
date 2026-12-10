// Quickstart §5 (US3, SC-006, T025): los tres artículos del blog, servidos desde la raíz del repo, se ven
// completos sin pedir nada a integrationnode.com. Fragmento para browser_run_code_unsafe (parámetro filename):
// se sirve la raíz en un origen local cualquiera (no en /gmail-odoo/, para que una ruta absoluta de producción
// no pase por buena) y se cortan todas las demás peticiones, que se anotan.
async (page) => {
  const REPO = '/home/lacho/PycharmProjects/mail-client-extensions/odoo-integration-gmail-docs/';
  const ORIGEN = 'http://local.test';
  const ARTICULOS = ['blog/manage-odoo-contacts.html', 'blog/odoo-api-key-setup.html', 'blog/odoo-gmail-domain-configuration.html'];
  const informe = [];
  for (const idioma of ['', 'es/', 'pl/']) {
    for (const articulo of ARTICULOS) {
      const ctx = await page.context().browser().newContext({ viewport: { width: 1440, height: 900 } });
      const fuera = [];
      const faltan = [];
      await ctx.route('**/*', async (r) => {
        const u = new URL(r.request().url());
        if (u.origin !== ORIGEN) { fuera.push(u.origin + u.pathname); return r.abort(); }
        const local = decodeURIComponent(u.pathname.slice(1)) || 'index.html';
        try { await r.fulfill({ path: REPO + local }); } catch { faltan.push(local); await r.fulfill({ status: 404, body: '' }); }
      });
      const p = await ctx.newPage();
      const errores = [];
      p.on('pageerror', (e) => errores.push(e.message));
      await p.goto(`${ORIGEN}/${idioma}${articulo}`, { waitUntil: 'networkidle' });
      const r = await p.evaluate(() => ({
        css: [...document.styleSheets].filter((s) => s.href && /style\.css/.test(s.href)).map((s) => { try { return s.cssRules.length; } catch { return 'sin leer'; } }),
        imagenes: document.images.length,
        rotas: [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.getAttribute('src')),
        absolutas: {
          canonical: document.querySelector('link[rel=canonical]').href,
          hreflang: [...document.querySelectorAll('link[rel=alternate]')].every((l) => l.getAttribute('href').startsWith('https://integrationnode.com/gmail-odoo/')),
          ogImage: document.querySelector('meta[property="og:image"]').content,
          jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].every((s) => /https:\/\/integrationnode\.com\/gmail-odoo\//.test(s.textContent)),
        },
        menuIdiomas: document.querySelectorAll('.lang-menu a').length,
        iconos: document.fonts.check('24px "Material Symbols Outlined"'),
      }));
      await ctx.close();
      informe.push({ pagina: idioma + articulo, ...r, fuera: [...new Set(fuera)], faltan, errores });
    }
  }
  const medicion = /googletagmanager\.com|analytics\.ahrefs\.com/;
  return {
    informe,
    resumen: {
      peticionesFueraNoMedicion: [...new Set(informe.flatMap((i) => i.fuera.filter((u) => !medicion.test(u))))],
      ficherosQueFaltan: [...new Set(informe.flatMap((i) => i.faltan))],
      imagenesRotas: informe.flatMap((i) => i.rotas.map((s) => `${i.pagina}: ${s}`)),
      sinCss: informe.filter((i) => !i.css.length || i.css.some((n) => !(n > 0))).map((i) => i.pagina),
      errores: informe.flatMap((i) => i.errores),
    },
  };
}
