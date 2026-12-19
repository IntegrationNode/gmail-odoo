// La guía de usuario (user-guide.html) con el sistema de diseño (spec 123): la plantilla de lectura de guía
// (LecturaGuiaA y LecturaGuiaMovil: índice lateral que marca la sección y «Navegación rápida» plegada en móvil), con
// los textos de hoy (`userGuide.*`). El JSON-LD es el de antes. El índice lo marca el script del sistema
// (interaccion.js); la vuelta del pago de Team (?from=checkout) sigue siendo el script de la página.
import { html, raw, escape } from '@integrationnode/ui/html';
import { lecturaGuia } from '@integrationnode/ui/piezas';
import { cabeceraGmail, pieGmail } from '../sitio/marco.js';
import { metaDe } from '../sitio/cabecera-head.js';
import { notaDe } from '../sitio/lectura.js';

export const ruta = 'user-guide.html';
export const sistema = true;
export const prioridad = '0.8';
export const frecuencia = 'monthly';
export const ogTipo = 'article';

export function meta(t, ctx) {
  return metaDe(ctx, { ogTipo, jsonld }, {
    titulo: t('meta.userGuide.title'), descripcion: t('meta.userGuide.description'),
    ogTitulo: t('meta.userGuide.ogTitle'), ogDescripcion: t('meta.userGuide.ogDescription'),
    twitterTitulo: t('meta.userGuide.twitterTitle'), twitterDescripcion: t('meta.userGuide.twitterDescription'),
  });
}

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

// La dirección de ejemplo de Odoo del inicio rápido, como código (tablero LecturaGuiaA).
const conCodigo = (texto) => raw(escape(texto).replace(/https:\/\/[\w.-]+\.odoo\.com/, '<code>$&</code>'));

// El índice: el ancla de cada sección y la clave de su texto.
const INDICE = [
    ['#installation', 'userGuide.nav.installation'],
    ['#configuration', 'userGuide.nav.configuration'],
    ['#features', 'userGuide.nav.features'],
    ['#subscription', 'userGuide.nav.subscription'],
    ['#team', 'userGuide.nav.team'],
    ['#email-logging', 'userGuide.nav.emailLogging'],
    ['#record-menu', 'userGuide.nav.recordMenu'],
    ['#autolog', 'userGuide.nav.autolog'],
    ['#related-contacts', 'userGuide.nav.relatedContacts'],
    ['#recent-activities', 'userGuide.nav.recentActivities'],
    ['#opportunities', 'userGuide.nav.opportunities'],
    ['#quotations', 'userGuide.nav.quotations'],
    ['#sales-orders', 'userGuide.nav.salesOrders'],
    ['#tasks-tickets', 'userGuide.nav.tasksTickets'],
    ['#financial', 'userGuide.nav.financial'],
    ['#notifications', 'userGuide.nav.notifications'],
    ['#multi-company', 'userGuide.nav.multiCompany'],
    ['#troubleshooting', 'userGuide.nav.troubleshooting'],
    ['#faq', 'userGuide.nav.faq'],
];

// Vuelta del pago de Team (spec 080, research R4): Polar vuelve siempre a la Guía en inglés
const VUELTA_DEL_PAGO = raw(`<script>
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
    </script>`);

