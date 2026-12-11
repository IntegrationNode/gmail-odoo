# Odoo Integration for Gmail - Website

Official landing page and privacy policy for the Odoo Integration for Gmail Chrome extension.

## 🌐 Live Site

Visit: [https://integrationnode.com/gmail-odoo/](https://integrationnode.com/gmail-odoo/)

## 📦 About the Extension

Odoo Integration for Gmail is a Chrome extension that brings Odoo CRM functionality directly into your Gmail inbox. View contacts, manage opportunities, tasks, and tickets without leaving your email.

**Note**: This repository contains only the website.

## 🛠️ Build

The site is built with `@integrationnode/ui`, the IntegrationNode design system and build (Node 24, see `.nvmrc`).
GitHub Pages serves the repo root, so the build publishes its output there.

```bash
nvm use
npm install
npm run build      # builds into dist/ and publishes the pages and sitemap.xml to the repo root
npm run dev        # the same on every save (serve the root with any static server, e.g. python3 -m http.server)
npm test           # the site builds, its routes and manifest, valid JSON-LD, the invariants against test/inventario/ (head, install links, sitemap) and the changelog texts
npm run comparar   # acceptance diff of dist/ against the published site (spec 122)
```

Where things are:

| Path | What it is |
|---|---|
| `paginas/` | one JS module per page (`paginas/blog/` for the articles, `paginas/uninstall/` for the uninstall survey): its route, `meta()` and `cuerpo()`, built from the system's pieces, with every text as `t('key')` |
| `sitio/` | what the pages share: the Gmail header and footer (`marco.js`), what goes in the `<head>` (`cabecera-head.js`: GA4, Ahrefs, favicon, og/twitter/robots/JSON-LD), the reading helpers (`lectura.js`: notes, 920 px screenshots, menu paths, tables that become cards), JSON-LD, reviews and FAQ |
| `locales/<lang>.json` | the texts, in 8 languages; a missing key stops the build with the page, the language and the key |
| `datos/` | the reviews and FAQs, the changelog (`historial.json`) and the uninstall survey's 7-language texts (`encuesta.json`) |
| `imagenes/` | the source images; the build makes the WebP/PNG sizes each page asks for (`ctx.imagen()`) into `img/` |
| `schemas/<lang>/` | translated JSON-LD that replaces a page's English blocks by `@graph` or `@type` |
| `construir.js` | the build: `construirSitio()` and the publish step |
| `.salida.json` | the manifest of what the build published; the next build deletes what it no longer generates and never touches anything else |
| `herramientas/` | the acceptance diff against the published site (`comparar/`), the browser smoke tests (`humo/`) and the design harness (`arnes/`) |
| `.arnes/` | the harness's approved references, known debt and exceptions (not published: GitHub Pages skips dot folders) |

Everything else in the root (the site scripts below, `assets/`, `offers/`, `uninstall/encuesta.js`, `robots.txt`) is
source, not build output: edit it in place.

### A page

A page exports `ruta`, `sistema = true`, `meta(t, ctx)` (usually through `metaDe()`, which keeps today's og, twitter,
robots and JSON-LD) and `cuerpo(ctx)`, which returns the pieces of `@integrationnode/ui/piezas` (hero, tarjetas,
precios, lecturaArticulo, formulario…) with the texts already translated, wrapped in `cabeceraGmail()` and
`pieGmail()`. Optional: `scripts` (site scripts it loads), `precios = true` (the regional price markers),
`comunes` (data files whose last commit also counts for the page's `lastmod`), `medicion = false` (no GA4/Ahrefs),
`precargarFuente = false`, `idiomas` and `indexar`. The design each page follows is its approved board in the
design canvas (spec 121); if something doesn't fit, it goes back to the canvas, not into the code.

### The changelog is data

`datos/historial.json` lists the versions, newest first: number, date as written today, the key of its texts in
`changelogPage` and, per section, the keys of each change (`nombre`, `descripcion`, `plus`, `sub`). A new version is a
new object at the top plus its texts in the 8 `locales/`. The test checks every key exists in all 8 languages.

### Site scripts

`regional-pricing.js` (country prices; marks `<html data-precios="listos">` and fires `precios:listos`),
`offers-web.js` (`offers/v1.json`: the strip and the card's first-year offer; `OFFER_PCT` maps an offer id to its
extra discount on the yearly plan, e.g. `{ 'black-friday-2026': 25 }`: a new offer with a first-year price needs its
entry here), `social-proof.js` (the user counter) and `uninstall/encuesta.js` (the survey: its texts, the Google Form
and PostHog). They are listed in `SCRIPTS` (`construir.js`) and each page names the ones it loads in `scripts`.
**Removing one from a page's `scripts` breaks it silently**: the prices stay as written in the HTML, the offer never
shows, the counter stays empty or the survey doesn't send. The `contratos` layer of the harness is what catches it.

## 🔍 Checking the design

`npm run check:design` (spec 125) runs five checks on what is about to be published (the repo root). It always runs
inside the Playwright Docker image (`mcr.microsoft.com/playwright:v<@playwright/test version>-noble`), locally and on
GitHub, so screenshots don't depend on each machine's fonts. Requirements: Node and Docker. On the shared work machine,
run it with `turno`.

| Layer | Fails when |
|---|---|
| `visual` | a page (12 pages × es, en, de, pl × 390, 768, 1440 px, and the survey in en and es) differs from its approved reference in `.arnes/referencias/`, or has none |
| `sistema` | a page that already uses the design system shows a colour, font size, radius, shadow or duration that isn't a system value |
| `solidez` | horizontal overflow at 320 px, tap targets under 44 px, heading order, or serious/critical axe issues that `.arnes/deuda.json` doesn't cover |
| `rendimiento` | mobile LCP (median of 5) of the home page or Pricing gets worse by more than 10 % or 50 ms, or CLS grows, against the published version |
| `contratos` | what a screenshot can't see changes against `test/inventario/contratos/` (recorded on `main`): gtag events and their parameters, the Team checkout link, the user counter, the offer strip, and the survey's Google Form fields, PostHog events and states |

```bash
turno npm run check:design                                   # everything; first line: PASA, FALLA (…) or ERROR DEL ARNÉS
npm run check:design -- --capa visual --solo pricing.html    # one layer, one page
npm run check:design -- aprobar pricing.html [--idioma de] [--ancho 390]   # accept an intended visual change
npm run check:design -- aprobar --todas                      # after upgrading Playwright or its image
npm run check:design -- --deuda                              # proposed entries for failures not covered by the debt
```

- **Report**: `.arnes/informe/resumen.txt`, and the HTML report with reference, new screenshot and diff
  (`npx playwright show-report .arnes/informe/html-capas`).
- **Approving** only replaces the references of what you name; commit them with the change that caused them.
- **Known debt** (`.arnes/deuda.json`): rules, not single failures: a check, a CSS selector for a group of elements,
  optional `rutas`/`idiomas`/`anchos`, and a mandatory `motivo`. It can only shrink: an entry that no longer covers
  anything fails the check, so remove it.
- **Exceptions** for pages migrated halfway (`.arnes/excepciones-sistema.json`): route, selector, property, reason.
- **GitHub**: `.github/workflows/check-design.yml` runs it on every push (except the daily stats commit) and pull
  request, and uploads the report when it fails. It doesn't block GitHub Pages: that's why you run it before pushing.
  If screenshots made locally don't match GitHub's, approve on GitHub instead (run the workflow by hand with the page,
  then download the `referencias-aprobadas` artifact into `.arnes/referencias/`).

To publish, build, run `turno npm run check:design` (approve the pages you changed on purpose), commit the built root
and the approved references, and push to `main`.

## 👤 Developer

**OdooIntegrations Team**
Email: odoointegrations.team@gmail.com

## 📜 License

Copyright © 2025 IntegrationNode. All rights reserved.

This website is for the Odoo Integration for Gmail extension and is not affiliated with Odoo S.A. or Google LLC.
