// Generado por herramientas/migrar/convertir.js desde src/index.html (spec 122). Mientras exista src/, se
// cambia la fuente y se vuelve a convertir; después, se edita aquí.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '../sitio/prefijo.js';
import { idiomaScript } from '../sitio/idioma.js';

export const ruta = "index.html";
export const prioridad = "1.0";
export const frecuencia = "weekly";
export const activa = null;
export const urlBoton = "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&utm_medium=web&utm_campaign=site&utm_content=home_navbar";
export const pieConServicios = true;
export const precios = true;
export const ogTipo = "website";
export const scripts = ["carousel.js","testimonials-clamp.js","social-proof.js","regional-pricing.js","offers-web.js","nav-menu.js"];

export const meta = (t) => ({
  descripcion: t("meta.index.description"),
  ogTitulo: t("meta.index.ogTitle"),
  ogDescripcion: t("meta.index.ogDescription"),
  twitterTitulo: t("meta.index.twitterTitle"),
  twitterDescripcion: t("meta.index.twitterDescription"),
  titulo: t("meta.index.title"),
});

export const extrasMeta = raw(`
    <meta name="google-site-verification" content="D44F84_WthulfEm9Q9ilxC4VHzi_VbcGm8bE_ablnKg">`);
export const extrasRecursos = (ctx) => {
  const { t } = ctx;
  const p = prefijo(ctx);
  return html`
    <link rel="preload" as="image" href="${p}assets/hero-screenshot.webp" fetchpriority="high">
    <link rel="preload" as="font" type="font/woff2" href="${p}fonts/material-symbols-outlined.woff2" crossorigin>`;
};

