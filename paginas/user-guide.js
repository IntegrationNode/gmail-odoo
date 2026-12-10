// Página user-guide.html de la web (spec 122: convertida una vez desde static-i18n). Se edita aquí: el HTML en las
// plantillas html``, los textos como ${t('clave')} en locales/<idioma>.json.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '../sitio/prefijo.js';
import { idiomaScript } from '../sitio/idioma.js';

export const ruta = "user-guide.html";
export const prioridad = "0.8";
export const frecuencia = "monthly";
export const activa = "guide";
export const urlBoton = "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&utm_medium=web&utm_campaign=site&utm_content=userguide_navbar";
export const pieConServicios = true;
export const precios = false;
export const ogTipo = "article";
export const scripts = ["nav-menu.js"];

export const meta = (t) => ({
  descripcion: t("meta.userGuide.description"),
  ogTitulo: t("meta.userGuide.ogTitle"),
  ogDescripcion: t("meta.userGuide.ogDescription"),
  twitterTitulo: t("meta.userGuide.twitterTitle"),
  twitterDescripcion: t("meta.userGuide.twitterDescription"),
  titulo: t("meta.userGuide.title"),
});

export const estilo = raw(`
    <style>
        .guide-page { padding: var(--spacing-xl) 0; background: var(--color-bg); min-height: 70vh; }
        .guide-header { text-align: center; margin-bottom: var(--spacing-lg); }
        .guide-header h1 { margin-bottom: var(--spacing-xs); }
        .guide-header p { color: var(--color-text-light); font-size: 1.125rem; }
        .guide-content { display: flex; gap: 2rem; max-width: 1200px; margin: 0 auto; align-items: flex-start; }
        .guide-nav { background: white; border-radius: var(--radius-lg); padding: var(--spacing-md); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm); position: sticky; top: 100px; width: 240px; flex-shrink: 0; height: fit-content; }
        .guide-nav h2 { font-size: 1.1rem; margin-bottom: var(--spacing-sm); color: var(--color-primary); }
        .guide-nav ul { display: flex; flex-direction: column; gap: 0.25rem; list-style: none; padding: 0; margin: 0; }
        .guide-nav a { color: var(--color-text); text-decoration: none; padding: 0.5rem 0.75rem; border-radius: var(--radius-sm); display: flex; align-items: center; gap: 0.5rem; transition: all var(--transition-base); font-size: 0.9rem; }
        .guide-nav a:hover { background: var(--color-bg-highlight); color: var(--color-primary); }
        .guide-main { flex: 1; min-width: 0; }
        .guide-nav .material-symbols-outlined { font-size: 18px; color: var(--color-primary); }
        .guide-section { background: white; border-radius: var(--radius-lg); padding: var(--spacing-lg); margin-bottom: var(--spacing-md); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm); scroll-margin-top: 100px; }
        .guide-nav a.active { background: var(--color-bg-highlight); color: var(--color-primary); font-weight: 500; }
        .guide-section h2 { color: var(--color-primary); font-size: 1.5rem; margin-bottom: var(--spacing-md); padding-bottom: var(--spacing-sm); border-bottom: 2px solid var(--color-border); display: flex; align-items: center; gap: 0.5rem; }
        .guide-section h3 { color: var(--color-text); font-size: 1.25rem; margin-top: var(--spacing-md); margin-bottom: var(--spacing-sm); }
        .guide-section h4 { color: var(--color-text); font-size: 1rem; margin-top: var(--spacing-sm); margin-bottom: var(--spacing-xs); }
        .guide-section p { margin-bottom: var(--spacing-sm); line-height: 1.7; }
        .guide-section ul, .guide-section ol { margin-left: 1.5rem; margin-bottom: var(--spacing-sm); }
        .guide-section li { margin-bottom: 0.5rem; line-height: 1.6; }
        .guide-section code { background: var(--color-bg-highlight); padding: 0.125rem 0.375rem; border-radius: var(--radius-sm); font-family: monospace; font-size: 0.875rem; }
        .feature-badge { display: inline-block; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; }
        .badge-free { background: #DCFCE7; color: #166534; }
        .badge-plus { background: var(--color-badge); color: var(--color-badge-text); }
        .info-box { background: var(--color-bg-highlight); border-left: 4px solid var(--color-primary); padding: var(--spacing-sm); border-radius: var(--radius-sm); margin: var(--spacing-sm) 0; }
        .info-box ol { margin: 0.5rem 0 0.5rem 1.5rem; }
        .info-box.warning { border-left-color: #F59E0B; background: #FEF3C7; }
        .info-box strong { color: var(--color-primary); }
        .info-box.warning strong { color: #92400E; }
        .comparison-table { width: 100%; border-collapse: collapse; margin: var(--spacing-sm) 0; }
        .comparison-table th, .comparison-table td { padding: 0.75rem; text-align: left; border-bottom: 1px solid var(--color-border); }
        .comparison-table th { background: var(--color-bg-highlight); font-weight: 600; }
        .steps-list { counter-reset: step-counter; list-style: none; padding: 0; }
        .steps-list li { counter-increment: step-counter; padding-left: 2.5rem; position: relative; margin-bottom: var(--spacing-sm); }
        .steps-list li::before { content: counter(step-counter); position: absolute; left: 0; top: 0; width: 1.75rem; height: 1.75rem; background: var(--color-primary); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.875rem; font-weight: 600; }
        .faq-item { margin-bottom: var(--spacing-sm); }
        .faq-item h4 { color: var(--color-primary); margin-bottom: 0.25rem; }
        @media (max-width: 1024px) { .guide-content { flex-direction: column; } .guide-nav { position: static; width: 100%; } .guide-nav ul { flex-direction: row; flex-wrap: wrap; gap: 0.5rem; } .guide-nav a { padding: 0.5rem 1rem; } }
        @media (max-width: 768px) { .guide-header h1 { font-size: 2rem; } .guide-section { padding: var(--spacing-md); } }
    </style>`);

