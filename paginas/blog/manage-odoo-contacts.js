// Generado por herramientas/migrar/convertir.js desde src/blog/manage-odoo-contacts.html (spec 122). Mientras exista src/, se
// cambia la fuente y se vuelve a convertir; después, se edita aquí.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '../../sitio/prefijo.js';
import { idiomaScript } from '../../sitio/idioma.js';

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
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://integrationnode.com/gmail-odoo/blog/manage-odoo-contacts.html#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Company or individual: which should I choose in Odoo?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Odoo 19 no longer has an explicit Individual/Company switch on the form (it existed as a radio button in versions 14–18). In practice, model an organization as a top-level contact and a person by linking them to their company: create the company first, then add people as child contacts from the company's Contacts tab, so each person is attached to their organization."
        }
      },
      {
        "@type": "Question",
        "name": "How do I merge duplicate contacts in Odoo?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Open the Contacts app in list view, tick the contacts you want to merge, then open the Actions menu and choose Merge. Pick the destination contact that will be kept, review the list, and click Merge Contacts. All linked documents (orders, invoices, emails, opportunities) are reassigned to the destination contact. The route is the same in Odoo 14 through 19."
        }
      },
      {
        "@type": "Question",
        "name": "How do I save an email to a contact's record?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Odoo stores emails in the contact's chatter, but only if they are logged there. Inside Odoo you can use the chatter to send or log a message. To capture emails that live in Gmail, install Odoo Integration for Gmail: it shows the Odoo contact next to your inbox and logs the email to the contact's record in one click, without leaving Gmail."
        }
      },
      {
        "@type": "Question",
        "name": "What is the difference between a contact and a lead/opportunity?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A contact (res.partner) is a stable record for a person or company you do business with. A lead or opportunity (in CRM) is a potential deal that moves through your sales pipeline and is usually linked to a contact. One contact can have several opportunities over time; the contact is the durable record, the opportunity is the transient sales process."
        }
      },
      {
        "@type": "Question",
        "name": "How do I import contacts without creating duplicates?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Download Odoo's import template, map the email field correctly, and use the External ID column when re-importing so existing records are updated instead of duplicated. Odoo has no single deduplication checkbox, so after a large import run the Merge tool from the Contacts list to clean up any duplicates that slipped through."
        }
      }
    ]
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
                <h3>${t("blogManageContacts.faq.q1")}</h3>
                <p>${t("blogManageContacts.faq.a1")}</p>
                <h3>${t("blogManageContacts.faq.q2")}</h3>
                <p>${t("blogManageContacts.faq.a2")}</p>
                <h3>${t("blogManageContacts.faq.q3")}</h3>
                <p>${t("blogManageContacts.faq.a3")}</p>
                <h3>${t("blogManageContacts.faq.q4")}</h3>
                <p>${t("blogManageContacts.faq.a4")}</p>
                <h3>${t("blogManageContacts.faq.q5")}</h3>
                <p>${t("blogManageContacts.faq.a5")}</p>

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
