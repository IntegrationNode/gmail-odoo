// Página changelog.html de la web (spec 122: convertida una vez desde static-i18n). Se edita aquí: el HTML en las
// plantillas html``, los textos como ${t('clave')} en locales/<idioma>.json.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '../sitio/prefijo.js';
import { idiomaScript } from '../sitio/idioma.js';

export const ruta = "changelog.html";
export const prioridad = "0.5";
export const frecuencia = "weekly";
export const activa = null;
export const urlBoton = "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&utm_medium=web&utm_campaign=site&utm_content=changelog_navbar";
export const pieConServicios = true;
export const precios = false;
export const ogTipo = "article";
export const scripts = ["nav-menu.js"];

export const meta = (t) => ({
  descripcion: t("meta.changelog.description"),
  ogTitulo: t("meta.changelog.ogTitle"),
  ogDescripcion: t("meta.changelog.ogDescription"),
  twitterTitulo: t("meta.changelog.twitterTitle"),
  twitterDescripcion: t("meta.changelog.twitterDescription"),
  titulo: t("meta.changelog.title"),
});

export const estilo = raw(`
    <style>
        .changelog-page {
            padding: var(--spacing-xl) 0;
            background: var(--color-bg);
            min-height: 70vh;
        }

        .changelog-header {
            text-align: center;
            margin-bottom: var(--spacing-lg);
        }

        .changelog-header h1 {
            margin-bottom: var(--spacing-xs);
        }

        .changelog-header p {
            color: var(--color-text-light);
            font-size: 1.125rem;
        }

        .release-list {
            max-width: 900px;
            margin: 0 auto;
        }

        .release {
            background: white;
            border-radius: var(--radius-lg);
            padding: var(--spacing-md);
            margin-bottom: var(--spacing-md);
            border: 1px solid var(--color-border);
            box-shadow: var(--shadow-sm);
            transition: all var(--transition-base);
        }

        .release:hover {
            box-shadow: var(--shadow-lg);
            transform: translateY(-2px);
        }

        .release-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: var(--spacing-sm);
            padding-bottom: var(--spacing-sm);
            border-bottom: 2px solid var(--color-border);
        }

        .version-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: var(--color-primary);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: var(--radius-md);
            font-weight: 600;
            font-size: 1.125rem;
        }

        .version-badge .material-symbols-outlined {
            font-size: 20px;
            font-variation-settings:
                'FILL' 1,
                'wght' 400,
                'GRAD' 0,
                'opsz' 20;
        }

        .release-date {
            color: var(--color-text-light);
            font-size: 0.875rem;
            font-weight: 500;
        }

        .release-content h3 {
            color: var(--color-primary);
            font-size: 1rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-top: var(--spacing-sm);
            margin-bottom: var(--spacing-xs);
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .release-content h3 .material-symbols-outlined {
            font-size: 20px;
            font-variation-settings:
                'FILL' 1,
                'wght' 400,
                'GRAD' 0,
                'opsz' 20;
        }

        .release-content ul {
            margin-left: 1.5rem;
            margin-bottom: var(--spacing-sm);
        }

        .release-content li {
            margin-bottom: 0.5rem;
            color: var(--color-text);
            line-height: 1.6;
        }

        .release-content li strong {
            color: var(--color-text);
        }

        .badge-new {
            display: inline-block;
            background: var(--color-badge);
            color: var(--color-badge-text);
            padding: 0.125rem 0.5rem;
            border-radius: 8px;
            font-size: 0.75rem;
            font-weight: 600;
            margin-left: 0.5rem;
            text-transform: uppercase;
        }

        .badge-fixed {
            display: inline-block;
            background: #DCFCE7;
            color: #166534;
            padding: 0.125rem 0.5rem;
            border-radius: 8px;
            font-size: 0.75rem;
            font-weight: 600;
            margin-left: 0.5rem;
            text-transform: uppercase;
        }

        .badge-improved {
            display: inline-block;
            background: #FEF3C7;
            color: #92400E;
            padding: 0.125rem 0.5rem;
            border-radius: 8px;
            font-size: 0.75rem;
            font-weight: 600;
            margin-left: 0.5rem;
            text-transform: uppercase;
        }

        .subscription-notice {
            background: var(--color-bg-highlight);
            border-left: 4px solid var(--color-primary);
            padding: var(--spacing-sm);
            border-radius: var(--radius-sm);
            margin-top: var(--spacing-xs);
            font-size: 0.875rem;
            color: var(--color-text-light);
        }

        .subscription-notice strong {
            color: var(--color-primary);
        }

        @media (max-width: 768px) {
            .release-header {
                flex-direction: column;
                align-items: flex-start;
                gap: var(--spacing-xs);
            }

            .changelog-header h1 {
                font-size: 2rem;
            }
        }
    </style>`);