export const jsonld = [
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": "https://integrationnode.com/gmail-odoo/#software",
        "name": "Odoo Integration for Gmail",
        "description": "Chrome extension that brings Odoo CRM directly into Gmail. View contacts, opportunities, tasks and tickets. Log emails with attachments.",
        "applicationCategory": "BusinessApplication",
        "applicationSubCategory": "CRM Integration",
        "operatingSystem": "Chrome Browser",
        "datePublished": "2025-11-22T00:00:00+00:00",
        "dateModified": "2026-02-22T00:00:00+00:00",
        "url": "https://integrationnode.com/gmail-odoo/",
        "downloadUrl": "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm",
        "installUrl": "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm",
        "image": "https://integrationnode.com/gmail-odoo/assets/og-image.png",
        "screenshot": "https://integrationnode.com/gmail-odoo/assets/hero-screenshot.png",
        "featureList": [
          "View Odoo contacts in Gmail",
          "CRM opportunities with revenue and stage",
          "Project tasks with status",
          "Support tickets with priority",
          "Log emails to Odoo with attachments",
          "Create contacts, opportunities, tasks from Gmail",
          "Real-time search across records",
          "Works with Odoo.sh and self-hosted"
        ],
        "offers": [
          {
            "@type": "Offer",
            "name": "Free Plan",
            "price": "0",
            "priceCurrency": "USD",
            "description": "5 records per section, basic email logging"
          },
          {
            "@type": "Offer",
            "name": "Plus Plan",
            "price": "19",
            "priceCurrency": "USD",
            "priceValidUntil": "2027-12-31",
            "description": "Every record in each section, real-time search, multi-company, financial insights, priority support"
          }
        ],
        "author": {
          "@id": "https://integrationnode.com/gmail-odoo/#organization"
        },
        "publisher": {
          "@id": "https://integrationnode.com/gmail-odoo/#organization"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "5",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "5",
          "reviewCount": "5"
        },
        "review": [
          {
            "@type": "Review",
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5",
              "bestRating": "5",
              "worstRating": "1"
            },
            "author": {
              "@type": "Person",
              "name": "Perry Caplan"
            },
            "datePublished": "2026-04-24",
            "reviewBody": "Solves so much in our email-heavy workflow.",
            "publisher": {
              "@type": "Organization",
              "name": "Chrome Web Store"
            }
          },
          {
            "@type": "Review",
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5",
              "bestRating": "5",
              "worstRating": "1"
            },
            "author": {
              "@type": "Person",
              "name": "Julian Rodriguez"
            },
            "datePublished": "2026-06-30",
            "reviewBody": "Since I discovered the Odoo - Gmail integration I work in a much more comfortable, agile way and without duplicates, since I can log the emails that don't come directly into Odoo without wasting time. I'm very happy with the extension.",
            "publisher": {
              "@type": "Organization",
              "name": "Chrome Web Store"
            }
          },
          {
            "@type": "Review",
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5",
              "bestRating": "5",
              "worstRating": "1"
            },
            "author": {
              "@type": "Person",
              "name": "Yolanda Jareño"
            },
            "datePublished": "2026-07-13",
            "reviewBody": "I decided to update my review because, although at first I was using the free version — which already added value and gave me no trouble — the truth is that I'm delighted with the paid version. It helps enormously not to lose track of the many messages that were hard to file in the right place in Odoo without losing the thread. It's infinitely better than the one Odoo itself has developed. On top of that, every question I've had has been answered almost immediately, and my suggestions have been taken into account and get included in each update. I recommend it 100%",
            "publisher": {
              "@type": "Organization",
              "name": "Chrome Web Store"
            }
          },
          {
            "@type": "Review",
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5",
              "bestRating": "5",
              "worstRating": "1"
            },
            "author": {
              "@type": "Person",
              "name": "Herbert Denk"
            },
            "datePublished": "2026-07-24",
            "reviewBody": "So far it works perfectly. Installed a week ago.",
            "publisher": {
              "@type": "Organization",
              "name": "Chrome Web Store"
            }
          },
          {
            "@type": "Review",
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5",
              "bestRating": "5",
              "worstRating": "1"
            },
            "author": {
              "@type": "Person",
              "name": "Bharathi V.M"
            },
            "datePublished": "2026-08-20",
            "reviewBody": "Fantastic Plugin. Works like a charm!",
            "publisher": {
              "@type": "Organization",
              "name": "Chrome Web Store"
            }
          }
        ]
      },
      {
        "@type": "Organization",
        "@id": "https://integrationnode.com/gmail-odoo/#organization",
        "name": "IntegrationNode",
        "url": "https://integrationnode.com/gmail-odoo/",
        "email": "odoointegrations.team@gmail.com",
        "description": "Developer of productivity tools for Odoo ERP users"
      },
      {
        "@type": "WebSite",
        "@id": "https://integrationnode.com/gmail-odoo/#website",
        "url": "https://integrationnode.com/gmail-odoo/",
        "name": "Odoo Integration for Gmail",
        "description": "Official website for the Odoo Gmail Chrome Extension",
        "publisher": {
          "@id": "https://integrationnode.com/gmail-odoo/#organization"
        },
        "inLanguage": "en"
      },
      {
        "@type": "FAQPage",
        "@id": "https://integrationnode.com/gmail-odoo/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is Odoo Integration for Gmail free?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, the extension offers a free plan that includes viewing contacts, creating opportunities, tasks and tickets, and logging emails. The PLUS plan ($19/month) adds real-time search, more records per section, and advanced features."
            }
          },
          {
            "@type": "Question",
            "name": "Does it work with self-hosted Odoo instances?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, the extension works with both Odoo.sh and self-hosted Odoo instances without any code modifications. Just enter your Odoo URL to connect — you're already signed in to Odoo, so no API key is needed."
            }
          },
          {
            "@type": "Question",
            "name": "Which Odoo versions are supported?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The extension supports Odoo 14 and higher. It works with both Community and Enterprise editions."
            }
          },
          {
            "@type": "Question",
            "name": "What can I do with this Gmail-Odoo integration?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can view contact information from Odoo directly in Gmail, create and view CRM opportunities, manage project tasks, handle helpdesk tickets, and log emails to Odoo records with one click."
            }
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://integrationnode.com/gmail-odoo/"
          }
        ]
      }
    ]
  }
];

