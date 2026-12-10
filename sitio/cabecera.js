// La cabecera de todas las páginas. Lo que cambia por página llega como dato: la entrada activa del menú
// (pricing, guide, blog o ninguna) y la URL entera del botón, con sus utm (research R4).
import { html } from '@integrationnode/ui/html';
import { subir } from './prefijo.js';
import { enlacesIdioma } from './idioma.js';

export function cabecera(ctx, { activa = null, urlBoton }) {
  const { t } = ctx;
  const s = subir(ctx);
  const clase = (cual) => (activa === cual ? html` class="active"` : '');
  return html`<header class="pricing-header">
        <div class="container">
            <nav class="nav">
                <a href="https://integrationnode.com/" class="logo">${t('nav.brandHome')}</a>
                <div class="nav-links">
                    <a href="${s || './'}#features">${t('nav.features')}</a>
                    <a href="${s}pricing.html"${clase('pricing')}>${t('nav.pricing')}</a>
                    <a href="${s}user-guide.html"${clase('guide')}>${t('nav.userGuide')}</a>
                    <a href="${s}blog.html"${clase('blog')}>${t('nav.blog')}</a>
                    <a href="${urlBoton}" target="_blank" class="btn btn-sm btn-primary">${t('nav.getExtension')}</a>
                    <div class="product-dropdown" id="product-dropdown">
                        <button class="product-toggle" aria-expanded="false" aria-haspopup="true">
                            <span class="material-symbols-outlined">swap_horiz</span>
                            <span>${t('nav.productsLabel')}</span>
                            <span class="material-symbols-outlined arrow">expand_more</span>
                        </button>
                        <div class="product-menu" role="menu">
                            <a class="product-item is-current" aria-current="true" href="${s || './'}">${t('nav.productGmail')}</a>
                            <a class="product-item" role="menuitem" href="https://integrationnode.com/shopify-odoo/">${t('nav.productShopify')}</a>
                        </div>
                    </div>
                    <div class="lang-dropdown" id="lang-dropdown">
                        <button class="lang-toggle" aria-expanded="false" aria-haspopup="true">
                            <span class="material-symbols-outlined">language</span>
                            <span class="lang-current">${t('nav.currentLang')}</span>
                            <span class="material-symbols-outlined arrow">expand_more</span>
                        </button>
                        <div class="lang-menu" role="menu">${enlacesIdioma(ctx)}
                        </div>
                    </div>
                    <button type="button" class="nav-menu-toggle" aria-expanded="false" aria-controls="nav-menu-panel"
                            aria-label="${t('nav.menuOpen')}" data-label-close="${t('nav.menuClose')}">
                        <span class="material-symbols-outlined" aria-hidden="true">menu</span>
                    </button>
                </div>
            </nav>
        </div>
    </header>`;
}
