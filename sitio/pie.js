// El pie de todas las páginas; los artículos del blog van sin el enlace a Servicios, como hoy (research R4).
import { html } from '@integrationnode/ui/html';
import { subir } from './prefijo.js';

export function pie(ctx, { conServicios = true } = {}) {
  const { t } = ctx;
  const s = subir(ctx);
  return html`<footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h4>${t('footer.title')}</h4>
                    <p><span>${t('footer.builtBy')}</span> <strong>OdooIntegrations Team</strong></p>
                </div>
                <div class="footer-section">
                    <h4>${t('footer.resources')}</h4>
                    <ul>
                        <li><a href="${s || './'}">${t('footer.home')}</a></li>
                        <li><a href="${s}pricing.html">${t('footer.pricing')}</a></li>
                        <li><a href="${s}user-guide.html">${t('footer.userGuide')}</a></li>
                        <li><a href="${s}changelog.html">${t('footer.changelog')}</a></li>
                        <li><a href="${s}comparison.html">${t('footer.comparison')}</a></li>
                        <li><a href="${s}blog.html">${t('footer.blog')}</a></li>
                        <li><a href="${s}privacy.html">${t('footer.privacy')}</a></li>
                        <li><a href="mailto:odoointegrations.team@gmail.com">${t('footer.support')}</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4>${t('footer.moreIntegrations')}</h4>
                    <ul>
                        <li><a href="https://integrationnode.com/gmail-odoo/">${t('nav.productGmail')}</a></li>
                        <li><a href="https://integrationnode.com/shopify-odoo/">${t('nav.productShopify')}</a></li>
                        <li><a href="https://integrationnode.com/">${t('nav.brandHome')}</a></li>${conServicios ? html`
                        <li><a href="https://integrationnode.com/services/?src=gmail">${t('footer.consultingServices')}</a></li>` : ''}
                    </ul>
                </div>
                <div class="footer-section">
                    <h4>${t('footer.legal')}</h4>
                    <p class="small-text">${t('footer.notAffiliated')}</p>
                    <p class="small-text">${t('footer.odooTrademark')}</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>${t('footer.copyright')}</p>
            </div>
        </div>
    </footer>`;
}