export const cuerpo = (ctx) => {
  const { t } = ctx;
  const p = prefijo(ctx);
  return html`
    <main>

    <!-- Hero Section -->
    <header class="hero">
        <div class="container">
            <div class="hero-content">
                <h1>${t("hero.title")}</h1>
                <p class="subtitle">${t("hero.subtitle")}</p>
                <p class="hero-badge">${t("hero.badge")}</p>
                <div class="cta-buttons">
                    <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&amp;utm_medium=web&amp;utm_campaign=site&amp;utm_content=home_hero" target="_blank" class="btn btn-primary">${t("hero.getExtension")}</a>
                    <a href="#features" class="btn btn-secondary">${t("hero.learnMore")}</a>
                </div>
                <a class="cws-featured" href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&amp;utm_medium=web&amp;utm_campaign=site&amp;utm_content=home_hero_badge" target="_blank" rel="noopener" title="${t("hero.featured.tooltip")}">
                    <span class="material-symbols-outlined" aria-hidden="true">workspace_premium</span>
                    <span>${t("hero.featured.label")}</span>
                </a>
            </div>
            <div class="hero-image">
                <div class="browser-frame">
                    <div class="browser-toolbar">
                        <span class="browser-dot" style="background:#FF5F57"></span>
                        <span class="browser-dot" style="background:#FEBC2E"></span>
                        <span class="browser-dot" style="background:#28C840"></span>
                        <span class="browser-address">mail.google.com</span>
                    </div>
                    <img src="${p}assets/hero-screenshot.webp" alt="Odoo Integration for Gmail — sidebar showing contact info, CRM opportunities, and tasks inside Gmail" loading="eager" fetchpriority="high" width="1418" height="952">
                </div>
            </div>
        </div>
    </header>

    <!-- Compatibility Bar -->
    <section class="compatibility">
        <div class="container">
            <p class="compatibility-title">${t("compatibility.title")}</p>
            <div class="compatibility-badges">
                <span class="compat-badge">
                    <span class="material-symbols-outlined">verified</span>
                    <span>${t("compatibility.odooVersions")}</span>
                </span>
                <span class="compat-divider"></span>
                <span class="compat-badge">
                    <span class="material-symbols-outlined">groups</span>
                    <span>${t("compatibility.community")}</span>
                </span>
                <span class="compat-badge">
                    <span class="material-symbols-outlined">workspace_premium</span>
                    <span>${t("compatibility.enterprise")}</span>
                </span>
                <span class="compat-divider"></span>
                <span class="compat-badge">
                    <span class="material-symbols-outlined">language</span>
                    <span><span>${t("compatibility.online")}</span> <span class="compat-note">${t("compatibility.onlineNote")}</span></span>
                </span>
                <span class="compat-badge">
                    <span class="material-symbols-outlined">cloud</span>
                    <span>${t("compatibility.odooSh")}</span>
                </span>
                <span class="compat-badge">
                    <span class="material-symbols-outlined">dns</span>
                    <span>${t("compatibility.selfHosted")}</span>
                </span>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="features">
        <div class="container">
            <h2>${t("features.title")}</h2>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <span class="material-symbols-outlined">person</span>
                    </div>
                    <h3>${t("features.instant.title")}</h3>
                    <p>${t("features.instant.description")}</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <span class="material-symbols-outlined">dashboard</span>
                    </div>
                    <h3>${t("features.records.title")}</h3>
                    <p>${t("features.records.description")}</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <span class="material-symbols-outlined">mail</span>
                    </div>
                    <h3>${t("features.emailLogging.title")}</h3>
                    <p>${t("features.emailLogging.description")}</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <span class="material-symbols-outlined">sync</span>
                    </div>
                    <h3>${t("features.autoLogging.title")}</h3>
                    <p>${t("features.autoLogging.description")}</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <span class="material-symbols-outlined">business</span>
                    </div>
                    <h3>${t("features.multiCompany.title")}</h3>
                    <p>${t("features.multiCompany.description")}</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Interactive Demos Section -->
    <section class="demos" id="demo">
        <div class="container">
            <h2>${t("demos.title")}</h2>
            <p class="section-subtitle">${t("demos.subtitle")}</p>

            <!-- Carousel Container -->
            <div class="demo-carousel">
                <!-- Previous Button -->
                <button class="carousel-btn carousel-prev" aria-label="Previous demos">
                    <span class="material-symbols-outlined">chevron_left</span>
                </button>

                <!-- Carousel Track Container -->
                <div class="carousel-track-container">
                    <div class="carousel-track">

                        <!-- Demo 1: Initial Setup -->
                        <div class="demo-card">
                            <div class="demo-media">
                                <img class="demo-still" src="${p}assets/demos/setup-initial-thumb.webp" alt="Initial setup demo" loading="eager">
                                <video class="demo-gif" muted loop playsinline preload="none" aria-label="Initial setup animation">
                                    <source src="${p}assets/demos/setup-initial.mp4" type="video/mp4">
                                </video>
                            </div>
                            <div class="demo-info">
                                <h3><span class="material-symbols-outlined">settings</span> <span>${t("demos.setup.title")}</span></h3>
                                <p>${t("demos.setup.description")}</p>
                                <span class="demo-badge">${t("demos.setup.badge")}</span>
                            </div>
                        </div>

                        <!-- Demo 2: Recent Activities -->
                        <div class="demo-card">
                            <div class="demo-media">
                                <img class="demo-still" src="${p}assets/demos/recent-activities-thumb.webp" alt="Messages in Odoo demo" loading="lazy">
                                <video class="demo-gif" muted loop playsinline preload="none" aria-label="Messages in Odoo animation">
                                    <source src="${p}assets/demos/recent-activities.mp4" type="video/mp4">
                                </video>
                            </div>
                            <div class="demo-info">
                                <h3><span class="material-symbols-outlined">history</span> <span>${t("demos.recentActivities.title")}</span></h3>
                                <p>${t("demos.recentActivities.description")}</p>
                                <span class="demo-badge plus">${t("demos.recentActivities.badge")}</span>
                            </div>
                        </div>

                        <!-- Demo 3: Real-time Search -->
                        <div class="demo-card">
                            <div class="demo-media">
                                <img class="demo-still" src="${p}assets/demos/search-and-log-thumb.webp" alt="Real-time search demo" loading="lazy">
                                <video class="demo-gif" muted loop playsinline preload="none" aria-label="Real-time search animation">
                                    <source src="${p}assets/demos/search-and-log.mp4" type="video/mp4">
                                </video>
                            </div>
                            <div class="demo-info">
                                <h3><span class="material-symbols-outlined">search</span> <span>${t("demos.search.title")}</span></h3>
                                <p>${t("demos.search.description")}</p>
                                <span class="demo-badge plus">${t("demos.search.badge")}</span>
                            </div>
                        </div>

                        <!-- Demo 4: Contact & Company Tabs -->
                        <div class="demo-card">
                            <div class="demo-media">
                                <img class="demo-still" src="${p}assets/demos/contact-company-tabs-thumb.webp" alt="Contact and company tabs demo" loading="lazy">
                                <video class="demo-gif" muted loop playsinline preload="none" aria-label="Contact and company tabs animation">
                                    <source src="${p}assets/demos/contact-company-tabs.mp4" type="video/mp4">
                                </video>
                            </div>
                            <div class="demo-info">
                                <h3><span class="material-symbols-outlined">tab</span> <span>${t("demos.companyTabs.title")}</span></h3>
                                <p>${t("demos.companyTabs.description")}</p>
                                <span class="demo-badge plus">${t("demos.companyTabs.badge")}</span>
                            </div>
                        </div>

                        <!-- Demo 5: Switch Between Contacts -->
                        <div class="demo-card">
                            <div class="demo-media">
                                <img class="demo-still" src="${p}assets/demos/switch-between-contacts-in-email-thumb.webp" alt="Switch between contacts demo" loading="lazy">
                                <video class="demo-gif" muted loop playsinline preload="none" aria-label="Switch between contacts animation">
                                    <source src="${p}assets/demos/switch-between-contacts-in-email.mp4" type="video/mp4">
                                </video>
                            </div>
                            <div class="demo-info">
                                <h3><span class="material-symbols-outlined">swap_horiz</span> <span>${t("demos.switchContacts.title")}</span></h3>
                                <p>${t("demos.switchContacts.description")}</p>
                                <span class="demo-badge plus">${t("demos.switchContacts.badge")}</span>
                            </div>
                        </div>

                        <!-- Demo 6: Create Contact -->
                        <div class="demo-card">
                            <div class="demo-media">
                                <img class="demo-still" src="${p}assets/demos/create-contact-thumb.webp" alt="Create contact demo" loading="lazy">
                                <video class="demo-gif" muted loop playsinline preload="none" aria-label="Create contact animation">
                                    <source src="${p}assets/demos/create-contact.mp4" type="video/mp4">
                                </video>
                            </div>
                            <div class="demo-info">
                                <h3><span class="material-symbols-outlined">person_add</span> <span>${t("demos.createContact.title")}</span></h3>
                                <p>${t("demos.createContact.description")}</p>
                                <span class="demo-badge">${t("demos.createContact.badge")}</span>
                            </div>
                        </div>

                    </div>
                </div>

                <!-- Next Button -->
                <button class="carousel-btn carousel-next" aria-label="Next demos">
                    <span class="material-symbols-outlined">chevron_right</span>
                </button>
            </div>
        </div>
    </section>

    <!-- How It Works -->
    <section class="how-it-works">
        <div class="container">
            <h2>${t("howItWorks.title")}</h2>
            <p class="section-subtitle">${t("howItWorks.subtitle")}</p>
            <div class="steps">
                <div class="step">
                    <div class="step-number">1</div>
                    <div class="step-icon">
                        <span class="material-symbols-outlined">download</span>
                    </div>
                    <h3>${t("howItWorks.step1.title")}</h3>
                    <p>${t("howItWorks.step1.description")}</p>
                </div>
                <div class="step-connector">
                    <span class="material-symbols-outlined">arrow_forward</span>
                </div>
                <div class="step">
                    <div class="step-number">2</div>
                    <div class="step-icon">
                        <span class="material-symbols-outlined">link</span>
                    </div>
                    <h3>${t("howItWorks.step2.title")}</h3>
                    <p>${t("howItWorks.step2.description")}</p>
                </div>
                <div class="step-connector">
                    <span class="material-symbols-outlined">arrow_forward</span>
                </div>
                <div class="step">
                    <div class="step-number">3</div>
                    <div class="step-icon">
                        <span class="material-symbols-outlined">inbox</span>
                    </div>
                    <h3>${t("howItWorks.step3.title")}</h3>
                    <p>${t("howItWorks.step3.description")}</p>
                </div>
            </div>
            <div class="steps-cta">
                <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&amp;utm_medium=web&amp;utm_campaign=site&amp;utm_content=home_howitworks" target="_blank" class="btn btn-primary">${t("howItWorks.cta")}</a>
            </div>
            <p class="how-it-works-note">${t("howItWorks.sessionNote")}</p>
        </div>
    </section>

    <!-- Social Proof -->
    <section class="social-proof">
        <div class="container">
            <p class="social-proof-headline">${t("socialProof.headline")}</p>
            <div class="social-proof-stats">
                <div class="social-proof-stat">
                    <span class="social-proof-number" id="cws-user-count">&mdash;</span>
                    <span class="social-proof-label">${t("socialProof.usersLabel")}</span>
                </div>
                <div class="social-proof-stat" id="cws-countries-stat" style="display:none">
                    <span class="social-proof-number" id="cws-country-count">&mdash;</span>
                    <span class="social-proof-label">${t("socialProof.countriesLabel")}</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials -->
    <section class="testimonials" id="testimonials">
        <div class="container">
            <h2 id="testimonials-title">${t("testimonials.title")}</h2>
            <p class="section-subtitle">${t("testimonials.subtitle")}</p>
            <div class="testimonials-grid" role="region" aria-labelledby="testimonials-title" tabindex="0">
                <figure class="testimonial-card">
                    <div class="testimonial-rating" aria-label="5 out of 5 stars">
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                    </div>
                    <blockquote class="testimonial-quote">
                        <p>${t("testimonials.items.perryCaplan.quote")}</p>
                    </blockquote>
                    <button class="testimonial-readmore" type="button" aria-expanded="false" hidden>
                        <span class="readmore-more">${t("testimonials.readMore")}</span>
                        <span class="readmore-less">${t("testimonials.readLess")}</span>
                    </button>
                    <figcaption class="testimonial-meta">
                        <span class="testimonial-author">${t("testimonials.items.perryCaplan.author")}</span>
                        <span class="testimonial-source">
                            <span class="material-symbols-outlined">verified</span>
                            <span>${t("testimonials.items.perryCaplan.source")}</span>
                        </span>
                        <time class="testimonial-date">${t("testimonials.items.perryCaplan.date")}</time>
                    </figcaption>
                </figure>
                <figure class="testimonial-card">
                    <div class="testimonial-rating" aria-label="5 out of 5 stars">
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                    </div>
                    <blockquote class="testimonial-quote">
                        <p>${t("testimonials.items.julianRodriguez.quote")}</p>
                    </blockquote>
                    <button class="testimonial-readmore" type="button" aria-expanded="false" hidden>
                        <span class="readmore-more">${t("testimonials.readMore")}</span>
                        <span class="readmore-less">${t("testimonials.readLess")}</span>
                    </button>
                    <figcaption class="testimonial-meta">
                        <span class="testimonial-author">${t("testimonials.items.julianRodriguez.author")}</span>
                        <span class="testimonial-source">
                            <span class="material-symbols-outlined">verified</span>
                            <span>${t("testimonials.items.julianRodriguez.source")}</span>
                        </span>
                        <time class="testimonial-date">${t("testimonials.items.julianRodriguez.date")}</time>
                    </figcaption>
                </figure>
                <figure class="testimonial-card">
                    <div class="testimonial-rating" aria-label="5 out of 5 stars">
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                    </div>
                    <blockquote class="testimonial-quote">
                        <p>${t("testimonials.items.yolandaJareno.quote")}</p>
                    </blockquote>
                    <button class="testimonial-readmore" type="button" aria-expanded="false" hidden>
                        <span class="readmore-more">${t("testimonials.readMore")}</span>
                        <span class="readmore-less">${t("testimonials.readLess")}</span>
                    </button>
                    <figcaption class="testimonial-meta">
                        <span class="testimonial-author">${t("testimonials.items.yolandaJareno.author")}</span>
                        <span class="testimonial-source">
                            <span class="material-symbols-outlined">verified</span>
                            <span>${t("testimonials.items.yolandaJareno.source")}</span>
                        </span>
                        <time class="testimonial-date">${t("testimonials.items.yolandaJareno.date")}</time>
                    </figcaption>
                </figure>
                <figure class="testimonial-card">
                    <div class="testimonial-rating" aria-label="5 out of 5 stars">
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                    </div>
                    <blockquote class="testimonial-quote">
                        <p>${t("testimonials.items.herbertDenk.quote")}</p>
                    </blockquote>
                    <button class="testimonial-readmore" type="button" aria-expanded="false" hidden>
                        <span class="readmore-more">${t("testimonials.readMore")}</span>
                        <span class="readmore-less">${t("testimonials.readLess")}</span>
                    </button>
                    <figcaption class="testimonial-meta">
                        <span class="testimonial-author">${t("testimonials.items.herbertDenk.author")}</span>
                        <span class="testimonial-source">
                            <span class="material-symbols-outlined">verified</span>
                            <span>${t("testimonials.items.herbertDenk.source")}</span>
                        </span>
                        <time class="testimonial-date">${t("testimonials.items.herbertDenk.date")}</time>
                    </figcaption>
                </figure>
                <figure class="testimonial-card">
                    <div class="testimonial-rating" aria-label="5 out of 5 stars">
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                        <span class="material-symbols-outlined">star</span>
                    </div>
                    <blockquote class="testimonial-quote">
                        <p>${t("testimonials.items.bharathiVm.quote")}</p>
                    </blockquote>
                    <button class="testimonial-readmore" type="button" aria-expanded="false" hidden>
                        <span class="readmore-more">${t("testimonials.readMore")}</span>
                        <span class="readmore-less">${t("testimonials.readLess")}</span>
                    </button>
                    <figcaption class="testimonial-meta">
                        <span class="testimonial-author">${t("testimonials.items.bharathiVm.author")}</span>
                        <span class="testimonial-source">
                            <span class="material-symbols-outlined">verified</span>
                            <span>${t("testimonials.items.bharathiVm.source")}</span>
                        </span>
                        <time class="testimonial-date">${t("testimonials.items.bharathiVm.date")}</time>
                    </figcaption>
                </figure>
            </div>
        </div>
    </section>

    <!-- Pricing Section -->
    <section class="pricing">
        <div class="container">
            <h2>${t("pricing.title")}</h2>
            <p class="section-subtitle">${t("pricing.subtitle")}</p>
            <div class="pricing-grid">
                <div class="pricing-card">
                    <h3>${t("pricing.free.name")}</h3>
                    <div class="price">$0<span>${t("pricing.perMonth")}</span></div>
                    <ul class="features-list">
                        <li>${t("pricing.free.feature1")}</li>
                        <li>${t("pricing.free.feature2")}</li>
                        <li>${t("pricing.free.feature3")}</li>
                        <li>${t("pricing.free.feature4")}</li>
                        <li>${t("pricing.free.feature5")}</li>
                        <li>${t("pricing.free.feature6")}</li>
                    </ul>
                    <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&amp;utm_medium=web&amp;utm_campaign=site&amp;utm_content=home_pricing_free" target="_blank" class="btn btn-outline">${t("pricing.free.cta")}</a>
                </div>
                <div class="pricing-card featured">
                    <div class="badge">${t("pricing.plus.badge")}</div>
                    <h3>${t("pricing.plus.name")}</h3>
                    <div class="price"><s class="price-anchor" hidden><span class="sr-only">${t("pricing.previousPrice")}</span><span class="anchor-currency">$</span><span data-plan="plus" data-anchor="monthly">19</span></s><span class="currency">$</span><span class="amount" data-plan="plus" data-price="monthly" data-price-format="large">19</span><span>${t("pricing.perMonth")}</span></div>
                    <span class="save-badge regional-badge" data-plan="plus" data-save="monthly" hidden>${t("pricing.savePercent")}</span>
                    <p class="tax-note">${t("pricing.taxNote")}</p>
                    <div class="price-annual"><span>${t("pricing.plus.or")}</span> <s class="price-anchor" hidden><span class="sr-only">${t("pricing.previousPrice")}</span><span class="anchor-currency">$</span><span data-plan="plus" data-anchor="annualList">228</span></s>$<span data-plan="plus" data-price="annual" data-price-format="text">182.40</span><span>${t("pricing.plus.perYear")}</span> <span class="save-badge" data-save-fallback>${t("pricing.plus.save")}</span> <span class="save-badge" data-plan="plus" data-save="annual" hidden>${t("pricing.savePercent")}</span></div>
                    <ul class="features-list">
                        <li>${t("pricing.plus.feature1")}</li>
                        <li>${t("pricing.plus.feature2")}</li>
                        <li>${t("pricing.plus.feature3")}</li>
                        <li>${t("pricing.plus.feature4")}</li>
                        <li>${t("pricing.plus.feature5")}</li>
                        <li>${t("pricing.plus.feature6")}</li>
                        <li>${t("pricing.plus.feature7")}</li>
                        <li>${t("pricing.plus.feature8")}</li>
                        <li>${t("pricing.plus.feature9")}</li>
                    </ul>
                    <a href="pricing.html#full-comparison" class="see-full-comparison">${t("pricing.plus.seeFullComparison")}</a>
                    <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&amp;utm_medium=web&amp;utm_campaign=site&amp;utm_content=home_pricing_plus" target="_blank" class="btn btn-primary">${t("pricing.plus.cta")}</a>
                </div>
            </div>
            <div class="pricing-footer">
                <p><span>${t("pricing.teamQuestion")}</span> <a href="pricing.html">${t("pricing.viewPlans")}</a> <span>${t("pricing.or")}</span> <a href="mailto:odoointegrations.team@gmail.com">${t("pricing.contactUs")}</a></p>
            </div>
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

    <!-- Demo Lightbox -->
    <div id="demo-lightbox" class="demo-lightbox" aria-hidden="true" role="dialog" aria-modal="true">
        <div class="demo-lightbox-backdrop"></div>
        <div class="demo-lightbox-content">
            <video class="demo-lightbox-image" controls loop muted playsinline></video>
        </div>
    </div>

    
    

    
    ${idiomaScript()}
    
    
    
    
    
    
    <!-- Scroll Animations -->
    <script>
    (function() {
        var steps = document.querySelector('.steps');
        if (!steps) return;
        new IntersectionObserver(function(entries) {
            entries.forEach(function(e) {
                if (e.isIntersecting) { e.target.classList.add('in-view'); }
            });
        }, { threshold: 0.3 }).observe(steps);
    })();
    </script>
    
    
`;
};
