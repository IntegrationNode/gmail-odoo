// Página blog/odoo-api-key-setup.html de la web (spec 122: convertida una vez desde static-i18n). Se edita aquí: el HTML en las
// plantillas html``, los textos como ${t('clave')} en locales/<idioma>.json.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '../../sitio/prefijo.js';
import { idiomaScript } from '../../sitio/idioma.js';

export const ruta = "blog/odoo-api-key-setup.html";
export const prioridad = "0.8";
export const frecuencia = "monthly";
export const activa = "blog";
export const urlBoton = "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=blog&utm_medium=content&utm_campaign=odoo-api-key-setup&utm_content=navbar";
export const pieConServicios = false;
export const precios = false;
export const ogTipo = "article";
export const article = {
  "published_time": "2026-03-21",
  "author": "OdooIntegrations Team"
};
export const scripts = ["nav-menu.js"];

export const meta = (t) => ({
  descripcion: t("meta.blogApiKeySetup.description"),
  ogTitulo: t("meta.blogApiKeySetup.ogTitle"),
  ogDescripcion: t("meta.blogApiKeySetup.ogDescription"),
  twitterTitulo: t("meta.blogApiKeySetup.twitterTitle"),
  twitterDescripcion: t("meta.blogApiKeySetup.twitterDescription"),
  titulo: t("meta.blogApiKeySetup.title"),
});


export const jsonld = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "How to Create an Odoo API Key: Step-by-Step Guide for Every Version",
    "description": "Learn how to generate an API key in Odoo 14 through 19+ to connect external tools like browser extensions, scripts, and integrations.",
    "image": "https://integrationnode.com/gmail-odoo/assets/og-image.png",
    "author": {
      "@type": "Organization",
      "name": "OdooIntegrations Team"
    },
    "publisher": {
      "@type": "Organization",
      "name": "OdooIntegrations",
      "logo": {
        "@type": "ImageObject",
        "url": "https://integrationnode.com/gmail-odoo/favicon.png"
      }
    },
    "datePublished": "2026-03-21T00:00:00+00:00",
    "dateModified": "2026-03-21T00:00:00+00:00",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://integrationnode.com/gmail-odoo/blog/odoo-api-key-setup.html"
    }
  }
];

