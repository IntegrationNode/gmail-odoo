// Página blog.html de la web (spec 122: convertida una vez desde static-i18n). Se edita aquí: el HTML en las
// plantillas html``, los textos como ${t('clave')} en locales/<idioma>.json.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '../sitio/prefijo.js';
import { idiomaScript } from '../sitio/idioma.js';

export const ruta = "blog.html";
export const prioridad = "0.7";
export const frecuencia = "weekly";
export const activa = "blog";
export const urlBoton = "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=blog&utm_medium=content&utm_campaign=blog_index&utm_content=navbar";
export const pieConServicios = true;
export const precios = false;
export const ogTipo = "website";
export const scripts = ["nav-menu.js"];

export const meta = (t) => ({
  descripcion: t("meta.blog.description"),
  ogTitulo: t("meta.blog.ogTitle"),
  ogDescripcion: t("meta.blog.ogDescription"),
  twitterTitulo: t("meta.blog.twitterTitle"),
  twitterDescripcion: t("meta.blog.twitterDescription"),
  titulo: t("meta.blog.title"),
});


export const jsonld = [];

export const cuerpo = (ctx) => {
  const { t } = ctx;
  const p = prefijo(ctx);
  return html`
    <main>

    <!-- Blog Hero -->
    <section class="blog-hero">
        <div class="container">
            <h1>${t("blog.title")}</h1>
            <p class="subtitle">${t("blog.subtitle")}</p>
        </div>
    </section>

    <!-- Blog Articles Grid -->
    <section class="blog-section">
        <div class="container">
            <div class="blog-grid">
                <!-- Article 1: Odoo Gmail Domain Configuration -->
                <article class="blog-card">
                    <div class="blog-card-content">
                        <div class="blog-card-meta">
                            <span class="blog-card-date">${t("blog.article1.date")}</span>
                        </div>
                        <h2 class="blog-card-title">${t("blog.article1.title")}</h2>
                        <p class="blog-card-excerpt">${t("blog.article1.excerpt")}</p>
                        <a href="blog/odoo-gmail-domain-configuration.html" class="blog-card-link">
                            <span>${t("blog.readMore")}</span>
                            <span class="material-symbols-outlined">arrow_forward</span>
                        </a>
                    </div>
                </article>
                <!-- Article 2: Odoo API Key Setup -->
                <article class="blog-card">
                    <div class="blog-card-content">
                        <div class="blog-card-meta">
                            <span class="blog-card-date">${t("blog.article2.date")}</span>
                        </div>
                        <h2 class="blog-card-title">${t("blog.article2.title")}</h2>
                        <p class="blog-card-excerpt">${t("blog.article2.excerpt")}</p>
                        <a href="blog/odoo-api-key-setup.html" class="blog-card-link">
                            <span>${t("blog.readMore")}</span>
                            <span class="material-symbols-outlined">arrow_forward</span>
                        </a>
                    </div>
                </article>
                <!-- Article 3: Managing Contacts in Odoo -->
                <article class="blog-card">
                    <div class="blog-card-content">
                        <div class="blog-card-meta">
                            <span class="blog-card-date">${t("blog.article3.date")}</span>
                        </div>
                        <h2 class="blog-card-title">${t("blog.article3.title")}</h2>
                        <p class="blog-card-excerpt">${t("blog.article3.excerpt")}</p>
                        <a href="blog/manage-odoo-contacts.html" class="blog-card-link">
                            <span>${t("blog.readMore")}</span>
                            <span class="material-symbols-outlined">arrow_forward</span>
                        </a>
                    </div>
                </article>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="blog-cta">
        <div class="container">
            <h2>${t("blog.cta.title")}</h2>
            <p>${t("blog.cta.subtitle")}</p>
            <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=blog&amp;utm_medium=content&amp;utm_campaign=blog_index&amp;utm_content=footer_cta" target="_blank" class="btn btn-primary btn-lg">${t("blog.cta.button")}</a>
        </div>
    </section>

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
