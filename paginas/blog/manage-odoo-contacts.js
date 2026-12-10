// Página blog/manage-odoo-contacts.html de la web (spec 122: convertida una vez desde static-i18n). Se edita aquí: el HTML en las
// plantillas html``, los textos como ${t('clave')} en locales/<idioma>.json.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '../../sitio/prefijo.js';
import { idiomaScript } from '../../sitio/idioma.js';
import { preguntasArticulo, conFaqPage } from '../../sitio/preguntas.js';

export const ruta = "blog/manage-odoo-contacts.html";
export const prioridad = "0.8";
export const frecuencia = "monthly";
export const activa = "blog";
export const urlBoton = "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=blog&utm_medium=content&utm_campaign=manage-odoo-contacts&utm_content=navbar";
export const pieConServicios = false;
export const precios = false;
export const ogTipo = "article";
export const article = {
  "published_time": "2026-06-16",
  "author": "OdooIntegrations Team"
};
export const scripts = ["nav-menu.js"];
export const comunes = ["datos/preguntas-contactos.json"];
export const jsonldDatos = (ctx, bloques) => conFaqPage(ctx, bloques, 'contactos');

export const meta = (t) => ({
  descripcion: t("meta.blogManageContacts.description"),
  ogTitulo: t("meta.blogManageContacts.ogTitle"),
  ogDescripcion: t("meta.blogManageContacts.ogDescription"),
  twitterTitulo: t("meta.blogManageContacts.twitterTitle"),
  twitterDescripcion: t("meta.blogManageContacts.twitterDescription"),
  titulo: t("meta.blogManageContacts.title"),
});