export const cuerpo = (ctx) => {
  const { t } = ctx;
  const p = prefijo(ctx);
  return html`
    <main>

    <!-- Article Hero -->
    <section class="article-hero">
        <div class="container">
            <a href="../blog.html" class="article-back">
                <span class="material-symbols-outlined">arrow_back</span>
                <span>${t("blogArticle.backToBlog")}</span>
            </a>
            <h1>${t("blogApiKeySetup.title")}</h1>
            <div class="article-meta">
                <span class="article-date">${t("blogApiKeySetup.date")}</span>
                <span class="article-author">OdooIntegrations Team</span>
            </div>
        </div>
    </section>

    <!-- Article Content -->
    <article class="article-section">
        <div class="container">
            <div class="article-content">
                <!-- Intro -->
                <p class="article-intro">${t("blogApiKeySetup.intro")}</p>

                <!-- Section 1: Before You Begin -->
                <h2>
                    <span class="section-number">1</span>
                    <span>${t("blogApiKeySetup.section1.title")}</span>
                </h2>
                <p>${t("blogApiKeySetup.section1.p1")}</p>
                <ul>
                    <li>${t("blogApiKeySetup.section1.req1")}</li>
                    <li>${t("blogApiKeySetup.section1.req2")}</li>
                    <li>${t("blogApiKeySetup.section1.req3")}</li>
                </ul>
                <p class="tip-box">${t("blogApiKeySetup.section1.tip")}</p>
                <figure class="article-figure">
                    <img src="${p}assets/blog/01-profile-menu.png" alt="${t("blogApiKeySetup.section1.imgAlt")}" class="lightbox-img">
                    <figcaption>${t("blogApiKeySetup.section1.imgAlt")}</figcaption>
                </figure>

                <!-- Section 2: Odoo 14-15 -->
                <h2>
                    <span class="section-number">2</span>
                    <span>${t("blogApiKeySetup.section2.title")}</span>
                </h2>
                <p>${t("blogApiKeySetup.section2.p1")}</p>
                <p>${t("blogApiKeySetup.section2.path")}</p>

                <div class="warning-box">
                    <span class="material-symbols-outlined">warning</span>
                    <span>${t("blogApiKeySetup.section2.warning")}</span>
                </div>

                <ol>
                    <li>${t("blogApiKeySetup.section2.step1")}</li>
                    <li>${t("blogApiKeySetup.section2.step2")}</li>
                    <li>${t("blogApiKeySetup.section2.step3")}</li>
                    <li>${t("blogApiKeySetup.section2.step4")}</li>
                </ol>
                <p>${t("blogApiKeySetup.section2.note")}</p>

                <!-- No screenshots available for v14-15 -->

                <!-- Section 3: Odoo 16-17 -->
                <h2>
                    <span class="section-number">3</span>
                    <span>${t("blogApiKeySetup.section3.title")}</span>
                </h2>
                <p>${t("blogApiKeySetup.section3.p1")}</p>
                <p>${t("blogApiKeySetup.section3.path")}</p>
                <ol>
                    <li>${t("blogApiKeySetup.section3.step1")}</li>
                    <li>${t("blogApiKeySetup.section3.step2")}</li>
                    <li>${t("blogApiKeySetup.section3.step3")}</li>
                    <li>${t("blogApiKeySetup.section3.step4")}</li>
                </ol>
                <p>${t("blogApiKeySetup.section3.note")}</p>

                <h3>Odoo 16</h3>
                <figure class="article-figure">
                    <img src="${p}assets/blog/06-v16-account-security.png" alt="${t("blogApiKeySetup.section3.imgAltV16Security")}" class="lightbox-img">
                    <figcaption>${t("blogApiKeySetup.section3.imgAltV16Security")}</figcaption>
                </figure>
                <figure class="article-figure">
                    <img src="${p}assets/blog/08-v16-wizard-name.png" alt="${t("blogApiKeySetup.section3.imgAltV16Wizard")}" class="lightbox-img">
                    <figcaption>${t("blogApiKeySetup.section3.imgAltV16Wizard")}</figcaption>
                </figure>
                <figure class="article-figure">
                    <img src="${p}assets/blog/10-v16-key-result.png" alt="${t("blogApiKeySetup.section3.imgAltV16Result")}" class="lightbox-img">
                    <figcaption>${t("blogApiKeySetup.section3.imgAltV16Result")}</figcaption>
                </figure>

                <h3>Odoo 17</h3>
                <figure class="article-figure">
                    <img src="${p}assets/blog/07-v17-account-security.png" alt="${t("blogApiKeySetup.section3.imgAltV17Security")}" class="lightbox-img">
                    <figcaption>${t("blogApiKeySetup.section3.imgAltV17Security")}</figcaption>
                </figure>
                <figure class="article-figure">
                    <img src="${p}assets/blog/09-v17-wizard-name.png" alt="${t("blogApiKeySetup.section3.imgAltV17Wizard")}" class="lightbox-img">
                    <figcaption>${t("blogApiKeySetup.section3.imgAltV17Wizard")}</figcaption>
                </figure>
                <figure class="article-figure">
                    <img src="${p}assets/blog/11-v17-key-result.png" alt="${t("blogApiKeySetup.section3.imgAltV17Result")}" class="lightbox-img">
                    <figcaption>${t("blogApiKeySetup.section3.imgAltV17Result")}</figcaption>
                </figure>

                <!-- Section 4: Odoo 18 -->
                <h2>
                    <span class="section-number">4</span>
                    <span>${t("blogApiKeySetup.section4.title")}</span>
                </h2>
                <p>${t("blogApiKeySetup.section4.p1")}</p>
                <p>${t("blogApiKeySetup.section4.path")}</p>
                <ol>
                    <li>${t("blogApiKeySetup.section4.step1")}</li>
                    <li>${t("blogApiKeySetup.section4.step2")}</li>
                    <li>${t("blogApiKeySetup.section4.step3")}</li>
                    <li>${t("blogApiKeySetup.section4.step4")}</li>
                    <li>${t("blogApiKeySetup.section4.step5")}</li>
                </ol>

                <div class="warning-box">
                    <span class="material-symbols-outlined">warning</span>
                    <span>${t("blogApiKeySetup.section4.warning")}</span>
                </div>

                <figure class="article-figure">
                    <img src="${p}assets/blog/12-v18-account-security.png" alt="${t("blogApiKeySetup.section4.imgAltSecurity")}" class="lightbox-img">
                    <figcaption>${t("blogApiKeySetup.section4.imgAltSecurity")}</figcaption>
                </figure>
                <figure class="article-figure">
                    <img src="${p}assets/blog/13-v18-wizard-duration.png" alt="${t("blogApiKeySetup.section4.imgAltWizard")}" class="lightbox-img">
                    <figcaption>${t("blogApiKeySetup.section4.imgAltWizard")}</figcaption>
                </figure>
                <figure class="article-figure">
                    <img src="${p}assets/blog/14-v18-key-result.png" alt="${t("blogApiKeySetup.section4.imgAltResult")}" class="lightbox-img">
                    <figcaption>${t("blogApiKeySetup.section4.imgAltResult")}</figcaption>
                </figure>

                <!-- Section 5: Odoo 19+ -->
                <h2>
                    <span class="section-number">5</span>
                    <span>${t("blogApiKeySetup.section5.title")}</span>
                </h2>
                <p>${t("blogApiKeySetup.section5.p1")}</p>
                <p>${t("blogApiKeySetup.section5.path")}</p>
                <ol>
                    <li>${t("blogApiKeySetup.section5.step1")}</li>
                    <li>${t("blogApiKeySetup.section5.step2")}</li>
                    <li>${t("blogApiKeySetup.section5.step3")}</li>
                    <li>${t("blogApiKeySetup.section5.step4")}</li>
                    <li>${t("blogApiKeySetup.section5.step5")}</li>
                </ol>

                <div class="warning-box">
                    <span class="material-symbols-outlined">warning</span>
                    <span>${t("blogApiKeySetup.section5.warning")}</span>
                </div>

                <p>${t("blogApiKeySetup.section5.note")}</p>

                <figure class="article-figure">
                    <img src="${p}assets/blog/15-v19-preferences-security.png" alt="${t("blogApiKeySetup.section5.imgAltSecurity")}" class="lightbox-img">
                    <figcaption>${t("blogApiKeySetup.section5.imgAltSecurity")}</figcaption>
                </figure>
                <figure class="article-figure">
                    <img src="${p}assets/blog/16-v19-wizard-duration.png" alt="${t("blogApiKeySetup.section5.imgAltWizard")}" class="lightbox-img">
                    <figcaption>${t("blogApiKeySetup.section5.imgAltWizard")}</figcaption>
                </figure>
                <figure class="article-figure">
                    <img src="${p}assets/blog/17-v19-key-result.png" alt="${t("blogApiKeySetup.section5.imgAltResult")}" class="lightbox-img">
                    <figcaption>${t("blogApiKeySetup.section5.imgAltResult")}</figcaption>
                </figure>

                <!-- Section 6: Quick Reference -->
                <h2>
                    <span class="section-number">6</span>
                    <span>${t("blogApiKeySetup.section6.title")}</span>
                </h2>
                <div style="overflow-x: auto;">
                    <table style="width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 0.95em;">
                        <thead>
                            <tr style="background: var(--bg-secondary, #f5f5f5);">
                                <th style="padding: 12px 16px; text-align: left; border-bottom: 2px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.thVersion")}</th>
                                <th style="padding: 12px 16px; text-align: left; border-bottom: 2px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.thPath")}</th>
                                <th style="padding: 12px 16px; text-align: left; border-bottom: 2px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.thButton")}</th>
                                <th style="padding: 12px 16px; text-align: left; border-bottom: 2px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.thDevMode")}</th>
                                <th style="padding: 12px 16px; text-align: left; border-bottom: 2px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.thExpiration")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <!-- Odoo 14 -->
                            <tr>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">Odoo 14</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.v14path")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.v14button")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.no")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.permanent")}</td>
                            </tr>
                            <!-- Odoo 15 -->
                            <tr>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">Odoo 15</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.v15path")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.v15button")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.yes")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.permanent")}</td>
                            </tr>
                            <!-- Odoo 16-17 -->
                            <tr>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">Odoo 16-17</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.v1617path")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.v1617button")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.no")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.permanent")}</td>
                            </tr>
                            <!-- Odoo 18 -->
                            <tr>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">Odoo 18</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.v18path")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.v18button")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.no")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.selectPersistent")}</td>
                            </tr>
                            <!-- Odoo 19+ -->
                            <tr>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">Odoo 19+</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.v19path")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.v19button")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.no")}</td>
                                <td style="padding: 10px 16px; border-bottom: 1px solid var(--border-color, #e0e0e0);">${t("blogApiKeySetup.section6.selectPersistent")}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Section 7: Troubleshooting -->
                <h2>
                    <span class="section-number">7</span>
                    <span>${t("blogApiKeySetup.section7.title")}</span>
                </h2>

                <h3>${t("blogApiKeySetup.section7.issue1Title")}</h3>
                <p>${t("blogApiKeySetup.section7.issue1Desc")}</p>

                <h3>${t("blogApiKeySetup.section7.issue2Title")}</h3>
                <p>${t("blogApiKeySetup.section7.issue2Desc")}</p>

                <h3>${t("blogApiKeySetup.section7.issue3Title")}</h3>
                <p>${t("blogApiKeySetup.section7.issue3Desc")}</p>

                <h3>${t("blogApiKeySetup.section7.issue4Title")}</h3>
                <p>${t("blogApiKeySetup.section7.issue4Desc")}</p>

                <!-- CTA -->
                <div class="article-cta">
                    <h3>${t("blogApiKeySetup.cta.title")}</h3>
                    <p>${t("blogApiKeySetup.cta.subtitle")}</p>
                    <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=blog&amp;utm_medium=content&amp;utm_campaign=odoo-api-key-setup&amp;utm_content=footer_cta" target="_blank" class="btn btn-primary btn-lg">${t("blogApiKeySetup.cta.button")}</a>
                </div>
            </div>
        </div>
    </article>

    <!-- Footer -->
    </main>
`;
};

