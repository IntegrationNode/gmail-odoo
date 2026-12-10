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
npm test           # the site builds, its routes and manifest, valid JSON-LD
npm run comparar   # acceptance diff of dist/ against the published site (spec 122)
```

Where things are:

| Path | What it is |
|---|---|
| `paginas/` | one JS module per page (`paginas/blog/` for the articles): its route, `<head>` data and body as an ``html`…` `` template, with every text as `${t('key')}` |
| `sitio/` | what every page shares: the document (`<head>`), header, footer, language menu, JSON-LD, reviews and FAQ |
| `locales/<lang>.json` | the texts, in 8 languages; a missing key stops the build with the page, the language and the key |
| `datos/` | the reviews on the home page and the FAQs; their cards and JSON-LD come from here |
| `schemas/<lang>/` | translated JSON-LD that replaces a page's English blocks by `@graph` or `@type` |
| `construir.js` | the build: `construirSitio()` and the publish step |
| `.salida.json` | the manifest of what the build published; the next build deletes what it no longer generates and never touches anything else |
| `herramientas/` | the acceptance diff (`comparar/`), smoke tests (`humo/`) and the one-off converter from the old `src/` (`migrar/`) |

Everything else in the root (`style.css` and the `.js` files, `assets/`, `fonts/`, `offers/`, `uninstall/`, `robots.txt`) is
source, not build output: edit it in place.

To publish, commit the built root and push to `main`.

## 👤 Developer

**OdooIntegrations Team**
Email: odoointegrations.team@gmail.com

## 📜 License

Copyright © 2025 IntegrationNode. All rights reserved.

This website is for the Odoo Integration for Gmail extension and is not affiliated with Odoo S.A. or Google LLC.
