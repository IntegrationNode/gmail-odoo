// Página blog/odoo-gmail-domain-configuration.html de la web (spec 122: convertida una vez desde static-i18n). Se edita aquí: el HTML en las
// plantillas html``, los textos como ${t('clave')} en locales/<idioma>.json.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '../../sitio/prefijo.js';
import { idiomaScript } from '../../sitio/idioma.js';

export const ruta = "blog/odoo-gmail-domain-configuration.html";
export const prioridad = "0.8";
export const frecuencia = "monthly";
export const activa = "blog";
export const urlBoton = "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=blog&utm_medium=content&utm_campaign=odoo-gmail-domain-configuration&utm_content=navbar";
export const pieConServicios = false;
export const precios = false;
export const ogTipo = "article";
export const article = {
  "published_time": "2025-01-18",
  "author": "OdooIntegrations Team"
};
export const scripts = ["nav-menu.js"];

export const meta = (t) => ({
  descripcion: t("meta.blogOdooGmailDomain.description"),
  ogTitulo: t("meta.blogOdooGmailDomain.ogTitle"),
  ogDescripcion: t("meta.blogOdooGmailDomain.ogDescription"),
  twitterTitulo: t("meta.blogOdooGmailDomain.twitterTitle"),
  twitterDescripcion: t("meta.blogOdooGmailDomain.twitterDescription"),
  titulo: t("meta.blogOdooGmailDomain.title"),
});


export const jsonld = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Odoo Gmail Integration: How to Use Your Personal Domain Without Creating Inbox Chaos",
    "description": "Learn how to configure OAuth for sending emails from Odoo with your domain, and why you shouldn't sync your entire Gmail with Odoo.",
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
    "datePublished": "2025-01-18T00:00:00+00:00",
    "dateModified": "2025-01-18T00:00:00+00:00",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://integrationnode.com/gmail-odoo/blog/odoo-gmail-domain-configuration.html"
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
            <h1>${t("blogOdooGmailDomain.title")}</h1>
            <div class="article-meta">
                <span class="article-date">${t("blogOdooGmailDomain.date")}</span>
                <span class="article-author">OdooIntegrations Team</span>
            </div>
        </div>
    </section>

    <!-- Article Content -->
    <article class="article-section">
        <div class="container">
            <div class="article-content">
                <!-- Intro -->
                <p class="article-intro">${t("blogOdooGmailDomain.intro")}</p>

                <!-- Section 1: Sending -->
                <h2>
                    <span class="section-number">1</span>
                    <span>${t("blogOdooGmailDomain.section1.title")}</span>
                </h2>
                <p>${t("blogOdooGmailDomain.section1.p1")}</p>
                <p>${t("blogOdooGmailDomain.section1.p2")}</p>

                <h3>${t("blogOdooGmailDomain.section1.howItWorks")}</h3>
                <p>${t("blogOdooGmailDomain.section1.howItWorksDesc")}</p>
                <ul>
                    <li>${t("blogOdooGmailDomain.section1.benefit1")}</li>
                </ul>
                <p>${t("blogOdooGmailDomain.section1.transition")}</p>

                <!-- Section 2: The Trap -->
                <h2>
                    <span class="section-number">2</span>
                    <span>${t("blogOdooGmailDomain.section2.title")}</span>
                </h2>
                <p>${t("blogOdooGmailDomain.section2.p1")}</p>

                <div class="warning-box">
                    <span class="material-symbols-outlined">warning</span>
                    <span>${t("blogOdooGmailDomain.section2.warning")}</span>
                </div>

                <h3>${t("blogOdooGmailDomain.section2.whyNotTitle")}</h3>
                <ol>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section2.problem1Title")}</strong>
                        <span>${t("blogOdooGmailDomain.section2.problem1Desc")}</span>
                    </li>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section2.problem2Title")}</strong>
                        <span>${t("blogOdooGmailDomain.section2.problem2Desc")}</span>
                    </li>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section2.problem3Title")}</strong>
                        <span>${t("blogOdooGmailDomain.section2.problem3Desc")}</span>
                    </li>
                </ol>

                <!-- Section 3: Hybrid Strategy -->
                <h2>
                    <span class="section-number">3</span>
                    <span>${t("blogOdooGmailDomain.section3.title")}</span>
                </h2>
                <p>${t("blogOdooGmailDomain.section3.p1")}</p>
                <ul>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section3.teamsTitle")}</strong>
                        <span>${t("blogOdooGmailDomain.section3.teamsDesc")}</span>
                    </li>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section3.individualsTitle")}</strong>
                        <span>${t("blogOdooGmailDomain.section3.individualsDesc")}</span>
                    </li>
                </ul>

                <!-- Section 4: The Solution -->
                <h2>
                    <span class="section-number">4</span>
                    <span>${t("blogOdooGmailDomain.section4.title")}</span>
                </h2>
                <p>${t("blogOdooGmailDomain.section4.p1")}</p>
                <p>${t("blogOdooGmailDomain.section4.p2")}</p>

                <h3>${t("blogOdooGmailDomain.section4.extensionTitle")}</h3>
                <p>${t("blogOdooGmailDomain.section4.extensionIntro")}</p>
                <ul>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section4.benefit1Title")}</strong>
                        <span>${t("blogOdooGmailDomain.section4.benefit1Desc")}</span>
                    </li>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section4.benefit2Title")}</strong>
                        <span>${t("blogOdooGmailDomain.section4.benefit2Desc")}</span>
                    </li>
                    <li>
                        <strong>${t("blogOdooGmailDomain.section4.benefit3Title")}</strong>
                        <span>${t("blogOdooGmailDomain.section4.benefit3Desc")}</span>
                    </li>
                </ul>
                <p>${t("blogOdooGmailDomain.section4.conclusion")}</p>

                <!-- CTA -->
                <div class="article-cta">
                    <h3>${t("blogOdooGmailDomain.cta.title")}</h3>
                    <p>${t("blogOdooGmailDomain.cta.subtitle")}</p>
                    <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=blog&amp;utm_medium=content&amp;utm_campaign=odoo-gmail-domain-configuration&amp;utm_content=footer_cta" target="_blank" class="btn btn-primary btn-lg">${t("blogOdooGmailDomain.cta.button")}</a>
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

    
    ${idiomaScript()}
    
    
`;
};