export const final = (ctx) => {
  const { t } = ctx;
  const p = prefijo(ctx);
  return html`

    <!-- Figures & Lightbox -->
    <style>
    .article-figure {
        margin: 20px 0; padding: 0;
    }
    .article-figure img {
        max-width: 100%; border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        cursor: pointer;
    }
    .article-figure figcaption {
        margin-top: 8px; font-size: 0.85em; color: #666;
        text-align: center; font-style: italic;
    }
    .lightbox-overlay {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.85); z-index: 9999;
        display: flex; align-items: center; justify-content: center;
        cursor: pointer; animation: lbFadeIn 0.2s;
    }
    .lightbox-overlay img {
        max-width: 92%; max-height: 92vh;
        border-radius: 8px; box-shadow: 0 4px 24px rgba(0,0,0,0.4);
        animation: lbZoomIn 0.2s;
    }
    @keyframes lbFadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes lbZoomIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
    </style>
    <script>
    document.querySelectorAll('.lightbox-img').forEach(function(img) {
        img.addEventListener('click', function() {
            var overlay = document.createElement('div');
            overlay.className = 'lightbox-overlay';
            var fullImg = document.createElement('img');
            fullImg.src = img.src;
            fullImg.alt = img.alt;
            overlay.appendChild(fullImg);
            overlay.addEventListener('click', function() { overlay.remove(); });
            document.addEventListener('keydown', function handler(e) {
                if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', handler); }
            });
            document.body.appendChild(overlay);
        });
    });
    </script>

    
    ${idiomaScript()}
    
    
`;
};