export function cuerpo(ctx) {
  const { t } = ctx;
  const nota = notaDe(ctx);
  return html`${VUELTA_DEL_PAGO}
${cabeceraGmail(ctx, { activa: 'guide', boton: 'userguide_navbar' })}
${lecturaGuia({
    titulo: t('userGuide.header.title'), subtitulo: t('userGuide.header.subtitle'),
    indice: { titulo: t('userGuide.quickNav'), entradas: INDICE.map(([href, k]) => ({ href, texto: t(k) })) },
    contenido: html`
                <div class="rapido">
<h2>${t("userGuide.quickStart.title")}</h2>
<ol>
<li>${t("userGuide.quickStart.step1")}</li>
<li>${t("userGuide.quickStart.step2")}</li>
<li>${conCodigo(t("userGuide.quickStart.step3"))}</li>
</ol>
<p>${t("userGuide.quickStart.outro")}</p>
</div>
                <section id="installation">
                    <h2>${t("userGuide.installation.title")}</h2>
                    <h3>${t("userGuide.installation.prerequisites")}</h3>
                    <ul>
                        <li><strong>${t("userGuide.installation.chromeLabel")}</strong>: <span>${t("userGuide.installation.chromeVersion")}</span></li>
                        <li><strong>${t("userGuide.installation.odooLabel")}</strong>: <span>${t("userGuide.installation.odooVersion")}</span></li>
                    </ul>
                    <h3>${t("userGuide.installation.stepsTitle")}</h3>
                    <ol class="pasos">
                        <li><strong>${t("userGuide.installation.step1Title")}</strong><span>${t("userGuide.installation.step1Desc")}</span></li>
                        <li><strong>${t("userGuide.installation.step2Title")}</strong><span>${t("userGuide.installation.step2Desc")}</span></li>
                        <li><strong>${t("userGuide.installation.step3Title")}</strong><span>${t("userGuide.installation.step3Desc")}</span></li>
                        <li><strong>${t("userGuide.installation.step4Title")}</strong><span>${t("userGuide.installation.step4Desc")}</span></li>
                    </ol>
                    ${nota('info', html`<p><strong>${t("userGuide.installation.noteTitle")}</strong></p> <span>${t("userGuide.installation.noteDesc")}</span>`)}
                </section>
                <section id="configuration">
                    <h2>${t("userGuide.configuration.title")}</h2>
                    <h3>${t("userGuide.configuration.firstTimeSetup")}</h3>
                    <ol class="pasos">
                        <li><strong>${t("userGuide.configuration.step1Title")}</strong><span>${t("userGuide.configuration.step1Desc")}</span></li>
                        <li><strong>${t("userGuide.configuration.step2Title")}</strong><span>${t("userGuide.configuration.step2Desc")}</span></li>
                        <li><strong>${t("userGuide.configuration.step3Title")}</strong><span>${t("userGuide.configuration.step3Desc")}</span></li>
                        <li><strong>${t("userGuide.configuration.step4Title")}</strong><span>${t("userGuide.configuration.step4Desc")}</span></li>
                    </ol>
                    ${nota('info', html`<p>${t("userGuide.configuration.versionNote")} <a href="blog/odoo-api-key-setup.html">${t("userGuide.configuration.versionNoteLink")}</a></p>`)}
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
                <section id="features">
                    <h2>${t("userGuide.features.title")}</h2>
                    <h3>${t("userGuide.features.freePlanTitle")} <span class="etiqueta">${t("userGuide.features.freeBadge")}</span></h3>
                    <ul>
                        <li><strong>${t("userGuide.features.free.contactViewing")}</strong>: <span>${t("userGuide.features.free.contactViewingDesc")}</span></li>
                        <li><strong>${t("userGuide.features.free.smartDetection")}</strong>: <span>${t("userGuide.features.free.smartDetectionDesc")}</span></li>
                        <li><strong>${t("userGuide.features.free.emailLogging")}</strong>: <span>${t("userGuide.features.free.emailLoggingDesc")}</span></li>
                        <li><strong>${t("userGuide.features.free.recordCreation")}</strong>: <span>${t("userGuide.features.free.recordCreationDesc")}</span></li>
                        <li><strong>${t("userGuide.features.free.limitedRecords")}</strong>: <span>${t("userGuide.features.free.limitedRecordsDesc")}</span></li>
                        <li><strong>${t("userGuide.features.free.refresh")}</strong>: <span>${t("userGuide.features.free.refreshDesc")}</span></li>
                        <li><strong>${t("userGuide.features.free.undo")}</strong>: <span>${t("userGuide.features.free.undoDesc")}</span></li>
                    </ul>
                    <h3>${t("userGuide.features.plusPlanTitle")} <span class="etiqueta">${t("userGuide.features.plusBadge")}</span></h3>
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
                        <li><strong>${t("userGuide.features.plus.chatterNotes")}</strong>: <span>${t("userGuide.features.plus.chatterNotesDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.notifications")}</strong>: <span>${t("userGuide.features.plus.notificationsDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.autolog")}</strong>: <span>${t("userGuide.features.plus.autologDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.multiCompany")}</strong>: <span>${t("userGuide.features.plus.multiCompanyDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.quotations")}</strong>: <span>${t("userGuide.features.plus.quotationsDesc")}</span></li>
                        <li><strong>${t("userGuide.features.plus.salesOrders")}</strong>: <span>${t("userGuide.features.plus.salesOrdersDesc")}</span></li>
                    </ul>
                </section>
                <section id="subscription">
                    <h2>${t("userGuide.subscription.title")}</h2>
                    <h3>${t("userGuide.subscription.howToSubscribe")}</h3>
                    <ol class="pasos">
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
                    ${nota('info', html`<p><strong>${t("userGuide.subscription.licenseInfoTitle")}</strong></p> <span>${t("userGuide.subscription.licenseInfoDesc")}</span>`)}
                    ${nota('info', html`<p><strong>${t("userGuide.subscription.freeTrialTitle")}</strong></p> <span>${t("userGuide.subscription.freeTrialDesc")}</span>`)}
                    ${nota('info', html`<p><strong>${t("userGuide.subscription.regionalPricingTitle")}</strong></p> <span>${t("userGuide.subscription.regionalPricingDesc")}</span>`)}
                    <h3>${t("userGuide.subscription.howToCancel")}</h3>
                    <p>${t("userGuide.subscription.cancelIntro")}</p>
                    <ol class="pasos">
                        <li>${t("userGuide.subscription.cancelStep1")}</li>
                        <li>${t("userGuide.subscription.cancelStep2")}</li>
                        <li>${t("userGuide.subscription.cancelStep3")}</li>
                    </ol>
                    <p>${t("userGuide.subscription.cancelNote")}</p>
                </section>
                <section id="team">
                    <h2>${t("userGuide.team.title")}</h2>
                    <p><span>${t("userGuide.team.intro")}</span> <a href="team.html">${t("userGuide.team.introLink")}</a></p>
                    <h3 id="team-invite">${t("userGuide.team.invite.title")}</h3>
                    <p>${t("userGuide.team.invite.intro")}</p>
                    <ol class="pasos">
                        <li><strong>${t("userGuide.team.invite.s1t")}</strong> <span>${t("userGuide.team.invite.s1x")}</span> <a href="https://polar.sh/integration-node/portal" target="_blank" rel="noopener">${t("userGuide.team.invite.s1link")}</a></li>
                        <li><strong>${t("userGuide.team.invite.s2t")}</strong> <span>${t("userGuide.team.invite.s2x")}</span></li>
                        <li><strong>${t("userGuide.team.invite.s3t")}</strong> <span>${t("userGuide.team.invite.s3x")}</span></li>
                    </ol>
                    ${nota('info', html`<p>${t("userGuide.team.invite.note")}</p>`)}
                    <h3 id="team-invited">${t("userGuide.team.invited.title")}</h3>
                    <p>${t("userGuide.team.invited.intro")}</p>
                    <ol class="pasos">
                        <li><strong>${t("userGuide.team.invited.s1t")}</strong> <span>${t("userGuide.team.invited.s1x")}</span></li>
                        <li><strong>${t("userGuide.team.invited.s2t")}</strong> <span>${t("userGuide.team.invited.s2x")}</span></li>
                        <li><strong>${t("userGuide.team.invited.s3t")}</strong> <span>${t("userGuide.team.invited.s3x")}</span></li>
                    </ol>
                    ${nota('info', html`<p>${t("userGuide.team.invited.note1")}</p>`)}
                    ${nota('info', html`<p>${t("userGuide.team.invited.note2")}</p>`)}
                    <h3 id="team-switch">${t("userGuide.team.switch.title")}</h3>
                    <p>${t("userGuide.team.switch.intro")}</p>
                    <ol class="pasos">
                        <li><strong>${t("userGuide.team.switch.s1t")}</strong> <span>${t("userGuide.team.switch.s1x")}</span> <a href="https://polar.sh/integration-node/portal" target="_blank" rel="noopener">${t("userGuide.team.switch.s1link")}</a></li>
                        <li><strong>${t("userGuide.team.switch.s2t")}</strong> <span>${t("userGuide.team.switch.s2x")}</span></li>
                        <li><strong>${t("userGuide.team.switch.s3t")}</strong> <span>${t("userGuide.team.switch.s3x")}</span></li>
                    </ol>
                    ${nota('aviso', html`<p>${t("userGuide.team.switch.warn")}</p>`)}
                </section>
                <section id="email-logging">
                    <h2>${t("userGuide.emailLogging.title")}</h2>
                    <h3>${t("userGuide.emailLogging.howToLog")}</h3>
                    <ol class="pasos">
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
                    ${nota('info', html`<p><strong>${t("userGuide.emailLogging.internalNoteTitle")}</strong></p> <span>${t("userGuide.emailLogging.internalNoteDesc")}</span>`)}
                    <h3>${t("userGuide.emailLogging.duplicateTitle")}</h3>
                    <p>${t("userGuide.emailLogging.duplicateIntro")}</p>
                    <ol>
                        <li><strong>${t("userGuide.emailLogging.visualIndicator")}</strong>: <span>${t("userGuide.emailLogging.visualIndicatorDesc")}</span></li>
                        <li><strong>${t("userGuide.emailLogging.serverSide")}</strong>: <span>${t("userGuide.emailLogging.serverSideDesc")}</span></li>
                    </ol>
                    ${nota('info', html`<p><strong>${t("userGuide.emailLogging.importantTitle")}</strong></p> <span>${t("userGuide.emailLogging.importantDesc")}</span>`)}
                </section>
                <section id="record-menu">
                    <h2>${t("userGuide.recordMenu.title")}</h2>
                    <p>${t("userGuide.recordMenu.intro")}</p>
                    <h3>${t("userGuide.recordMenu.copyLinkTitle")}</h3>
                    <p>${t("userGuide.recordMenu.copyLinkDesc")}</p>
                    <h3>${t("userGuide.recordMenu.writeNoteTitle")} <span class="etiqueta">${t("userGuide.features.plusBadge")}</span></h3>
                    <p>${t("userGuide.recordMenu.writeNoteDesc")}</p>
                    <h3>${t("userGuide.recordMenu.autoLogTitle")} <span class="etiqueta">${t("userGuide.features.plusBadge")}</span></h3>
                    <p>${t("userGuide.recordMenu.autoLogDesc")}</p>
                    <h3>${t("userGuide.recordMenu.closingTitle")}</h3>
                    <p>${t("userGuide.recordMenu.closingDesc")}</p>
                </section>
                <section id="autolog">
                    <h2>${t("userGuide.autolog.title")} <span class="etiqueta">${t("userGuide.features.plusBadge")}</span></h2>
                    <p>${t("userGuide.autolog.intro")}</p>
                    ${nota('info', html`<p><strong>${t("userGuide.autolog.betaTitle")}</strong></p> <span>${t("userGuide.autolog.betaDesc")}</span>`)}
                    <h3>${t("userGuide.autolog.requirementsTitle")}</h3>
                    <ul>
                        <li>${t("userGuide.autolog.requirement1")}</li>
                        <li>${t("userGuide.autolog.requirement2")}</li>
                        <li>${t("userGuide.autolog.requirement3")}</li>
                        <li>${t("userGuide.autolog.requirement4")}</li>
                    </ul>
                    <h3>${t("userGuide.autolog.activateTitle")}</h3>
                    <ol class="pasos">
                        <li>${t("userGuide.autolog.activateStep1")}</li>
                        <li>${t("userGuide.autolog.activateStep2")}</li>
                        <li>${t("userGuide.autolog.activateStep3")}</li>
                        <li>${t("userGuide.autolog.activateStep4")}</li>
                    </ol>
                    ${nota('aviso', html`<p><strong>${t("userGuide.autolog.forwardOnlyTitle")}</strong></p> <span>${t("userGuide.autolog.forwardOnlyDesc")}</span>`)}
                    <h3>${t("userGuide.autolog.whatGetsLoggedTitle")}</h3>
                    <p>${t("userGuide.autolog.whatGetsLoggedDesc")}</p>
                    <ul>
                        <li>${t("userGuide.autolog.logged1")}</li>
                        <li>${t("userGuide.autolog.logged2")}</li>
                        <li>${t("userGuide.autolog.logged3")}</li>
                        <li>${t("userGuide.autolog.logged4")}</li>
                        <li>${t("userGuide.autolog.logged5")}</li>
                    </ul>
                    ${nota('info', html`<p><strong>${t("userGuide.autolog.internalNoteTitle")}</strong></p> <span>${t("userGuide.autolog.internalNoteDesc")}</span>`)}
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
                <section id="related-contacts">
                    <h2>${t("userGuide.relatedContacts.title")} <span class="etiqueta">${t("userGuide.features.plusBadge")}</span></h2>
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
                <section id="recent-activities">
                    <h2>${t("userGuide.recentActivities.title")} <span class="etiqueta">${t("userGuide.features.plusBadge")}</span></h2>
                    <p>${t("userGuide.recentActivities.intro")}</p>
                    <h3>${t("userGuide.recentActivities.timestampTitle")}</h3>
                    <p>${t("userGuide.recentActivities.timestampDesc")}</p>
                    <h3>${t("userGuide.recentActivities.jumpTitle")}</h3>
                    <p>${t("userGuide.recentActivities.jumpDesc")}</p>
                </section>
                <section id="opportunities">
                    <h2>${t("userGuide.opportunities.title")}</h2>
                    <h3>${t("userGuide.opportunities.viewingOpportunities")}</h3>
                    <h4>${t("userGuide.opportunities.whatRecordsShown")}</h4>
                    <ul>
                        <li>${t("userGuide.opportunities.leadRecords1")}</li>
                        <li>${t("userGuide.opportunities.leadRecords2")}</li>
                    </ul>
                    <h3>${t("userGuide.opportunities.creatingLeads")}</h3>
                    <p>${t("userGuide.opportunities.creatingLeadsIntro")}</p>
                    <ol class="pasos">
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
                    ${nota('aviso', html`<p><strong>${t("userGuide.opportunities.importantTitle")}</strong></p> <span>${t("userGuide.opportunities.importantDesc")}</span>`)}
                </section>
                <section id="quotations">
                    <h2>${t("userGuide.quotations.title")} <span class="etiqueta">${t("userGuide.features.plusBadge")}</span></h2>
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
                    ${nota('info', html`<p>${t("userGuide.quotations.hideNote")}</p>`)}
                </section>
                <section id="sales-orders">
                    <h2>${t("userGuide.salesOrders.title")} <span class="etiqueta">${t("userGuide.features.plusBadge")}</span></h2>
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
                    ${nota('info', html`<p>${t("userGuide.salesOrders.hideNote")}</p>`)}
                </section>
                <section id="tasks-tickets">
                    <h2>${t("userGuide.tasksTickets.title")}</h2>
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
                <section id="financial">
                    <h2>${t("userGuide.financial.title")} <span class="etiqueta">${t("userGuide.features.plusBadge")}</span></h2>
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
                    ${nota('info', html`<p>${t("userGuide.financial.hideNote")}</p>`)}
                </section>
                <section id="notifications">
                    <h2>${t("userGuide.notifications.title")} <span class="etiqueta">${t("userGuide.features.plusBadge")}</span></h2>
                    <p>${t("userGuide.notifications.intro")}</p>
                    <h3>${t("userGuide.notifications.prerequisiteTitle")}</h3>
                    <p>${t("userGuide.notifications.prerequisiteDesc")}</p>
                    <ol>
                        <li>${t("userGuide.notifications.prerequisiteStep1")}</li>
                        <li>${t("userGuide.notifications.prerequisiteStep2")}</li>
                        <li>${t("userGuide.notifications.prerequisiteStep3")}</li>
                    </ol>
                    ${nota('info', html`<p>${t("userGuide.notifications.prerequisiteNote")}</p>`)}
                    <h3>${t("userGuide.notifications.setupTitle")}</h3>
                    <ol class="pasos">
                        <li><strong>${t("userGuide.notifications.setupStep1Title")}</strong><span>${t("userGuide.notifications.setupStep1Desc")}</span></li>
                        <li><strong>${t("userGuide.notifications.setupStep2Title")}</strong><span>${t("userGuide.notifications.setupStep2Desc")}</span></li>
                        <li><strong>${t("userGuide.notifications.setupStep3Title")}</strong><span>${t("userGuide.notifications.setupStep3Desc")}</span></li>
                    </ol>
                    ${nota('info', html`<p><strong>${t("userGuide.notifications.setupNoteTitle")}</strong></p> <span>${t("userGuide.notifications.setupNoteDesc")}</span>`)}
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
                    ${nota('info', html`<p><strong>${t("userGuide.notifications.mentionHowItWorksTitle")}</strong></p> <span>${t("userGuide.notifications.mentionHowItWorksDesc")}</span>
                        <ul style="margin-top: 0.5rem;">
                            <li>${t("userGuide.notifications.mentionHowItWorks1")}</li>
                            <li>${t("userGuide.notifications.mentionHowItWorks2")}</li>
                        </ul>`)}
                    <h3>${t("userGuide.notifications.shortcutTitle")}</h3>
                    <p>${t("userGuide.notifications.shortcutDesc")}</p>
                    ${nota('info', html`<p><strong>${t("userGuide.notifications.shortcutNoteTitle")}</strong></p> <span>${t("userGuide.notifications.shortcutNoteDesc")}</span>`)}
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
                <section id="multi-company">
                    <h2>${t("userGuide.multiCompany.title")} <span class="etiqueta">${t("userGuide.features.plusBadge")}</span></h2>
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
                    ${nota('info', html`<p><strong>${t("userGuide.multiCompany.persistTitle")}</strong></p> <span>${t("userGuide.multiCompany.persistDesc")}</span>`)}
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
                    ${nota('aviso', html`<p><strong>${t("userGuide.multiCompany.shareWarningTitle")}</strong></p> <span>${t("userGuide.multiCompany.shareWarningDesc")}</span>`)}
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
                <section id="troubleshooting">
                    <h2>${t("userGuide.troubleshooting.title")}</h2>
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
                        <li><strong>${t("userGuide.troubleshooting.sidebarEmptyStep1")}</strong><span>${t("userGuide.troubleshooting.sidebarEmptyStep1Desc")}</span></li>
                        <li><strong>${t("userGuide.troubleshooting.sidebarEmptyStep2")}</strong><span>${t("userGuide.troubleshooting.sidebarEmptyStep2Desc")}</span></li>
                        <li><strong>${t("userGuide.troubleshooting.sidebarEmptyStep3")}</strong><span>${t("userGuide.troubleshooting.sidebarEmptyStep3Desc")}</span></li>
                    </ol>
                    <p><span>${t("userGuide.troubleshooting.sidebarEmptyOutro")}</span> <a href="mailto:odoointegrations.team@gmail.com">odoointegrations.team@gmail.com</a></p>
                    <h3>${t("userGuide.troubleshooting.sessionExpired")}</h3>
                    <p>${t("userGuide.troubleshooting.sessionExpiredDesc")}</p>
                    ${nota('info', html`<p>${t("userGuide.troubleshooting.sessionExpiredNote")}</p>`)}
                    <h3>${t("userGuide.troubleshooting.selfHostedPermissions")}</h3>
                    <p>${t("userGuide.troubleshooting.selfHostedIntro")}</p>
                    <ol>
                        <li><strong>${t("userGuide.troubleshooting.permissionPopup")}</strong>: <span>${t("userGuide.troubleshooting.permissionPopupDesc")}</span></li>
                        <li><strong>${t("userGuide.troubleshooting.extensionConflict")}</strong>: <span>${t("userGuide.troubleshooting.extensionConflictDesc")}</span></li>
                        <li><strong>${t("userGuide.troubleshooting.temporaryDisable")}</strong>: <span>${t("userGuide.troubleshooting.temporaryDisableDesc")}</span></li>
                    </ol>
                    ${nota('info', html`<p><strong>${t("userGuide.troubleshooting.selfHostedNoteTitle")}</strong></p> <span>${t("userGuide.troubleshooting.selfHostedNoteDesc")}</span>`)}
                </section>
                <section id="faq">
                    <h2>${t("userGuide.faq.title")}</h2>
                    <h3>${t("userGuide.faq.generalTitle")}</h3>
                        <h4>${t("userGuide.faq.q1")}</h4>
                        <p>${t("userGuide.faq.a1")}</p>
                        <h4>${t("userGuide.faq.q2")}</h4>
                        <p>${t("userGuide.faq.a2")}</p>
                        <h4>${t("userGuide.faq.qApiKey")}</h4>
                        <p>${t("userGuide.faq.aApiKey")}</p>
                        <h4>${t("userGuide.faq.q3")}</h4>
                        <p>${t("userGuide.faq.a3")}</p>
                    <h3>${t("userGuide.faq.subscriptionTitle")}</h3>
                        <h4>${t("userGuide.faq.q4")}</h4>
                        <p>${t("userGuide.faq.a4")}</p>
                        <h4>${t("userGuide.faq.q5")}</h4>
                        <p>${t("userGuide.faq.a5")}</p>
                    <h3>${t("userGuide.faq.privacyTitle")}</h3>
                        <h4>${t("userGuide.faq.q6")}</h4>
                        <p>${t("userGuide.faq.a6")}</p>
                        <h4>${t("userGuide.faq.q7")}</h4>
                        <p>${t("userGuide.faq.a7")}</p>
                        <h4>${t("userGuide.faq.q8")}</h4>
                        <p>${t("userGuide.faq.a8")}</p>
                </section>
                <section>
                    <h2>${t("userGuide.help.title")}</h2>
                    <h3>${t("userGuide.help.contactSupport")}</h3>
                    <p>${t("userGuide.help.contactDesc")}</p>
                    <ul>
                        <li><strong>${t("userGuide.help.emailLabel")}</strong>: <a href="mailto:odoointegrations.team@gmail.com">odoointegrations.team@gmail.com</a></li>
                        <li>${t("userGuide.help.includeVersion")}</li>
                        <li>${t("userGuide.help.includeScreenshots")}</li>
                    </ul>
                </section>`,
  })}
${pieGmail(ctx)}`;
}