export const jsonld = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Managing Contacts in Odoo: The Practical Guide (v14–19)",
    "description": "Create, organize and clean up your contacts in Odoo: companies vs individuals, merging duplicates, tags and best practices. Works in Odoo 14 through 19.",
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
    "datePublished": "2026-06-16T00:00:00+00:00",
    "dateModified": "2026-06-16T00:00:00+00:00",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://integrationnode.com/gmail-odoo/blog/manage-odoo-contacts.html"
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
            <h1>${t("blogManageContacts.title")}</h1>
            <div class="article-meta">
                <span class="article-date">${t("blogManageContacts.date")}</span>
                <span class="article-author">OdooIntegrations Team</span>
            </div>
        </div>
    </section>

    <!-- Article Content -->
    <article class="article-section">
        <div class="container">
            <div class="article-content">
                <!-- Intro -->
                <p class="article-intro">${t("blogManageContacts.intro")}</p>
                <p>${t("blogManageContacts.introP2")}</p>
                <figure class="article-figure">
                    <img src="${p}assets/blog/18-contacts-liste.png" alt="${t("blogManageContacts.introImgAlt")}" class="lightbox-img">
                    <figcaption>${t("blogManageContacts.introImgAlt")}</figcaption>
                </figure>

                <!-- Section 1: Company vs individual -->
                <h2>
                    <span class="section-number">1</span>
                    <span>${t("blogManageContacts.s1.title")}</span>
                </h2>
                <p>${t("blogManageContacts.s1.p1")}</p>
                <p>${t("blogManageContacts.s1.p2")}</p>
                <figure class="article-figure">
                    <img src="${p}assets/blog/19-entreprise-particulier.png" alt="${t("blogManageContacts.s1.imgAltCompany")}" class="lightbox-img">
                    <figcaption>${t("blogManageContacts.s1.imgAltCompany")}</figcaption>
                </figure>
                <p>${t("blogManageContacts.s1.p3")}</p>
                <ul>
                    <li>${t("blogManageContacts.s1.addrContact")}</li>
                    <li>${t("blogManageContacts.s1.addrInvoice")}</li>
                    <li>${t("blogManageContacts.s1.addrDelivery")}</li>
                    <li>${t("blogManageContacts.s1.addrOther")}</li>
                </ul>
                <figure class="article-figure">
                    <img src="${p}assets/blog/20-contacts-enfants-adresses.png" alt="${t("blogManageContacts.s1.imgAltAddr")}" class="lightbox-img">
                    <figcaption>${t("blogManageContacts.s1.imgAltAddr")}</figcaption>
                </figure>

                <!-- Section 2: Duplicates -->
                <h2>
                    <span class="section-number">2</span>
                    <span>${t("blogManageContacts.s2.title")}</span>
                </h2>
                <p>${t("blogManageContacts.s2.p1")}</p>
                <p>${t("blogManageContacts.s2.origins")}</p>
                <ul>
                    <li>${t("blogManageContacts.s2.origin1")}</li>
                    <li>${t("blogManageContacts.s2.origin2")}</li>
                    <li>${t("blogManageContacts.s2.origin3")}</li>
                    <li>${t("blogManageContacts.s2.origin4")}</li>
                </ul>
                <p>${t("blogManageContacts.s2.howTo")}</p>
                <ol>
                    <li>${t("blogManageContacts.s2.step1")}</li>
                    <li>${t("blogManageContacts.s2.step2")}</li>
                    <li>${t("blogManageContacts.s2.step3")}</li>
                    <li>${t("blogManageContacts.s2.step4")}</li>
                </ol>
                <figure class="article-figure">
                    <img src="${p}assets/blog/21-fusion-doublons.png" alt="${t("blogManageContacts.s2.imgAltMerge")}" class="lightbox-img">
                    <figcaption>${t("blogManageContacts.s2.imgAltMerge")}</figcaption>
                </figure>
                <p class="tip-box">${t("blogManageContacts.s2.versionNote")}</p>

                <!-- Section 3: Tags -->
                <h2>
                    <span class="section-number">3</span>
                    <span>${t("blogManageContacts.s3.title")}</span>
                </h2>
                <p>${t("blogManageContacts.s3.p1")}</p>
                <p>${t("blogManageContacts.s3.p2")}</p>
                <figure class="article-figure">
                    <img src="${p}assets/blog/22-etiquettes.png" alt="${t("blogManageContacts.s3.imgAltTags")}" class="lightbox-img">
                    <figcaption>${t("blogManageContacts.s3.imgAltTags")}</figcaption>
                </figure>
                <p>${t("blogManageContacts.s3.p3")}</p>

                <!-- Section 4: Chatter / follow-up -->
                <h2>
                    <span class="section-number">4</span>
                    <span>${t("blogManageContacts.s4.title")}</span>
                </h2>
                <p>${t("blogManageContacts.s4.p1")}</p>
                <figure class="article-figure">
                    <img src="${p}assets/blog/23-chatter.png" alt="${t("blogManageContacts.s4.imgAltChatter")}" class="lightbox-img">
                    <figcaption>${t("blogManageContacts.s4.imgAltChatter")}</figcaption>
                </figure>
                <p>
                    <span>${t("blogManageContacts.s4.mentionText")}</span>
                    <a target="_blank" href="${t("blogManageContacts.mention.url")}">${t("blogManageContacts.s4.mentionLink")}</a>
                </p>

                <!-- Section 5: Backbone of Odoo -->
                <h2>
                    <span class="section-number">5</span>
                    <span>${t("blogManageContacts.s5.title")}</span>
                </h2>
                <p>${t("blogManageContacts.s5.p1")}</p>
                <p>${t("blogManageContacts.s5.p2")}</p>

                <!-- Section 6: Hygiene best practices -->
                <h2>
                    <span class="section-number">6</span>
                    <span>${t("blogManageContacts.s6.title")}</span>
                </h2>
                <p>${t("blogManageContacts.s6.p1")}</p>
                <ul>
                    <li>${t("blogManageContacts.s6.tip1")}</li>
                    <li>${t("blogManageContacts.s6.tip2")}</li>
                    <li>${t("blogManageContacts.s6.tip3")}</li>
                    <li>${t("blogManageContacts.s6.tip4")}</li>
                    <li>${t("blogManageContacts.s6.tip5")}</li>
                </ul>
                <figure class="article-figure">
                    <img src="${p}assets/blog/24-import.png" alt="${t("blogManageContacts.s6.imgAltImport")}" class="lightbox-img">
                    <figcaption>${t("blogManageContacts.s6.imgAltImport")}</figcaption>
                </figure>

                <!-- FAQ -->
                <h2>
                    <span class="section-number">7</span>
                    <span>${t("blogManageContacts.faq.title")}</span>
                </h2>
                ${preguntasArticulo(ctx, 'contactos')}

                <!-- CTA -->
                <div class="article-cta">
                    <h3>${t("blogManageContacts.cta.title")}</h3>
                    <p>${t("blogManageContacts.cta.subtitle")}</p>
                    <a target="_blank" class="btn btn-primary btn-lg" href="${t("blogManageContacts.cta.url")}">${t("blogManageContacts.cta.button")}</a>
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