export const jsonld = [];

export const cuerpo = (ctx) => {
  const { t } = ctx;
  const p = prefijo(ctx);
  return html`
    <main>

    <!-- Changelog Content -->
    <section class="changelog-page">
        <div class="container">
            <div class="changelog-header">
                <h1>${t("changelogPage.header.title")}</h1>
                <p>${t("changelogPage.header.subtitle")}</p>
            </div>

            <div class="release-list">

                <!-- Version 1.0.4.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 1.0.4.0
                        </div>
                        <div class="release-date">December 12, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1040.fewerCalls")}</strong> - <span>${t("changelogPage.v1040.fewerCallsDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1040.overdue")}</strong> - <span>${t("changelogPage.v1040.overdueDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1040.companyKept")}</strong> - <span>${t("changelogPage.v1040.companyKeptDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1040.autologReliable")}</strong> - <span>${t("changelogPage.v1040.autologReliableDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 1.0.3.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 1.0.3.0
                        </div>
                        <div class="release-date">December 5, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1030.taskProject")}</strong> - <span>${t("changelogPage.v1030.taskProjectDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1030.dbInactive")}</strong> - <span>${t("changelogPage.v1030.dbInactiveDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1030.browserAccess")}</strong> - <span>${t("changelogPage.v1030.browserAccessDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1030.plusStatus")}</strong> - <span>${t("changelogPage.v1030.plusStatusDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1030.expandContact")}</strong> - <span>${t("changelogPage.v1030.expandContactDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1030.slowLoad")}</strong> - <span>${t("changelogPage.v1030.slowLoadDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1030.logRefresh")}</strong> - <span>${t("changelogPage.v1030.logRefreshDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 1.0.2.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 1.0.2.0
                        </div>
                        <div class="release-date">November 14, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1020.dbChanged")}</strong> - <span>${t("changelogPage.v1020.dbChangedDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1020.plusLost")}</strong> - <span>${t("changelogPage.v1020.plusLostDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1020.noticesNoReload")}</strong> - <span>${t("changelogPage.v1020.noticesNoReloadDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1020.reloadGmail")}</strong> - <span>${t("changelogPage.v1020.reloadGmailDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 1.0.1.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 1.0.1.0
                        </div>
                        <div class="release-date">November 7, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1010.team")}</strong> - <span>${t("changelogPage.v1010.teamDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1010.invite")}</strong> - <span>${t("changelogPage.v1010.inviteDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">workspace_premium</span> <span>${t("changelogPage.sections.plusFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1010.plusList")}</strong> - <span>${t("changelogPage.v1010.plusListDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1010.licenseKey")}</strong> - <span>${t("changelogPage.v1010.licenseKeyDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1010.nameless")}</strong> - <span>${t("changelogPage.v1010.namelessDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1010.appOdoo")}</strong> - <span>${t("changelogPage.v1010.appOdooDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 1.0.0.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 1.0.0.0
                        </div>
                        <div class="release-date">October 31, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1000.look")}</strong> - <span>${t("changelogPage.v1000.lookDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1000.undo")}</strong> - <span>${t("changelogPage.v1000.undoDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1000.language")}</strong> - <span>${t("changelogPage.v1000.languageDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1000.firstSteps")}</strong> - <span>${t("changelogPage.v1000.firstStepsDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">workspace_premium</span> <span>${t("changelogPage.sections.plusFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1000.pager")}</strong> - <span>${t("changelogPage.v1000.pagerDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1000.messages")}</strong> - <span>${t("changelogPage.v1000.messagesDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1000.followup")}</strong> - <span>${t("changelogPage.v1000.followupDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1000.openInOdoo")}</strong> - <span>${t("changelogPage.v1000.openInOdooDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1000.clearMessages")}</strong> - <span>${t("changelogPage.v1000.clearMessagesDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1000.otherContacts")}</strong> - <span>${t("changelogPage.v1000.otherContactsDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v1000.notices")}</strong> - <span>${t("changelogPage.v1000.noticesDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1000.permission")}</strong> - <span>${t("changelogPage.v1000.permissionDesc")}</span></li>
                            <li><strong>${t("changelogPage.v1000.overdue")}</strong> - <span>${t("changelogPage.v1000.overdueDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.8.9.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.8.9.0
                        </div>
                        <div class="release-date">October 24, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0890.installOpensGmail")}</strong> - <span>${t("changelogPage.v0890.installOpensGmailDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0890.contactNotFound")}</strong> - <span>${t("changelogPage.v0890.contactNotFoundDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.8.8.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.8.8.0
                        </div>
                        <div class="release-date">October 18, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0880.autodetect")}</strong> - <span>${t("changelogPage.v0880.autodetectDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0880.odoo20")}</strong> - <span>${t("changelogPage.v0880.odoo20Desc")}</span></li>
                            <li><strong>${t("changelogPage.v0880.plusLicense")}</strong> - <span>${t("changelogPage.v0880.plusLicenseDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.8.7.1 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.8.7.1
                        </div>
                        <div class="release-date">October 15, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0871.reliableConnection")}</strong> - <span>${t("changelogPage.v0871.reliableConnectionDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.8.7.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.8.7.0
                        </div>
                        <div class="release-date">October 12, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">thumb_up</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0870.updateNotice")}</strong> - <span>${t("changelogPage.v0870.updateNoticeDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.8.6.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.8.6.0
                        </div>
                        <div class="release-date">October 10, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">thumb_up</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0860.openTabs")}</strong> - <span>${t("changelogPage.v0860.openTabsDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.8.5.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.8.5.0
                        </div>
                        <div class="release-date">October 9, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0850.settingsSave")}</strong> - <span>${t("changelogPage.v0850.settingsSaveDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0850.sections")}</strong> - <span>${t("changelogPage.v0850.sectionsDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0850.connectionErrors")}</strong> - <span>${t("changelogPage.v0850.connectionErrorsDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0850.apiKey")}</strong> - <span>${t("changelogPage.v0850.apiKeyDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.8.3.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.8.3.0
                        </div>
                        <div class="release-date">September 7, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0830.contactsMenu")}</strong> - <span>${t("changelogPage.v0830.contactsMenuDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0830.panel")}</strong> - <span>${t("changelogPage.v0830.panelDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0830.settingsClick")}</strong> - <span>${t("changelogPage.v0830.settingsClickDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.8.2.2 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.8.2.2
                        </div>
                        <div class="release-date">September 1, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0822.panel")}</strong> - <span>${t("changelogPage.v0822.panelDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0822.attachmentNotice")}</strong> - <span>${t("changelogPage.v0822.attachmentNoticeDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0822.attachmentPartial")}</strong> - <span>${t("changelogPage.v0822.attachmentPartialDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.8.2.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.8.2.0
                        </div>
                        <div class="release-date">August 22, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0820.salesOrders")}</strong><span class="badge-new">PLUS</span> - <span>${t("changelogPage.v0820.salesOrdersDesc")}</span></li>
                        </ul>
                    </div>
                </div>
                <!-- Version 0.8.1.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.8.1.0
                        </div>
                        <div class="release-date">August 21, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0810.financial")}</strong> - <span>${t("changelogPage.v0810.financialDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0810.overdue")}</strong> - <span>${t("changelogPage.v0810.overdueDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0810.attachments")}</strong> - <span>${t("changelogPage.v0810.attachmentsDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0810.errors")}</strong> - <span>${t("changelogPage.v0810.errorsDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0810.closedTasks")}</strong> - <span>${t("changelogPage.v0810.closedTasksDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0810.debtAmounts")}</strong> - <span>${t("changelogPage.v0810.debtAmountsDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.8.0.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.8.0.0
                        </div>
                        <div class="release-date">August 1, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0800.recordMenu")}</strong> - <span>${t("changelogPage.v0800.recordMenuDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0800.quotations")}</strong><span class="badge-new">PLUS</span> - <span>${t("changelogPage.v0800.quotationsDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0800.contactMatching")}</strong> - <span>${t("changelogPage.v0800.contactMatchingDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.7.1.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.7.1.0
                        </div>
                        <div class="release-date">July 24, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0710.createFeedback")}</strong> - <span>${t("changelogPage.v0710.createFeedbackDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.7.0.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.7.0.0
                        </div>
                        <div class="release-date">July 12, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0700.notifCategories")}</strong> - <span>${t("changelogPage.v0700.notifCategoriesDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0700.sidebarAutoOpen")}</strong> - <span>${t("changelogPage.v0700.sidebarAutoOpenDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.6.0.2 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.6.0.2
                        </div>
                        <div class="release-date">June 14, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0602.odoo17Tasks")}</strong> - <span>${t("changelogPage.v0602.odoo17TasksDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0602.versionDisplay")}</strong> - <span>${t("changelogPage.v0602.versionDisplayDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.6.0.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.6.0.0
                        </div>
                        <div class="release-date">June 4, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0600.cookieAuth")}</strong> - <span>${t("changelogPage.v0600.cookieAuthDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">thumb_up</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0600.apiKeyInSettings")}</strong> - <span>${t("changelogPage.v0600.apiKeyInSettingsDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0600.smartContact")}</strong> - <span>${t("changelogPage.v0600.smartContactDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0600.hideSections")}</strong> - <span>${t("changelogPage.v0600.hideSectionsDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.5.2.1 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.5.2.1
                        </div>
                        <div class="release-date">May 25, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0521.odoo16Financial")}</strong> - <span>${t("changelogPage.v0521.odoo16FinancialDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.5.2.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.5.2.0
                        </div>
                        <div class="release-date">May 24, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0520.overdueBlock")}</strong> - <span>${t("changelogPage.v0520.overdueBlockDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">thumb_up</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0520.financialLabels")}</strong> - <span>${t("changelogPage.v0520.financialLabelsDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0520.multiTenantSetup")}</strong> - <span>${t("changelogPage.v0520.multiTenantSetupDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.5.1.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.5.1.0
                        </div>
                        <div class="release-date">May 10, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0510.quickContactActions")}</strong> - <span>${t("changelogPage.v0510.quickContactActionsDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0510.activityTimestamps")}</strong> - <span>${t("changelogPage.v0510.activityTimestampsDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">thumb_up</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0510.clearerSetupErrors")}</strong> - <span>${t("changelogPage.v0510.clearerSetupErrorsDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.5.0.2 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.5.0.2
                        </div>
                        <div class="release-date">May 2, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><span>${t("changelogPage.v0502.financialOdoo16")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.5.0.1 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.5.0.1
                        </div>
                        <div class="release-date">April 28, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">thumb_up</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><span>${t("changelogPage.v0501.dedupCrossFlow")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.5.0.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.5.0.0
                        </div>
                        <div class="release-date">April 27, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0500.autoLogging")}</strong><span class="badge-new">PLUS</span> - <span>${t("changelogPage.v0500.autoLoggingDesc")}</span>
                                <ul>
                                    <li><span>${t("changelogPage.v0500.autoLoggingThread")}</span></li>
                                    <li><span>${t("changelogPage.v0500.autoLoggingMultiple")}</span></li>
                                    <li><span>${t("changelogPage.v0500.autoLoggingDistinguish")}</span></li>
                                    <li><span>${t("changelogPage.v0500.autoLoggingVisibility")}</span></li>
                                    <li><span>${t("changelogPage.v0500.autoLoggingHealth")}</span></li>
                                </ul>
                            </li>
                            <li><strong>${t("changelogPage.v0500.multiCompany")}</strong><span class="badge-new">PLUS</span> - <span>${t("changelogPage.v0500.multiCompanyDesc")}</span>
                                <ul>
                                    <li><span>${t("changelogPage.v0500.multiCompanySwitch")}</span></li>
                                    <li><span>${t("changelogPage.v0500.multiCompanyCorrect")}</span></li>
                                    <li><span>${t("changelogPage.v0500.multiCompanyDuplicates")}</span></li>
                                    <li><span>${t("changelogPage.v0500.multiCompanyOptions")}</span></li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.4.0.9 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.4.0.9
                        </div>
                        <div class="release-date">April 16, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">thumb_up</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0409.errorDetails")}</strong> — <span>${t("changelogPage.v0409.errorDetailsDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.4.0.8 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.4.0.8
                        </div>
                        <div class="release-date">April 15, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><span>${t("changelogPage.v0408.contactNameFix")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.4.0.6 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.4.0.6
                        </div>
                        <div class="release-date">April 2, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><span>${t("changelogPage.v0406.financialFieldsFix")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.4.0.5 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.4.0.5
                        </div>
                        <div class="release-date">April 1, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><span>${t("changelogPage.v0405.errorClassification")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.4.0.4 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.4.0.4
                        </div>
                        <div class="release-date">March 31, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><span>${t("changelogPage.v0404.errorMessages")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.4.0.3 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.4.0.3
                        </div>
                        <div class="release-date">March 21, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><span>${t("changelogPage.v0403.setupGuide")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.4.0.2 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.4.0.2
                        </div>
                        <div class="release-date">March 21, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><span>${t("changelogPage.v0402.bugFixes")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.4.0.1 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.4.0.1
                        </div>
                        <div class="release-date">March 6, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><span>${t("changelogPage.v0401.bugFixes")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.4.0.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.4.0.0
                        </div>
                        <div class="release-date">March 4, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0400.notificationOrganization")}</strong><span class="badge-new">PLUS</span> - <span>${t("changelogPage.v0400.notificationOrganizationDesc")}</span>
                                <ul>
                                    <li><span>${t("changelogPage.v0400.moduleBadges")}</span></li>
                                    <li><span>${t("changelogPage.v0400.mentionedBadge")}</span></li>
                                    <li><span>${t("changelogPage.v0400.sidebarShortcut")}</span></li>
                                    <li><span>${t("changelogPage.v0400.configurable")}</span></li>
                                </ul>
                            </li>
                        </ul>
                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><span>${t("changelogPage.v0400.generalImprovements")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><span>${t("changelogPage.v0400.settingsScrollFix")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.3.1.3 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.3.1.3
                        </div>
                        <div class="release-date">February 22, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><span>${t("changelogPage.v0313.minorImprovements")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.3.1.2 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.3.1.2
                        </div>
                        <div class="release-date">February 17, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0312.attachments")}</strong> - <span>${t("changelogPage.v0312.attachmentsDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.3.1.1 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.3.1.1
                        </div>
                        <div class="release-date">February 17, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">bug_report</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0311.emailDate")}</strong> - <span>${t("changelogPage.v0311.emailDateDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0311.contactDetection")}</strong> - <span>${t("changelogPage.v0311.contactDetectionDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.3.1.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.3.1.0
                        </div>
                        <div class="release-date">February 13, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0310.duplicateDetection")}</strong> - <span>${t("changelogPage.v0310.duplicateDetectionDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0310.emailLogging")}</strong> - <span>${t("changelogPage.v0310.emailLoggingDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">bug_report</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0310.currencySymbol")}</strong> - <span>${t("changelogPage.v0310.currencySymbolDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0310.odoo19Api")}</strong> - <span>${t("changelogPage.v0310.odoo19ApiDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.3.0.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.3.0.0
                        </div>
                        <div class="release-date">February 8, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0300.globalSidebar")}</strong> - <span>${t("changelogPage.v0300.globalSidebarDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0300.grouping")}</strong><span class="badge-new">PLUS</span> - <span>${t("changelogPage.v0300.groupingDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0300.emailParticipants")}</strong><span class="badge-new">PLUS</span> - <span>${t("changelogPage.v0300.emailParticipantsDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0300.recentActivities")}</strong><span class="badge-new">PLUS</span> - <span>${t("changelogPage.v0300.recentActivitiesDesc")}</span></li>
                        </ul>
                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0300.uiRefresh")}</strong> - <span>${t("changelogPage.v0300.uiRefreshDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.2.2.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.2.2.0
                        </div>
                        <div class="release-date">January 31, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0220.selfHosted")}</strong> - <span>${t("changelogPage.v0220.selfHostedDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0220.security")}</strong> - <span>${t("changelogPage.v0220.securityDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.2.1.1 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.2.1.1
                        </div>
                        <div class="release-date">January 26, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">bug_report</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0211.attachments")}</strong> - <span>${t("changelogPage.v0211.attachmentsDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.2.1.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.2.1.0
                        </div>
                        <div class="release-date">January 25, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0210.odoo191")}</strong> - <span>${t("changelogPage.v0210.odoo191Desc")}</span></li>
                            <li><strong>${t("changelogPage.v0210.dutch")}</strong> - <span>${t("changelogPage.v0210.dutchDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0210.analytics")}</strong> - <span>${t("changelogPage.v0210.analyticsDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.2.0.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.2.0.0
                        </div>
                        <div class="release-date">January 16, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0200.freeTrial")}</strong><span class="badge-new">PLUS</span> - <span>${t("changelogPage.v0200.freeTrialDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0200.regionalPricing")}</strong> - <span>${t("changelogPage.v0200.regionalPricingDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0200.newLanguages")}</strong> - <span>${t("changelogPage.v0200.newLanguagesDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.1.2.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.1.2.0
                        </div>
                        <div class="release-date">January 7, 2026</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0120.versionDisplay")}</strong> - <span>${t("changelogPage.v0120.versionDisplayDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0120.localizedUserGuide")}</strong> - <span>${t("changelogPage.v0120.localizedUserGuideDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0120.feedbackButton")}</strong> - <span>${t("changelogPage.v0120.feedbackButtonDesc")}</span></li>
                        </ul>

                        <h3><span class="material-symbols-outlined">bug_report</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0120.toRecipientFix")}</strong> - <span>${t("changelogPage.v0120.toRecipientFixDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.1.1.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.1.1.0
                        </div>
                        <div class="release-date">December 24, 2025</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0110.visualIndicator")}</strong> - <span>${t("changelogPage.v0110.visualIndicatorDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0110.quoteLevels")}</strong><span class="badge-new">PLUS</span> - <span>${t("changelogPage.v0110.quoteLevelsDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.1.0.0 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.1.0.0
                        </div>
                        <div class="release-date">December 6, 2025</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0100.multiLanguage")}</strong> - <span>${t("changelogPage.v0100.multiLanguageDesc")}</span></li>
                        </ul>

                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0100.accessibility")}</strong> - <span>${t("changelogPage.v0100.accessibilityDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0100.toastNotifications")}</strong> - <span>${t("changelogPage.v0100.toastNotificationsDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0100.rateLimiting")}</strong> - <span>${t("changelogPage.v0100.rateLimitingDesc")}</span></li>
                        </ul>

                        <h3><span class="material-symbols-outlined">code</span> <span>${t("changelogPage.sections.technical")}</span></h3>
                        <ul>
                            <li>${t("changelogPage.v0100.typescript")}</li>
                            <li>${t("changelogPage.v0100.jest")}</li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.0.0.6 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.0.0.6
                        </div>
                        <div class="release-date">November 30, 2025</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0006.gmailFix")}</strong> - <span>${t("changelogPage.v0006.gmailFixDesc")}</span></li>
                        </ul>

                        <h3><span class="material-symbols-outlined">update</span> <span>${t("changelogPage.sections.dependencies")}</span></h3>
                        <ul>
                            <li>${t("changelogPage.v0006.inboxsdk")}</li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.0.0.5 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.0.0.5
                        </div>
                        <div class="release-date">November 16, 2025</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0005.emailHeaders")}</strong> - <span>${t("changelogPage.v0005.emailHeadersDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0005.duplicateDetection")}</strong> - <span>${t("changelogPage.v0005.duplicateDetectionDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0005.relatedContacts")}</strong><span class="badge-new">PLUS</span> - <span>${t("changelogPage.v0005.relatedContactsDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0005.conditionalTooltips")}</strong> - <span>${t("changelogPage.v0005.conditionalTooltipsDesc")}</span></li>
                        </ul>

                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0005.headerFix")}</strong> - <span>${t("changelogPage.v0005.headerFixDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.0.0.4 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.0.0.4
                        </div>
                        <div class="release-date">November 12, 2025</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0004.odoo19")}</strong> - <span>${t("changelogPage.v0004.odoo19Desc")}</span></li>
                            <li><strong>${t("changelogPage.v0004.settingsExp")}</strong> - <span>${t("changelogPage.v0004.settingsExpDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0004.searchBehavior")}</strong><span class="badge-new">PLUS</span> - <span>${t("changelogPage.v0004.searchBehaviorDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0004.setupInstructions")}</strong> - <span>${t("changelogPage.v0004.setupInstructionsDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.0.0.3 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.0.0.3
                        </div>
                        <div class="release-date">November 10, 2025</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">build</span> <span>${t("changelogPage.sections.bugFixes")}</span></h3>
                        <ul>
                            <li>${t("changelogPage.v0003.minorFixes")}</li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.0.0.2 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">new_releases</span>
                            <span>${t("changelogPage.version")}</span> 0.0.0.2
                        </div>
                        <div class="release-date">November 6, 2025</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">star</span> <span>${t("changelogPage.sections.newFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0002.financialInsights")}</strong><span class="badge-new">PLUS</span> - <span>${t("changelogPage.v0002.financialInsightsDesc")}</span></li>
                        </ul>

                        <h3><span class="material-symbols-outlined">auto_awesome</span> <span>${t("changelogPage.sections.improvements")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0002.visualEnhancements")}</strong> - <span>${t("changelogPage.v0002.visualEnhancementsDesc")}</span></li>
                        </ul>
                    </div>
                </div>

                <!-- Version 0.0.0.1 -->
                <div class="release">
                    <div class="release-header">
                        <div class="version-badge">
                            <span class="material-symbols-outlined">rocket_launch</span>
                            <span>${t("changelogPage.version")}</span> 0.0.0.1
                        </div>
                        <div class="release-date">November 2, 2025</div>
                    </div>
                    <div class="release-content">
                        <h3><span class="material-symbols-outlined">celebration</span> <span>${t("changelogPage.sections.initialRelease")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0001.contactCompany")}</strong> - <span>${t("changelogPage.v0001.contactCompanyDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0001.crmOpportunities")}</strong> - <span>${t("changelogPage.v0001.crmOpportunitiesDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0001.projectTasks")}</strong> - <span>${t("changelogPage.v0001.projectTasksDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0001.helpdeskTickets")}</strong> - <span>${t("changelogPage.v0001.helpdeskTicketsDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0001.emailLogging")}</strong> - <span>${t("changelogPage.v0001.emailLoggingDesc")}</span></li>
                        </ul>

                        <h3><span class="material-symbols-outlined">workspace_premium</span> <span>${t("changelogPage.sections.plusFeatures")}</span></h3>
                        <ul>
                            <li><strong>${t("changelogPage.v0001.advancedSearch")}</strong> - <span>${t("changelogPage.v0001.advancedSearchDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0001.extendedViews")}</strong> - <span>${t("changelogPage.v0001.extendedViewsDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0001.relatedContacts")}</strong> - <span>${t("changelogPage.v0001.relatedContactsDesc")}</span></li>
                            <li><strong>${t("changelogPage.v0001.customization")}</strong> - <span>${t("changelogPage.v0001.customizationDesc")}</span></li>
                        </ul>
                        <div class="subscription-notice">
                            <strong>${t("changelogPage.subscriptionRequired")}</strong> <span>${t("changelogPage.subscriptionRequiredDesc")}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- CTA Section -->
            <div class="pricing-cta" style="margin-top: var(--spacing-xl); border-radius: var(--radius-lg);">
                <div class="container">
                    <h2>${t("changelogPage.cta.title")}</h2>
                    <p>${t("changelogPage.cta.subtitle")}</p>
                    <div class="cta-buttons">
                        <a href="https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&amp;utm_medium=web&amp;utm_campaign=site&amp;utm_content=changelog_cta" target="_blank" class="btn btn-primary btn-lg">${t("changelogPage.cta.install")}</a>
                        <a href="pricing.html" class="btn btn-secondary btn-lg">${t("changelogPage.cta.viewPricing")}</a>
                    </div>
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
    
    
`;
};