export const jsonld = [
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": "https://integrationnode.com/gmail-odoo/user-guide.html#article",
        "headline": "Odoo Integration for Gmail - Complete User Guide",
        "description": "Step-by-step guide to install, configure, and use Odoo Integration for Gmail. Learn about email logging, CRM features, tasks, tickets, and troubleshooting.",
        "datePublished": "2025-11-22T00:00:00+00:00",
        "dateModified": "2026-08-23T00:00:00+00:00",
        "author": {
          "@id": "https://integrationnode.com/gmail-odoo/#organization"
        },
        "publisher": {
          "@id": "https://integrationnode.com/gmail-odoo/#organization"
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://integrationnode.com/gmail-odoo/user-guide.html"
        },
        "keywords": [
          "odoo gmail setup",
          "odoo gmail configuration",
          "odoo gmail tutorial",
          "odoo extension guide"
        ],
        "articleSection": "Documentation",
        "inLanguage": "en",
        "proficiencyLevel": "Beginner"
      },
      {
        "@type": "HowTo",
        "name": "How to Set Up Odoo Integration for Gmail",
        "description": "Quick setup guide for the Odoo Gmail Chrome extension",
        "totalTime": "PT2M",
        "estimatedCost": {
          "@type": "MonetaryAmount",
          "currency": "USD",
          "value": "0"
        },
        "step": [
          {
            "@type": "HowToStep",
            "position": 1,
            "name": "Install Extension",
            "text": "Visit Chrome Web Store and click 'Add to Chrome' to install Odoo Integration for Gmail.",
            "url": "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm"
          },
          {
            "@type": "HowToStep",
            "position": 2,
            "name": "Enter Odoo URL",
            "text": "Open Gmail, click the extension icon, and enter your Odoo instance URL (e.g., https://yourcompany.odoo.com)."
          },
          {
            "@type": "HowToStep",
            "position": 3,
            "name": "Sign in to Odoo",
            "text": "Open your Odoo instance in the same browser and sign in. The extension connects using your active Odoo session."
          },
          {
            "@type": "HowToStep",
            "position": 4,
            "name": "Connect",
            "text": "Click Connect and the extension verifies your active session — no API key required. You're ready to use Odoo from Gmail!"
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
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "User Guide",
            "item": "https://integrationnode.com/gmail-odoo/user-guide.html"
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

    <!-- Guide Content -->
    <section class="guide-page">
        <div class="container">
            <div class="guide-header">
                <h1>${t("userGuide.header.title")}</h1>
                <p>${t("userGuide.header.subtitle")}</p>
            </div>

            <div class="guide-content">
                <!-- Table of Contents -->
                <nav class="guide-nav">
                    <h2>${t("userGuide.quickNav")}</h2>
                    <ul>
                        <li><a href="#installation"><span class="material-symbols-outlined">download</span> <span>${t("userGuide.nav.installation")}</span></a></li>
                        <li><a href="#configuration"><span class="material-symbols-outlined">settings</span> <span>${t("userGuide.nav.configuration")}</span></a></li>
                        <li><a href="#features"><span class="material-symbols-outlined">star</span> <span>${t("userGuide.nav.features")}</span></a></li>
                        <li><a href="#subscription"><span class="material-symbols-outlined">credit_card</span> <span>${t("userGuide.nav.subscription")}</span></a></li>
                        <li><a href="#team"><span class="material-symbols-outlined">groups</span> <span>${t("userGuide.nav.team")}</span></a></li>
                        <li><a href="#email-logging"><span class="material-symbols-outlined">mail</span> <span>${t("userGuide.nav.emailLogging")}</span></a></li>
                        <li><a href="#record-menu"><span class="material-symbols-outlined">more_vert</span> <span>${t("userGuide.nav.recordMenu")}</span></a></li>
                        <li><a href="#autolog"><span class="material-symbols-outlined">sync</span> <span>${t("userGuide.nav.autolog")}</span></a></li>
                        <li><a href="#related-contacts"><span class="material-symbols-outlined">groups</span> <span>${t("userGuide.nav.relatedContacts")}</span></a></li>
                        <li><a href="#recent-activities"><span class="material-symbols-outlined">history</span> <span>${t("userGuide.nav.recentActivities")}</span></a></li>
                        <li><a href="#opportunities"><span class="material-symbols-outlined">handshake</span> <span>${t("userGuide.nav.opportunities")}</span></a></li>
                        <li><a href="#quotations"><span class="material-symbols-outlined">request_quote</span> <span>${t("userGuide.nav.quotations")}</span></a></li>
                        <li><a href="#sales-orders"><span class="material-symbols-outlined">receipt_long</span> <span>${t("userGuide.nav.salesOrders")}</span></a></li>
                        <li><a href="#tasks-tickets"><span class="material-symbols-outlined">task</span> <span>${t("userGuide.nav.tasksTickets")}</span></a></li>
                        <li><a href="#financial"><span class="material-symbols-outlined">account_balance</span> <span>${t("userGuide.nav.financial")}</span></a></li>
                        <li><a href="#notifications"><span class="material-symbols-outlined">notifications</span> <span>${t("userGuide.nav.notifications")}</span></a></li>
                        <li><a href="#multi-company"><span class="material-symbols-outlined">business</span> <span>${t("userGuide.nav.multiCompany")}</span></a></li>
                        <li><a href="#troubleshooting"><span class="material-symbols-outlined">help</span> <span>${t("userGuide.nav.troubleshooting")}</span></a></li>
                        <li><a href="#faq"><span class="material-symbols-outlined">quiz</span> <span>${t("userGuide.nav.faq")}</span></a></li>
                    </ul>
                </nav>

                <div class="guide-main">
                <!-- Quick Start Callout -->
                <div class="info-box">
                    <strong>${t("userGuide.quickStart.title")}</strong>
                    <ol>
                        <li>${t("userGuide.quickStart.step1")}</li>
                        <li>${t("userGuide.quickStart.step2")}</li>
                        <li>${t("userGuide.quickStart.step3")}</li>
                    </ol>
                    <span>${t("userGuide.quickStart.outro")}</span>
                </div>

                <!-- Installation Section -->
                <section id="installation" class="guide-section">
                    <h2><span class="material-symbols-outlined">download</span> <span>${t("userGuide.installation.title")}</span></h2>
                    <h3>${t("userGuide.installation.prerequisites")}</h3>
                    <ul>
                        <li><strong>${t("userGuide.installation.chromeLabel")}</strong>: <span>${t("userGuide.installation.chromeVersion")}</span></li>
                        <li><strong>${t("userGuide.installation.odooLabel")}</strong>: <span>${t("userGuide.installation.odooVersion")}</span></li>
                    </ul>
                    <h3>${t("userGuide.installation.stepsTitle")}</h3>
                    <ol class="steps-list">
                        <li><strong>${t("userGuide.installation.step1Title")}</strong><br><span>${t("userGuide.installation.step1Desc")}</span></li>
                        <li><strong>${t("userGuide.installation.step2Title")}</strong><br><span>${t("userGuide.installation.step2Desc")}</span></li>
                        <li><strong>${t("userGuide.installation.step3Title")}</strong><br><span>${t("userGuide.installation.step3Desc")}</span></li>
                        <li><strong>${t("userGuide.installation.step4Title")}</strong><br><span>${t("userGuide.installation.step4Desc")}</span></li>
                    </ol>
                    <div class="info-box">
                        <strong>${t("userGuide.installation.noteTitle")}</strong> <span>${t("userGuide.installation.noteDesc")}</span>
                    </div>
                </section>

                <!-- Configuration Section -->
                <section id="configuration" class="guide-section">
                    <h2><span class="material-symbols-outlined">settings</span> <span>${t("userGuide.configuration.title")}</span></h2>
                    <h3>${t("userGuide.configuration.firstTimeSetup")}</h3>
                    <ol class="steps-list">
                        <li><strong>${t("userGuide.configuration.step1Title")}</strong><br><span>${t("userGuide.configuration.step1Desc")}</span></li>
                        <li><strong>${t("userGuide.configuration.step2Title")}</strong><br><span>${t("userGuide.configuration.step2Desc")}</span></li>
                        <li><strong>${t("userGuide.configuration.step3Title")}</strong><br><span>${t("userGuide.configuration.step3Desc")}</span></li>
                        <li><strong>${t("userGuide.configuration.step4Title")}</strong><br><span>${t("userGuide.configuration.step4Desc")}</span></li>
                    </ol>
                    <div class="warning-box" style="background: #e8f4f8; border-color: #0288d1;">
                        <span class="material-symbols-outlined" style="color: #0288d1;">info</span>
                        <span><span>${t("userGuide.configuration.versionNote")}</span> <a href="blog/odoo-api-key-setup.html">${t("userGuide.configuration.versionNoteLink")}</a></span>
                    </div>
                    <h3>${t("userGuide.configuration.updateTitle")}</h3>
                    <p>${t("userGuide.configuration.updateDesc")}</p>
                    <ol>
                        <li>${t("userGuide.configuration.updateStep1")}</li>
                        <li>${t("userGuide.configuration.updateStep2")}</li>
                        <li>${t("userGuide.configuration.updateStep3")}</li>
                    </ol>
                    <p>${t("userGuide.configuration.updateApiKeyNote")}</p>
                    <h3>${t("userGuide.configuration.autoOpenTitle")}</h3>
                    <p>${t("userGuide.configuration.autoOpenDesc")}</p>
                </section>

                <!-- Features Overview Section -->
                <section id="features" class="guide-section">
                    <h2><span class="material-symbols-outlined">star</span> <span>${t("userGuide.features.title")}</span></h2>
                    <h3><span>${t("userGuide.features.freePlanTitle")}</span> <span class="feature-badge badge-free">${t("userGuide.features.freeBadge")}</span></h3>
                    <ul>
                        <li><strong>${t("userGuide.features.free.contactViewing")}</strong>: <span>${t("userGuide.features.free.contactViewingDesc")}</span></li>
                        <li><strong>${t("userGuide.features.free.smartDetection")}</strong>: <span>${t("userGuide.features.free.smartDetectionDesc")}</span></li>
                        <li><strong>${t("userGuide.features.free.emailLogging")}</strong>: <span>${t("userGuide.features.free.emailLoggingDesc")}</span></li>
                        <li><strong>${t("userGuide.features.free.recordCreation")}</strong>: <span>${t("userGuide.features.free.recordCreationDesc")}</span></li>
                        <li><strong>${t("userGuide.features.free.limitedRecords")}</strong>: <span>${t("userGuide.features.free.limitedRecordsDesc")}</span></li>
                        <li><strong>${t("userGuide.features.free.refresh")}</strong>: <span>${t("userGuide.features.free.refreshDesc")}</span></li>
                        <li><strong>${t("userGuide.features.free.undo")}</strong>: <span>${t("userGuide.features.free.undoDesc")}</span></li>
                    </ul>
                    <h3><span>${t("userGuide.features.plusPlanTitle")}</span> <span class="feature-badge badge-plus">${t("userGuide.features.plusBadge")}</span></h3>
                    <p>${t("userGuide.features.plusIntro")}</p>
                    <ul>
                        <li><strong>${t("userGuide.features.plus.advancedSearch")}</strong>: <span>${t("userGuide.features.plus.advancedSearchDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.tabs")}</strong>: <span>${t("userGuide.features.plus.tabsDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.relatedContacts")}</strong>: <span>${t("userGuide.features.plus.relatedContactsDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.financial")}</strong>: <span>${t("userGuide.features.plus.financialDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.settings")}</strong>: <span>${t("userGuide.features.plus.settingsDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.quoteLevels")}</strong>: <span>${t("userGuide.features.plus.quoteLevelsDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.grouping")}</strong>: <span>${t("userGuide.features.plus.groupingDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.emailParticipants")}</strong>: <span>${t("userGuide.features.plus.emailParticipantsDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.recentActivities")}</strong>: <span>${t("userGuide.features.plus.recentActivitiesDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.notifications")}</strong>: <span>${t("userGuide.features.plus.notificationsDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.autolog")}</strong>: <span>${t("userGuide.features.plus.autologDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.multiCompany")}</strong>: <span>${t("userGuide.features.plus.multiCompanyDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.quotations")}</strong>: <span>${t("userGuide.features.plus.quotationsDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.salesOrders")}</strong>: <span>${t("userGuide.features.plus.salesOrdersDesc")}</span></li>
                    </ul>
                </section>

                <!-- Subscription Management Section -->
                <section id="subscription" class="guide-section">
                    <h2><span class="material-symbols-outlined">credit_card</span> <span>${t("userGuide.subscription.title")}</span></h2>

                    <h3>${t("userGuide.subscription.howToSubscribe")}</h3>
                    <ol class="steps-list">
                        <li>${t("userGuide.subscription.subscribeStep1")}</li>
                        <li>${t("userGuide.subscription.subscribeStep2")}</li>
                        <li>${t("userGuide.subscription.subscribeStep3")}</li>
                    </ol>

                    <h4>${t("userGuide.subscription.activatingLicense")}</h4>
                    <p>${t("userGuide.subscription.activatingIntro")}</p>
                    <ul>
                        <li>${t("userGuide.subscription.activateOption1")}</li>
                        <li>${t("userGuide.subscription.activateOption2")}</li>
                        <li>${t("userGuide.subscription.activateOption3")}</li>
                    </ul>

                    <div class="info-box">
                        <strong>${t("userGuide.subscription.licenseInfoTitle")}</strong> <span>${t("userGuide.subscription.licenseInfoDesc")}</span>
                    </div>

                    <div class="info-box">
                        <strong>${t("userGuide.subscription.freeTrialTitle")}</strong> <span>${t("userGuide.subscription.freeTrialDesc")}</span>
                    </div>

                    <div class="info-box">
                        <strong>${t("userGuide.subscription.regionalPricingTitle")}</strong> <span>${t("userGuide.subscription.regionalPricingDesc")}</span>
                    </div>

                    <h3>${t("userGuide.subscription.howToCancel")}</h3>
                    <p>${t("userGuide.subscription.cancelIntro")}</p>
                    <ol class="steps-list">
                        <li>${t("userGuide.subscription.cancelStep1")}</li>
                        <li>${t("userGuide.subscription.cancelStep2")}</li>
                        <li>${t("userGuide.subscription.cancelStep3")}</li>
                    </ol>
                    <p>${t("userGuide.subscription.cancelNote")}</p>
                </section>

                <!-- Plan de equipo (spec 080, tablero «Spec080-guia-equipo»). Las anclas team-invite, team-invited y
                     team-switch son la interfaz con la extensión y con el pago de Polar: no se cambian sin cambiarlos. -->
                <section id="team" class="guide-section">
                    <h2><span class="material-symbols-outlined">groups</span> <span>${t("userGuide.team.title")}</span></h2>
                    <p><span>${t("userGuide.team.intro")}</span> <a href="team.html">${t("userGuide.team.introLink")}</a></p>

                    <h3 id="team-invite">${t("userGuide.team.invite.title")}</h3>
                    <p>${t("userGuide.team.invite.intro")}</p>
                    <ol class="steps-list">
                        <li><strong>${t("userGuide.team.invite.s1t")}</strong> <span>${t("userGuide.team.invite.s1x")}</span> <a href="https://polar.sh/integration-node/portal" target="_blank" rel="noopener">${t("userGuide.team.invite.s1link")}</a></li>
                        <li><strong>${t("userGuide.team.invite.s2t")}</strong> <span>${t("userGuide.team.invite.s2x")}</span></li>
                        <li><strong>${t("userGuide.team.invite.s3t")}</strong> <span>${t("userGuide.team.invite.s3x")}</span></li>
                    </ol>
                    <div class="info-box"><span>${t("userGuide.team.invite.note")}</span></div>

                    <h3 id="team-invited">${t("userGuide.team.invited.title")}</h3>
                    <p>${t("userGuide.team.invited.intro")}</p>
                    <ol class="steps-list">
                        <li><strong>${t("userGuide.team.invited.s1t")}</strong> <span>${t("userGuide.team.invited.s1x")}</span></li>
                        <li><strong>${t("userGuide.team.invited.s2t")}</strong> <span>${t("userGuide.team.invited.s2x")}</span></li>
                        <li><strong>${t("userGuide.team.invited.s3t")}</strong> <span>${t("userGuide.team.invited.s3x")}</span></li>
                    </ol>
                    <div class="info-box"><span>${t("userGuide.team.invited.note1")}</span></div>
                    <div class="info-box"><span>${t("userGuide.team.invited.note2")}</span></div>

                    <h3 id="team-switch">${t("userGuide.team.switch.title")}</h3>
                    <p>${t("userGuide.team.switch.intro")}</p>
                    <ol class="steps-list">
                        <li><strong>${t("userGuide.team.switch.s1t")}</strong> <span>${t("userGuide.team.switch.s1x")}</span> <a href="https://polar.sh/integration-node/portal" target="_blank" rel="noopener">${t("userGuide.team.switch.s1link")}</a></li>
                        <li><strong>${t("userGuide.team.switch.s2t")}</strong> <span>${t("userGuide.team.switch.s2x")}</span></li>
                        <li><strong>${t("userGuide.team.switch.s3t")}</strong> <span>${t("userGuide.team.switch.s3x")}</span></li>
                    </ol>
                    <div class="warning-box"><span class="material-symbols-outlined">warning</span><span>${t("userGuide.team.switch.warn")}</span></div>
                </section>

                <!-- Email Logging Section -->
                <section id="email-logging" class="guide-section">
                    <h2><span class="material-symbols-outlined">mail</span> <span>${t("userGuide.emailLogging.title")}</span></h2>
                    <h3>${t("userGuide.emailLogging.howToLog")}</h3>
                    <ol class="steps-list">
                        <li>${t("userGuide.emailLogging.step1")}</li>
                        <li>${t("userGuide.emailLogging.step2")}</li>
                        <li>${t("userGuide.emailLogging.step3")}</li>
                        <li>${t("userGuide.emailLogging.step4")}</li>
                        <li>${t("userGuide.emailLogging.step5")}</li>
                    </ol>
                    <h3>${t("userGuide.emailLogging.whatGetsLogged")}</h3>
                    <ul>
                        <li>${t("userGuide.emailLogging.logged1")}</li>
                        <li>${t("userGuide.emailLogging.logged2")}</li>
                        <li>${t("userGuide.emailLogging.logged3")}</li>
                        <li>${t("userGuide.emailLogging.logged4")}</li>
                        <li>${t("userGuide.emailLogging.logged5")}</li>
                        <li>${t("userGuide.emailLogging.logged6")}</li>
                    </ul>
                    <div class="info-box">
                        <strong>${t("userGuide.emailLogging.internalNoteTitle")}</strong> <span>${t("userGuide.emailLogging.internalNoteDesc")}</span>
                    </div>

                    <h3>${t("userGuide.emailLogging.duplicateTitle")}</h3>
                    <p>${t("userGuide.emailLogging.duplicateIntro")}</p>
                    <ol>
                        <li><strong>${t("userGuide.emailLogging.visualIndicator")}</strong>: <span>${t("userGuide.emailLogging.visualIndicatorDesc")}</span></li>
                        <li><strong>${t("userGuide.emailLogging.serverSide")}</strong>: <span>${t("userGuide.emailLogging.serverSideDesc")}</span></li>
                    </ol>
                    <div class="info-box">
                        <strong>${t("userGuide.emailLogging.importantTitle")}</strong> <span>${t("userGuide.emailLogging.importantDesc")}</span>
                    </div>
                </section>

                <!-- Record Actions Menu Section -->
                <section id="record-menu" class="guide-section">
                    <h2><span class="material-symbols-outlined">more_vert</span> <span>${t("userGuide.recordMenu.title")}</span></h2>
                    <p>${t("userGuide.recordMenu.intro")}</p>

                    <h3>${t("userGuide.recordMenu.copyLinkTitle")}</h3>
                    <p>${t("userGuide.recordMenu.copyLinkDesc")}</p>

                    <h3><span>${t("userGuide.recordMenu.autoLogTitle")}</span> <span class="feature-badge badge-plus">${t("userGuide.features.plusBadge")}</span></h3>
                    <p>${t("userGuide.recordMenu.autoLogDesc")}</p>

                    <h3>${t("userGuide.recordMenu.closingTitle")}</h3>
                    <p>${t("userGuide.recordMenu.closingDesc")}</p>
                </section>

                <!-- Auto-logging Section -->
                <section id="autolog" class="guide-section">
                    <h2><span class="material-symbols-outlined">sync</span> <span>${t("userGuide.autolog.title")}</span> <span class="feature-badge badge-plus">${t("userGuide.features.plusBadge")}</span></h2>
                    <p>${t("userGuide.autolog.intro")}</p>

                    <div class="info-box">
                        <strong>${t("userGuide.autolog.betaTitle")}</strong> <span>${t("userGuide.autolog.betaDesc")}</span>
                    </div>

                    <h3>${t("userGuide.autolog.requirementsTitle")}</h3>
                    <ul>
                        <li>${t("userGuide.autolog.requirement1")}</li>
                        <li>${t("userGuide.autolog.requirement2")}</li>
                        <li>${t("userGuide.autolog.requirement3")}</li>
                        <li>${t("userGuide.autolog.requirement4")}</li>
                    </ul>

                    <h3>${t("userGuide.autolog.activateTitle")}</h3>
                    <ol class="steps-list">
                        <li>${t("userGuide.autolog.activateStep1")}</li>
                        <li>${t("userGuide.autolog.activateStep2")}</li>
                        <li>${t("userGuide.autolog.activateStep3")}</li>
                        <li>${t("userGuide.autolog.activateStep4")}</li>
                    </ol>
                    <div class="info-box warning">
                        <strong>${t("userGuide.autolog.forwardOnlyTitle")}</strong> <span>${t("userGuide.autolog.forwardOnlyDesc")}</span>
                    </div>

                    <h3>${t("userGuide.autolog.whatGetsLoggedTitle")}</h3>
                    <p>${t("userGuide.autolog.whatGetsLoggedDesc")}</p>
                    <ul>
                        <li>${t("userGuide.autolog.logged1")}</li>
                        <li>${t("userGuide.autolog.logged2")}</li>
                        <li>${t("userGuide.autolog.logged3")}</li>
                        <li>${t("userGuide.autolog.logged4")}</li>
                        <li>${t("userGuide.autolog.logged5")}</li>
                    </ul>
                    <div class="info-box">
                        <strong>${t("userGuide.autolog.internalNoteTitle")}</strong> <span>${t("userGuide.autolog.internalNoteDesc")}</span>
                    </div>

                    <h3>${t("userGuide.autolog.multipleTitle")}</h3>
                    <p>${t("userGuide.autolog.multipleDesc")}</p>
                    <ul>
                        <li>${t("userGuide.autolog.multiple1")}</li>
                        <li>${t("userGuide.autolog.multiple2")}</li>
                        <li>${t("userGuide.autolog.multiple3")}</li>
                    </ul>

                    <h3>${t("userGuide.autolog.managingTitle")}</h3>
                    <h4>${t("userGuide.autolog.fromSidebarTitle")}</h4>
                    <p>${t("userGuide.autolog.fromSidebarDesc")}</p>
                    <ul>
                        <li>${t("userGuide.autolog.fromSidebar1")}</li>
                        <li>${t("userGuide.autolog.fromSidebar2")}</li>
                        <li>${t("userGuide.autolog.fromSidebar3")}</li>
                    </ul>
                    <h4>${t("userGuide.autolog.fromSettingsTitle")}</h4>
                    <p>${t("userGuide.autolog.fromSettingsDesc")}</p>
                    <ul>
                        <li>${t("userGuide.autolog.fromSettings1")}</li>
                        <li>${t("userGuide.autolog.fromSettings2")}</li>
                        <li>${t("userGuide.autolog.fromSettings3")}</li>
                        <li>${t("userGuide.autolog.fromSettings4")}</li>
                    </ul>

                    <h3>${t("userGuide.autolog.limitsTitle")}</h3>
                    <ul>
                        <li><strong>${t("userGuide.autolog.limit1Label")}</strong>: <span>${t("userGuide.autolog.limit1Desc")}</span></li>
                        <li><strong>${t("userGuide.autolog.limit2Label")}</strong>: <span>${t("userGuide.autolog.limit2Desc")}</span></li>
                        <li><strong>${t("userGuide.autolog.limit3Label")}</strong>: <span>${t("userGuide.autolog.limit3Desc")}</span></li>
                        <li><strong>${t("userGuide.autolog.limit4Label")}</strong>: <span>${t("userGuide.autolog.limit4Desc")}</span></li>
                    </ul>
                </section>

                <!-- Related Contacts Section -->
                <section id="related-contacts" class="guide-section">
                    <h2><span class="material-symbols-outlined">groups</span> <span>${t("userGuide.relatedContacts.title")}</span> <span class="feature-badge badge-plus">${t("userGuide.features.plusBadge")}</span></h2>
                    <p>${t("userGuide.relatedContacts.intro")}</p>

                    <h3>${t("userGuide.relatedContacts.openInOdooTitle")}</h3>
                    <p>${t("userGuide.relatedContacts.openInOdooDesc")}</p>

                    <h3>${t("userGuide.relatedContacts.composeTitle")}</h3>
                    <p>${t("userGuide.relatedContacts.composeDesc")}</p>

                    <h3>${t("userGuide.relatedContacts.addRecipientTitle")}</h3>
                    <p>${t("userGuide.relatedContacts.addRecipientDesc")}</p>

                    <h3>${t("userGuide.relatedContacts.copyTitle")}</h3>
                    <p>${t("userGuide.relatedContacts.copyDesc")}</p>

                    <h3>${t("userGuide.relatedContacts.callTitle")}</h3>
                    <p>${t("userGuide.relatedContacts.callDesc")}</p>
                </section>

                <!-- Recent Activities Section -->
                <section id="recent-activities" class="guide-section">
                    <h2><span class="material-symbols-outlined">history</span> <span>${t("userGuide.recentActivities.title")}</span> <span class="feature-badge badge-plus">${t("userGuide.features.plusBadge")}</span></h2>
                    <p>${t("userGuide.recentActivities.intro")}</p>

                    <h3>${t("userGuide.recentActivities.timestampTitle")}</h3>
                    <p>${t("userGuide.recentActivities.timestampDesc")}</p>

                    <h3>${t("userGuide.recentActivities.jumpTitle")}</h3>
                    <p>${t("userGuide.recentActivities.jumpDesc")}</p>
                </section>

                <!-- Opportunities Section -->
                <section id="opportunities" class="guide-section">
                    <h2><span class="material-symbols-outlined">handshake</span> <span>${t("userGuide.opportunities.title")}</span></h2>
                    <h3>${t("userGuide.opportunities.viewingOpportunities")}</h3>
                    <h4>${t("userGuide.opportunities.whatRecordsShown")}</h4>
                    <ul>
                        <li>${t("userGuide.opportunities.leadRecords1")}</li>
                        <li>${t("userGuide.opportunities.leadRecords2")}</li>
                    </ul>
                    <h3>${t("userGuide.opportunities.creatingLeads")}</h3>
                    <p>${t("userGuide.opportunities.creatingLeadsIntro")}</p>
                    <ol class="steps-list">
                        <li>${t("userGuide.opportunities.step1")}</li>
                        <li>${t("userGuide.opportunities.step2")}</li>
                        <li>${t("userGuide.opportunities.step3")}</li>
                        <li>${t("userGuide.opportunities.step4")}</li>
                    </ol>
                    <h4>${t("userGuide.opportunities.whatHappens")}</h4>
                    <ul>
                        <li>${t("userGuide.opportunities.happens1")}</li>
                        <li>${t("userGuide.opportunities.happens2")}</li>
                        <li>${t("userGuide.opportunities.happens3")}</li>
                        <li>${t("userGuide.opportunities.happens4")}</li>
                        <li>${t("userGuide.opportunities.happens5")}</li>
                    </ul>
                    <div class="info-box warning">
                        <strong>${t("userGuide.opportunities.importantTitle")}</strong> <span>${t("userGuide.opportunities.importantDesc")}</span>
                    </div>
                </section>

                <!-- Pending Quotations Section -->
                <section id="quotations" class="guide-section">
                    <h2><span class="material-symbols-outlined">request_quote</span> <span>${t("userGuide.quotations.title")}</span> <span class="feature-badge badge-plus">${t("userGuide.features.plusBadge")}</span></h2>
                    <p>${t("userGuide.quotations.intro")}</p>

                    <h3>${t("userGuide.quotations.requirementsTitle")}</h3>
                    <ul>
                        <li>${t("userGuide.quotations.requirement1")}</li>
                        <li>${t("userGuide.quotations.requirement2")}</li>
                    </ul>

                    <h3>${t("userGuide.quotations.groupsTitle")}</h3>
                    <ul>
                        <li><strong>${t("userGuide.quotations.groupDraftLabel")}</strong>: <span>${t("userGuide.quotations.groupDraftDesc")}</span></li>
                        <li><strong>${t("userGuide.quotations.groupSentLabel")}</strong>: <span>${t("userGuide.quotations.groupSentDesc")}</span></li>
                    </ul>
                    <p>${t("userGuide.quotations.timing")}</p>

                    <h3>${t("userGuide.quotations.actionsTitle")}</h3>
                    <ul>
                        <li>${t("userGuide.quotations.action1")}</li>
                        <li>${t("userGuide.quotations.action2")}</li>
                        <li>${t("userGuide.quotations.action3")}</li>
                        <li>${t("userGuide.quotations.action4")}</li>
                    </ul>
                    <p>${t("userGuide.quotations.continuityNote")}</p>

                    <div class="info-box">
                        <span>${t("userGuide.quotations.hideNote")}</span>
                    </div>
                </section>

                <!-- Confirmed Sales Orders Section -->
                <section id="sales-orders" class="guide-section">
                    <h2><span class="material-symbols-outlined">receipt_long</span> <span>${t("userGuide.salesOrders.title")}</span> <span class="feature-badge badge-plus">${t("userGuide.features.plusBadge")}</span></h2>
                    <p>${t("userGuide.salesOrders.intro")}</p>
                    <p>${t("userGuide.salesOrders.continuity")}</p>

                    <h3>${t("userGuide.salesOrders.requirementsTitle")}</h3>
                    <ul>
                        <li>${t("userGuide.salesOrders.requirement1")}</li>
                        <li>${t("userGuide.salesOrders.requirement2")}</li>
                    </ul>

                    <h3>${t("userGuide.salesOrders.listTitle")}</h3>
                    <ul>
                        <li>${t("userGuide.salesOrders.list1")}</li>
                        <li>${t("userGuide.salesOrders.list2")}</li>
                        <li>${t("userGuide.salesOrders.list3")}</li>
                        <li>${t("userGuide.salesOrders.list4")}</li>
                    </ul>

                    <h3>${t("userGuide.salesOrders.actionsTitle")}</h3>
                    <ul>
                        <li>${t("userGuide.salesOrders.action1")}</li>
                        <li>${t("userGuide.salesOrders.action2")}</li>
                        <li>${t("userGuide.salesOrders.action3")}</li>
                        <li>${t("userGuide.salesOrders.action4")}</li>
                    </ul>
                    <p>${t("userGuide.salesOrders.noCreateNote")}</p>

                    <div class="info-box">
                        <span>${t("userGuide.salesOrders.hideNote")}</span>
                    </div>
                </section>

                <!-- Tasks & Tickets Section -->
                <section id="tasks-tickets" class="guide-section">
                    <h2><span class="material-symbols-outlined">task</span> <span>${t("userGuide.tasksTickets.title")}</span></h2>
                    <h3>${t("userGuide.tasksTickets.managingTasks")}</h3>
                    <p><strong>${t("userGuide.tasksTickets.requirementsLabel")}</strong> <span>${t("userGuide.tasksTickets.taskRequirements")}</span></p>
                    <h4>${t("userGuide.tasksTickets.whatRecordsShown")}</h4>
                    <ul>
                        <li>${t("userGuide.tasksTickets.taskRecords1")}</li>
                        <li>${t("userGuide.tasksTickets.taskRecords2")}</li>
                        <li>${t("userGuide.tasksTickets.taskRecords3")}</li>
                    </ul>
                    <h3>${t("userGuide.tasksTickets.managingTickets")}</h3>
                    <p><strong>${t("userGuide.tasksTickets.requirementsLabel")}</strong> <span>${t("userGuide.tasksTickets.ticketRequirements")}</span></p>
                    <h3>${t("userGuide.tasksTickets.creatingTitle")}</h3>
                    <p>${t("userGuide.tasksTickets.creatingDesc")}</p>
                </section>

                <!-- Financial Insights Section -->
                <section id="financial" class="guide-section">
                    <h2><span class="material-symbols-outlined">account_balance</span> <span>${t("userGuide.financial.title")}</span> <span class="feature-badge badge-plus">${t("userGuide.features.plusBadge")}</span></h2>
                    <p>${t("userGuide.financial.intro")}</p>
                    <p>${t("userGuide.financial.companyNote")}</p>

                    <h3>${t("userGuide.financial.requirementsTitle")}</h3>
                    <ul>
                        <li>${t("userGuide.financial.requirement1")}</li>
                        <li>${t("userGuide.financial.requirement2")}</li>
                    </ul>

                    <h3>${t("userGuide.financial.metricsTitle")}</h3>
                    <ul>
                        <li><strong>${t("userGuide.financial.overdueLabel")}</strong>: <span>${t("userGuide.financial.overdueDesc")}</span></li>
                        <li><strong>${t("userGuide.financial.receivablesLabel")}</strong>: <span>${t("userGuide.financial.receivablesDesc")}</span></li>
                        <li><strong>${t("userGuide.financial.payablesLabel")}</strong>: <span>${t("userGuide.financial.payablesDesc")}</span></li>
                        <li><strong>${t("userGuide.financial.limitLabel")}</strong>: <span>${t("userGuide.financial.limitDesc")}</span></li>
                        <li><strong>${t("userGuide.financial.toInvoiceLabel")}</strong>: <span>${t("userGuide.financial.toInvoiceDesc")}</span></li>
                        <li><strong>${t("userGuide.financial.invoicedLabel")}</strong>: <span>${t("userGuide.financial.invoicedDesc")}</span></li>
                        <li><strong>${t("userGuide.financial.dsoLabel")}</strong>: <span>${t("userGuide.financial.dsoDesc")}</span></li>
                    </ul>
                    <p>${t("userGuide.financial.emptyNote")}</p>

                    <div class="info-box">
                        <span>${t("userGuide.financial.hideNote")}</span>
                    </div>
                </section>

                <!-- Notification Organization Section -->
                <section id="notifications" class="guide-section">
                    <h2><span class="material-symbols-outlined">notifications</span> <span>${t("userGuide.notifications.title")}</span> <span class="feature-badge badge-plus">${t("userGuide.features.plusBadge")}</span></h2>
                    <p>${t("userGuide.notifications.intro")}</p>

                    <h3>${t("userGuide.notifications.prerequisiteTitle")}</h3>
                    <p>${t("userGuide.notifications.prerequisiteDesc")}</p>
                    <ol>
                        <li>${t("userGuide.notifications.prerequisiteStep1")}</li>
                        <li>${t("userGuide.notifications.prerequisiteStep2")}</li>
                        <li>${t("userGuide.notifications.prerequisiteStep3")}</li>
                    </ol>
                    <div class="info-box">
                        <span>${t("userGuide.notifications.prerequisiteNote")}</span>
                    </div>

                    <h3>${t("userGuide.notifications.setupTitle")}</h3>
                    <ol class="steps-list">
                        <li><strong>${t("userGuide.notifications.setupStep1Title")}</strong><br><span>${t("userGuide.notifications.setupStep1Desc")}</span></li>
                        <li><strong>${t("userGuide.notifications.setupStep2Title")}</strong><br><span>${t("userGuide.notifications.setupStep2Desc")}</span></li>
                        <li><strong>${t("userGuide.notifications.setupStep3Title")}</strong><br><span>${t("userGuide.notifications.setupStep3Desc")}</span></li>
                    </ol>
                    <div class="info-box">
                        <strong>${t("userGuide.notifications.setupNoteTitle")}</strong> <span>${t("userGuide.notifications.setupNoteDesc")}</span>
                    </div>

                    <h3>${t("userGuide.notifications.moduleBadgesTitle")}</h3>
                    <p>${t("userGuide.notifications.moduleBadgesDesc")}</p>
                    <ul>
                        <li>${t("userGuide.notifications.moduleBadge1")}</li>
                        <li>${t("userGuide.notifications.moduleBadge2")}</li>
                        <li>${t("userGuide.notifications.moduleBadge3")}</li>
                        <li>${t("userGuide.notifications.moduleBadge4")}</li>
                        <li>${t("userGuide.notifications.moduleBadge5")}</li>
                    </ul>

                    <h3>${t("userGuide.notifications.mentionBadgesTitle")}</h3>
                    <p>${t("userGuide.notifications.mentionBadgesDesc")}</p>
                    <ul>
                        <li><strong>${t("userGuide.notifications.mentionUnreadLabel")}</strong>: <span>${t("userGuide.notifications.mentionUnreadDesc")}</span></li>
                        <li><strong>${t("userGuide.notifications.mentionReadLabel")}</strong>: <span>${t("userGuide.notifications.mentionReadDesc")}</span></li>
                    </ul>
                    <div class="info-box">
                        <strong>${t("userGuide.notifications.mentionHowItWorksTitle")}</strong> <span>${t("userGuide.notifications.mentionHowItWorksDesc")}</span>
                        <ul style="margin-top: 0.5rem;">
                            <li>${t("userGuide.notifications.mentionHowItWorks1")}</li>
                            <li>${t("userGuide.notifications.mentionHowItWorks2")}</li>
                        </ul>
                    </div>

                    <h3>${t("userGuide.notifications.shortcutTitle")}</h3>
                    <p>${t("userGuide.notifications.shortcutDesc")}</p>
                    <div class="info-box">
                        <strong>${t("userGuide.notifications.shortcutNoteTitle")}</strong> <span>${t("userGuide.notifications.shortcutNoteDesc")}</span>
                    </div>

                    <h3>${t("userGuide.notifications.categoriesTitle")}</h3>
                    <p>${t("userGuide.notifications.categoriesDesc")}</p>
                    <p>${t("userGuide.notifications.categoriesOther")}</p>
                    <p>${t("userGuide.notifications.categoriesNote")}</p>

                    <h3>${t("userGuide.notifications.customizationTitle")}</h3>
                    <p>${t("userGuide.notifications.customizationDesc")}</p>
                    <ul>
                        <li>${t("userGuide.notifications.customToggle1")}</li>
                        <li>${t("userGuide.notifications.customToggle2")}</li>
                        <li>${t("userGuide.notifications.customToggle3")}</li>
                    </ul>
                </section>

                <!-- Multi-Company Section -->
                <section id="multi-company" class="guide-section">
                    <h2><span class="material-symbols-outlined">business</span> <span>${t("userGuide.multiCompany.title")}</span> <span class="feature-badge badge-plus">${t("userGuide.features.plusBadge")}</span></h2>
                    <p>${t("userGuide.multiCompany.intro")}</p>

                    <h3>${t("userGuide.multiCompany.requirementsTitle")}</h3>
                    <ul>
                        <li>${t("userGuide.multiCompany.requirement1")}</li>
                        <li>${t("userGuide.multiCompany.requirement2")}</li>
                    </ul>

                    <h3>${t("userGuide.multiCompany.selectorTitle")}</h3>
                    <p>${t("userGuide.multiCompany.selectorDesc")}</p>
                    <ul>
                        <li>${t("userGuide.multiCompany.selector1")}</li>
                        <li>${t("userGuide.multiCompany.selector2")}</li>
                        <li>${t("userGuide.multiCompany.selector3")}</li>
                        <li>${t("userGuide.multiCompany.selector4")}</li>
                    </ul>
                    <div class="info-box">
                        <strong>${t("userGuide.multiCompany.persistTitle")}</strong> <span>${t("userGuide.multiCompany.persistDesc")}</span>
                    </div>

                    <h3>${t("userGuide.multiCompany.affectsTitle")}</h3>
                    <p>${t("userGuide.multiCompany.affectsDesc")}</p>
                    <ul>
                        <li><strong>${t("userGuide.multiCompany.affects1Label")}</strong>: <span>${t("userGuide.multiCompany.affects1Desc")}</span></li>
                        <li><strong>${t("userGuide.multiCompany.affects2Label")}</strong>: <span>${t("userGuide.multiCompany.affects2Desc")}</span></li>
                        <li><strong>${t("userGuide.multiCompany.affects3Label")}</strong>: <span>${t("userGuide.multiCompany.affects3Desc")}</span></li>
                    </ul>

                    <h3>${t("userGuide.multiCompany.crossLookupTitle")}</h3>
                    <p>${t("userGuide.multiCompany.crossLookupIntro")}</p>
                    <h4>${t("userGuide.multiCompany.crossContactTitle")}</h4>
                    <p>${t("userGuide.multiCompany.crossContactDesc")}</p>
                    <ul>
                        <li><strong>${t("userGuide.multiCompany.crossContactAction1Label")}</strong>: <span>${t("userGuide.multiCompany.crossContactAction1Desc")}</span></li>
                        <li><strong>${t("userGuide.multiCompany.crossContactAction2Label")}</strong>: <span>${t("userGuide.multiCompany.crossContactAction2Desc")}</span></li>
                    </ul>
                    <h4>${t("userGuide.multiCompany.crossParentTitle")}</h4>
                    <p>${t("userGuide.multiCompany.crossParentDesc")}</p>
                    <ul>
                        <li><strong>${t("userGuide.multiCompany.crossParentAction1Label")}</strong>: <span>${t("userGuide.multiCompany.crossParentAction1Desc")}</span></li>
                        <li><strong>${t("userGuide.multiCompany.crossParentAction2Label")}</strong>: <span>${t("userGuide.multiCompany.crossParentAction2Desc")}</span></li>
                    </ul>
                    <div class="info-box warning">
                        <strong>${t("userGuide.multiCompany.shareWarningTitle")}</strong> <span>${t("userGuide.multiCompany.shareWarningDesc")}</span>
                    </div>

                    <h3>${t("userGuide.multiCompany.autologTitle")}</h3>
                    <p>${t("userGuide.multiCompany.autologDesc")}</p>

                    <h3>${t("userGuide.multiCompany.freePlanTitle")}</h3>
                    <p>${t("userGuide.multiCompany.freePlanDesc")}</p>

                    <h3>${t("userGuide.multiCompany.limitsTitle")}</h3>
                    <ul>
                        <li><strong>${t("userGuide.multiCompany.limit1Label")}</strong>: <span>${t("userGuide.multiCompany.limit1Desc")}</span></li>
                        <li><strong>${t("userGuide.multiCompany.limit2Label")}</strong>: <span>${t("userGuide.multiCompany.limit2Desc")}</span></li>
                        <li><strong>${t("userGuide.multiCompany.limit3Label")}</strong>: <span>${t("userGuide.multiCompany.limit3Desc")}</span></li>
                        <li><strong>${t("userGuide.multiCompany.limit4Label")}</strong>: <span>${t("userGuide.multiCompany.limit4Desc")}</span></li>
                    </ul>
                </section>

                <!-- Troubleshooting Section -->
                <section id="troubleshooting" class="guide-section">
                    <h2><span class="material-symbols-outlined">help</span> <span>${t("userGuide.troubleshooting.title")}</span></h2>
                    <h3>${t("userGuide.troubleshooting.notAppearing")}</h3>
                    <ol>
                        <li><strong>${t("userGuide.troubleshooting.checkEnabled")}</strong>: <span>${t("userGuide.troubleshooting.checkEnabledDesc")}</span></li>
                        <li><strong>${t("userGuide.troubleshooting.refreshGmail")}</strong>: <span>${t("userGuide.troubleshooting.refreshGmailDesc")}</span></li>
                        <li><strong>${t("userGuide.troubleshooting.reloadExtension")}</strong>: <span>${t("userGuide.troubleshooting.reloadExtensionDesc")}</span></li>
                    </ol>
                    <h3>${t("userGuide.troubleshooting.contactNotFound")}</h3>
                    <ul>
                        <li><strong>${t("userGuide.troubleshooting.emailNotInOdoo")}</strong>: <span>${t("userGuide.troubleshooting.emailNotInOdooDesc")}</span></li>
                        <li><strong>${t("userGuide.troubleshooting.emailMismatch")}</strong>: <span>${t("userGuide.troubleshooting.emailMismatchDesc")}</span></li>
                    </ul>
                    <h3>${t("userGuide.troubleshooting.sectionMissing")}</h3>
                    <p>${t("userGuide.troubleshooting.sectionMissingIntro")}</p>
                    <ol>
                        <li><strong>${t("userGuide.troubleshooting.sectionMissingModule")}</strong>: <span>${t("userGuide.troubleshooting.sectionMissingModuleDesc")}</span></li>
                        <li><strong>${t("userGuide.troubleshooting.sectionMissingPermission")}</strong>: <span>${t("userGuide.troubleshooting.sectionMissingPermissionDesc")}</span></li>
                        <li><strong>${t("userGuide.troubleshooting.sectionMissingHidden")}</strong>: <span>${t("userGuide.troubleshooting.sectionMissingHiddenDesc")}</span></li>
                    </ol>
                    <h3>${t("userGuide.troubleshooting.sidebarEmpty")}</h3>
                    <p>${t("userGuide.troubleshooting.sidebarEmptyIntro")}</p>
                    <ol>
                        <li><strong>${t("userGuide.troubleshooting.sidebarEmptyStep1")}</strong><br><span>${t("userGuide.troubleshooting.sidebarEmptyStep1Desc")}</span></li>
                        <li><strong>${t("userGuide.troubleshooting.sidebarEmptyStep2")}</strong><br><span>${t("userGuide.troubleshooting.sidebarEmptyStep2Desc")}</span></li>
                        <li><strong>${t("userGuide.troubleshooting.sidebarEmptyStep3")}</strong><br><span>${t("userGuide.troubleshooting.sidebarEmptyStep3Desc")}</span></li>
                    </ol>
                    <p><span>${t("userGuide.troubleshooting.sidebarEmptyOutro")}</span> <a href="mailto:odoointegrations.team@gmail.com">odoointegrations.team@gmail.com</a></p>
                    <h3>${t("userGuide.troubleshooting.sessionExpired")}</h3>
                    <p>${t("userGuide.troubleshooting.sessionExpiredDesc")}</p>
                    <div class="info-box">
                        <span>${t("userGuide.troubleshooting.sessionExpiredNote")}</span>
                    </div>
                    <h3>${t("userGuide.troubleshooting.selfHostedPermissions")}</h3>
                    <p>${t("userGuide.troubleshooting.selfHostedIntro")}</p>
                    <ol>
                        <li><strong>${t("userGuide.troubleshooting.permissionPopup")}</strong>: <span>${t("userGuide.troubleshooting.permissionPopupDesc")}</span></li>
                        <li><strong>${t("userGuide.troubleshooting.extensionConflict")}</strong>: <span>${t("userGuide.troubleshooting.extensionConflictDesc")}</span></li>
                        <li><strong>${t("userGuide.troubleshooting.temporaryDisable")}</strong>: <span>${t("userGuide.troubleshooting.temporaryDisableDesc")}</span></li>
                    </ol>
                    <div class="info-box">
                        <strong>${t("userGuide.troubleshooting.selfHostedNoteTitle")}</strong> <span>${t("userGuide.troubleshooting.selfHostedNoteDesc")}</span>
                    </div>
                </section>

                <!-- FAQ Section -->
                <section id="faq" class="guide-section">
                    <h2><span class="material-symbols-outlined">quiz</span> <span>${t("userGuide.faq.title")}</span></h2>
                    <h3>${t("userGuide.faq.generalTitle")}</h3>
                    <div class="faq-item">
                        <h4>${t("userGuide.faq.q1")}</h4>
                        <p>${t("userGuide.faq.a1")}</p>
                    </div>
                    <div class="faq-item">
                        <h4>${t("userGuide.faq.q2")}</h4>
                        <p>${t("userGuide.faq.a2")}</p>
                    </div>
                    <div class="faq-item">
                        <h4>${t("userGuide.faq.qApiKey")}</h4>
                        <p>${t("userGuide.faq.aApiKey")}</p>
                    </div>
                    <div class="faq-item">
                        <h4>${t("userGuide.faq.q3")}</h4>
                        <p>${t("userGuide.faq.a3")}</p>
                    </div>
                    <h3>${t("userGuide.faq.subscriptionTitle")}</h3>
                    <div class="faq-item">
                        <h4>${t("userGuide.faq.q4")}</h4>
                        <p>${t("userGuide.faq.a4")}</p>
                    </div>
                    <div class="faq-item">
                        <h4>${t("userGuide.faq.q5")}</h4>
                        <p>${t("userGuide.faq.a5")}</p>
                    </div>
                    <h3>${t("userGuide.faq.privacyTitle")}</h3>
                    <div class="faq-item">
                        <h4>${t("userGuide.faq.q6")}</h4>
                        <p>${t("userGuide.faq.a6")}</p>
                    </div>
                    <div class="faq-item">
                        <h4>${t("userGuide.faq.q7")}</h4>
                        <p>${t("userGuide.faq.a7")}</p>
                    </div>
                    <div class="faq-item">
                        <h4>${t("userGuide.faq.q8")}</h4>
                        <p>${t("userGuide.faq.a8")}</p>
                    </div>
                </section>

                <!-- Getting Help Section -->
                <section class="guide-section">
                    <h2><span class="material-symbols-outlined">support</span> <span>${t("userGuide.help.title")}</span></h2>
                    <h3>${t("userGuide.help.contactSupport")}</h3>
                    <p>${t("userGuide.help.contactDesc")}</p>
                    <ul>
                        <li><strong>${t("userGuide.help.emailLabel")}</strong>: <a href="mailto:odoointegrations.team@gmail.com">odoointegrations.team@gmail.com</a></li>
                        <li>${t("userGuide.help.includeVersion")}</li>
                        <li>${t("userGuide.help.includeScreenshots")}</li>
                    </ul>
                </section>
                </div>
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

    
    ${idiomaScript()}

    <!-- Vuelta del pago de Team (spec 080, research R4): Polar vuelve siempre a la Guía en inglés
         (user-guide.html?from=checkout#team-invite). Desde la raíz, si el navegador está en otro idioma del
         sitio, se va a esa carpeta y se conserva el ancla. -->
    <script>
    (function() {
        var SITE_LANGS = ['es', 'fr', 'de', 'it', 'pt', 'nl', 'pl'];
        var params = new URLSearchParams(window.location.search);
        if (params.get('from') !== 'checkout') return;
        var parts = window.location.pathname.split('/');
        for (var i = 0; i < parts.length; i++) {
            if (SITE_LANGS.indexOf(parts[i]) >= 0) return; // ya está en una carpeta de idioma
        }
        var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
        for (var j = 0; j < langs.length; j++) {
            var code = String(langs[j]).toLowerCase().split('-')[0];
            if (code === 'en') return;
            if (SITE_LANGS.indexOf(code) >= 0) {
                window.location.replace(code + '/user-guide.html' + (window.location.hash || '#team-invite'));
                return;
            }
        }
    })();
    </script>

    <!-- Section highlight on scroll -->
    <script>
    (function() {
        var sections = document.querySelectorAll('.guide-section[id]');
        var navLinks = document.querySelectorAll('.guide-nav a[href^="#"]');
        if (!sections.length || !navLinks.length) return;

        var ticking = false;
        var offset = 120; // header height + margin

        function highlightCurrentSection() {
            var current = null;
            var scrollY = window.scrollY;

            // Find the section closest to the top of the viewport
            sections.forEach(function(section) {
                var rect = section.getBoundingClientRect();
                var sectionTop = rect.top + scrollY - offset;
                if (scrollY >= sectionTop) {
                    current = section;
                }
            });

            if (current) {
                var id = current.getAttribute('id');
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(function() {
                    highlightCurrentSection();
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Initial highlight
        highlightCurrentSection();
    })();
    </script>
    
    
`;
};
