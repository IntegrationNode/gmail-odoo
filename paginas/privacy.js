// Página privacy.html de la web (spec 122: convertida una vez desde static-i18n). Se edita aquí: el HTML en las
// plantillas html``, los textos como ${t('clave')} en locales/<idioma>.json.
import { html, raw } from '@integrationnode/ui/html';
import { prefijo } from '../sitio/prefijo.js';
import { idiomaScript } from '../sitio/idioma.js';

export const ruta = "privacy.html";
export const prioridad = "0.3";
export const frecuencia = "yearly";
export const activa = null;
export const urlBoton = "https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/?utm_source=landing&utm_medium=web&utm_campaign=site&utm_content=privacy_navbar";
export const pieConServicios = true;
export const precios = false;
export const ogTipo = "article";
export const scripts = ["nav-menu.js"];

export const meta = (t) => ({
  descripcion: t("meta.privacy.description"),
  ogTitulo: t("meta.privacy.ogTitle"),
  ogDescripcion: t("meta.privacy.ogDescription"),
  twitterTitulo: t("meta.privacy.twitterTitle"),
  twitterDescripcion: t("meta.privacy.twitterDescription"),
  titulo: t("meta.privacy.title"),
});


export const jsonld = [];

export const cuerpo = (ctx) => {
  const { t } = ctx;
  const p = prefijo(ctx);
  return html`
    <main>

    <div class="privacy-page">
        <div class="container">
            <h1>${t("privacyPage.title")}</h1>
            <p class="last-updated"><span>${t("privacyPage.lastUpdated")}</span>: December 5, 2026</p>

            <section class="policy-section">
                <h2>${t("privacyPage.overview.title")}</h2>
                <p>${t("privacyPage.overview.intro")}</p>
                <p><span>${t("privacyPage.overview.forms")}</span> <a href="#website-forms">${t("privacyPage.overview.formsLink")}</a>.</p>
                <p><strong>${t("privacyPage.overview.developer")}</strong> OdooIntegrations Team</p>
            </section>

            <section class="policy-section">
                <h2>${t("privacyPage.infoCollect.title")}</h2>
                <h3>${t("privacyPage.infoCollect.gmailData")}</h3>
                <p>${t("privacyPage.infoCollect.gmailDataDesc")}</p>
                <ul>
                    <li><strong>${t("privacyPage.infoCollect.senderRecipient")}</strong> <span>${t("privacyPage.infoCollect.senderRecipientDesc")}</span></li>
                    <li><strong>${t("privacyPage.infoCollect.emailSubject")}</strong> <span>${t("privacyPage.infoCollect.emailSubjectDesc")}</span></li>
                    <li><strong>${t("privacyPage.infoCollect.emailDate")}</strong> <span>${t("privacyPage.infoCollect.emailDateDesc")}</span></li>
                    <li><strong>${t("privacyPage.infoCollect.accountEmail")}</strong> <span>${t("privacyPage.infoCollect.accountEmailDesc")}</span></li>
                    <li><strong>${t("privacyPage.infoCollect.notificationHeaders")}</strong> <span>${t("privacyPage.infoCollect.notificationHeadersDesc")}</span></li>
                    <li><strong>${t("privacyPage.infoCollect.attachments")}</strong> <span>${t("privacyPage.infoCollect.attachmentsDesc")}</span></li>
                </ul>

                <h3>${t("privacyPage.infoCollect.odooData")}</h3>
                <p>${t("privacyPage.infoCollect.odooDataDesc")}</p>
                <ul>
                    <li>${t("privacyPage.infoCollect.odooData1")}</li>
                    <li>${t("privacyPage.infoCollect.odooData2")}</li>
                    <li>${t("privacyPage.infoCollect.odooData3")}</li>
                    <li>${t("privacyPage.infoCollect.odooData4")}</li>
                    <li>${t("privacyPage.infoCollect.odooData5")}</li>
                    <li>${t("privacyPage.infoCollect.odooData6")}</li>
                </ul>

                <h3>${t("privacyPage.infoCollect.autoLoggingData")}</h3>
                <p>${t("privacyPage.infoCollect.autoLoggingDataDesc")}</p>
                <ul>
                    <li>${t("privacyPage.infoCollect.autoLoggingData1")}</li>
                    <li>${t("privacyPage.infoCollect.autoLoggingData2")}</li>
                    <li>${t("privacyPage.infoCollect.autoLoggingData3")}</li>
                </ul>
                <p><strong>${t("privacyPage.infoCollect.autoLoggingDataNoteTitle")}</strong> <span>${t("privacyPage.infoCollect.autoLoggingDataNote")}</span></p>

                <h3>${t("privacyPage.infoCollect.configData")}</h3>
                <p>${t("privacyPage.infoCollect.configDataDesc")}</p>
                <ul>
                    <li>${t("privacyPage.infoCollect.configData1")}</li>
                    <li>${t("privacyPage.infoCollect.configData2")}</li>
                    <li>${t("privacyPage.infoCollect.configData3")}</li>
                    <li>${t("privacyPage.infoCollect.configData4")}</li>
                    <li>${t("privacyPage.infoCollect.configData5")}</li>
                    <li>${t("privacyPage.infoCollect.configData6")}</li>
                    <li>${t("privacyPage.infoCollect.configData7")}</li>
                </ul>

                <h3>${t("privacyPage.infoCollect.openTabs")}</h3>
                <p>${t("privacyPage.infoCollect.openTabsDesc")}</p>
            </section>

            <section class="policy-section">
                <h2>${t("privacyPage.howWeUse.title")}</h2>
                <p>${t("privacyPage.howWeUse.intro")}</p>
                <ul>
                    <li><strong>${t("privacyPage.howWeUse.displayContact")}</strong> <span>${t("privacyPage.howWeUse.displayContactDesc")}</span></li>
                    <li><strong>${t("privacyPage.howWeUse.createRecords")}</strong> <span>${t("privacyPage.howWeUse.createRecordsDesc")}</span></li>
                    <li><strong>${t("privacyPage.howWeUse.logEmails")}</strong> <span>${t("privacyPage.howWeUse.logEmailsDesc")}</span></li>
                    <li><strong>${t("privacyPage.howWeUse.searchFilter")}</strong> <span>${t("privacyPage.howWeUse.searchFilterDesc")}</span></li>
                    <li><strong>${t("privacyPage.howWeUse.caching")}</strong> <span>${t("privacyPage.howWeUse.cachingDesc")}</span></li>
                    <li><strong>${t("privacyPage.howWeUse.autoLog")}</strong> <span>${t("privacyPage.howWeUse.autoLogDesc")}</span></li>
                    <li><strong>${t("privacyPage.howWeUse.notifications")}</strong> <span>${t("privacyPage.howWeUse.notificationsDesc")}</span></li>
                    <li><strong>${t("privacyPage.howWeUse.statistics")}</strong> <span>${t("privacyPage.howWeUse.statisticsDesc")}</span></li>
                    <li><strong>${t("privacyPage.howWeUse.subscription")}</strong> <span>${t("privacyPage.howWeUse.subscriptionDesc")}</span></li>
                    <li><strong>${t("privacyPage.howWeUse.autodetect")}</strong> <span>${t("privacyPage.howWeUse.autodetectDesc")}</span></li>
                </ul>
            </section>

            <section class="policy-section">
                <h2>${t("privacyPage.storage.title")}</h2>
                <p><strong>${t("privacyPage.storage.localOnly")}</strong> <span>${t("privacyPage.storage.localOnlyDesc")}</span></p>
                <p><strong>${t("privacyPage.storage.transmission")}</strong> <span>${t("privacyPage.storage.transmissionDesc")}</span></p>
                <p><strong>${t("privacyPage.storage.cache")}</strong> <span>${t("privacyPage.storage.cacheDesc")}</span></p>
            </section>

            <section class="policy-section">
                <h2>${t("privacyPage.thirdParty.title")}</h2>
                <h3>Polar (<span>${t("privacyPage.thirdParty.paymentProcessing")}</span>)</h3>
                <p>${t("privacyPage.thirdParty.polarIntro")}</p>
                <ul>
                    <li>${t("privacyPage.thirdParty.polar1")}</li>
                    <li>${t("privacyPage.thirdParty.polar2")}</li>
                    <li>${t("privacyPage.thirdParty.polar3")}</li>
                    <li>${t("privacyPage.thirdParty.polar4")}</li>
                </ul>
                <p><strong>${t("privacyPage.thirdParty.polarPolicy")}</strong> <a href="https://polar.sh/legal/privacy" target="_blank">https://polar.sh/legal/privacy</a></p>
                <p><strong>${t("privacyPage.thirdParty.important")}</strong> <span>${t("privacyPage.thirdParty.importantDesc")}</span></p>

                <h3>${t("privacyPage.thirdParty.pricing")}</h3>
                <p>${t("privacyPage.thirdParty.parityDesc")}</p>

                <h3>InboxSDK (<span>${t("privacyPage.thirdParty.gmailIntegration")}</span>)</h3>
                <p>${t("privacyPage.thirdParty.inboxsdkDesc")}</p>

                <h3>PostHog (<span>${t("privacyPage.thirdParty.analytics")}</span>)</h3>
                <p>${t("privacyPage.thirdParty.posthogIntro")}</p>
                <ul>
                    <li>${t("privacyPage.thirdParty.posthog1")}</li>
                    <li>${t("privacyPage.thirdParty.posthog2")}</li>
                    <li>${t("privacyPage.thirdParty.posthog3")}</li>
                    <li>${t("privacyPage.thirdParty.posthog4")}</li>
                </ul>
                <p><strong>${t("privacyPage.thirdParty.posthogPolicy")}</strong> <a href="https://posthog.com/privacy" target="_blank">https://posthog.com/privacy</a></p>
                <p><strong>${t("privacyPage.thirdParty.optOut")}</strong> <span>${t("privacyPage.thirdParty.optOutDesc")}</span></p>
                <p><strong>${t("privacyPage.thirdParty.errorReports")}</strong> <span>${t("privacyPage.thirdParty.errorReportsDesc")}</span> <a href="mailto:odoointegrations.team@gmail.com">odoointegrations.team@gmail.com</a>.</p>
            </section>

            <section class="policy-section">
                <h2>${t("privacyPage.dataSharing.title")}</h2>
                <p><strong>${t("privacyPage.dataSharing.noShare")}</strong></p>
                <p>${t("privacyPage.dataSharing.onlyWith")}</p>
                <ul>
                    <li><strong>${t("privacyPage.dataSharing.yourOdoo")}</strong> <span>${t("privacyPage.dataSharing.yourOdooDesc")}</span></li>
                    <li><strong>Polar:</strong> <span>${t("privacyPage.dataSharing.polarDesc")}</span></li>
                    <li><strong>PostHog:</strong> <span>${t("privacyPage.dataSharing.posthogDesc")}</span></li>
                    <li><strong>${t("privacyPage.dataSharing.parity")}</strong> <span>${t("privacyPage.dataSharing.parityDesc")}</span></li>
                    <li><strong>${t("privacyPage.dataSharing.gmailApi")}</strong> <span>${t("privacyPage.dataSharing.gmailApiDesc")}</span></li>
                    <li><strong>${t("privacyPage.dataSharing.googleForms")}</strong> <span>${t("privacyPage.dataSharing.googleFormsDesc")}</span></li>
                    <li><strong>${t("privacyPage.dataSharing.github")}</strong> <span>${t("privacyPage.dataSharing.githubDesc")}</span></li>
                </ul>
                <p>${t("privacyPage.dataSharing.transfers")}</p>
                <p>${t("privacyPage.dataSharing.doesNot")}</p>
                <ul>
                    <li>${t("privacyPage.dataSharing.notSell")}</li>
                    <li>${t("privacyPage.dataSharing.notAdvertising")}</li>
                    <li>${t("privacyPage.dataSharing.notDeveloper")}</li>
                </ul>
            </section>

            <section class="policy-section">
                <h2>${t("privacyPage.googleApi.title")}</h2>
                <p><span>${t("privacyPage.googleApi.intro")}</span> <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank">Google API Services User Data Policy</a>, <span>${t("privacyPage.googleApi.limitedUse")}</span></p>
                <p><strong>${t("privacyPage.googleApi.compliance")}</strong></p>
                <ul>
                    <li>${t("privacyPage.googleApi.compliance1")}</li>
                    <li>${t("privacyPage.googleApi.compliance2")}</li>
                    <li>${t("privacyPage.googleApi.compliance3")}</li>
                    <li>${t("privacyPage.googleApi.compliance4")}</li>
                    <li>${t("privacyPage.googleApi.compliance5")}</li>
                    <li>${t("privacyPage.googleApi.compliance6")}</li>
                </ul>
            </section>

            <section class="policy-section">
                <h2>${t("privacyPage.permissions.title")}</h2>
                <p>${t("privacyPage.permissions.intro")}</p>

                <h3>${t("privacyPage.permissions.required")}</h3>
                <ul>
                    <li><strong>scripting:</strong> <span>${t("privacyPage.permissions.scripting")}</span></li>
                    <li><strong>storage:</strong> <span>${t("privacyPage.permissions.storage")}</span></li>
                    <li><strong>host_permissions (mail.google.com):</strong> <span>${t("privacyPage.permissions.hostGmail")}</span></li>
                    <li><strong>host_permissions (*.odoo.com):</strong> <span>${t("privacyPage.permissions.hostOdoo")}</span></li>
                    <li><strong>host_permissions (api.polar.sh):</strong> <span>${t("privacyPage.permissions.hostPolar")}</span></li>
                    <li><strong>host_permissions (api.paritydeals.com):</strong> <span>${t("privacyPage.permissions.hostParity")}</span></li>
                </ul>

                <h3>${t("privacyPage.permissions.optional")}</h3>
                <p>${t("privacyPage.permissions.optionalIntro")}</p>
                <ul>
                    <li><strong>optional_host_permissions (https://*/*):</strong> <span>${t("privacyPage.permissions.optionalDesc")}</span></li>
                    <li><strong>identity:</strong> <span>${t("privacyPage.permissions.optionalIdentity")}</span></li>
                    <li><strong>alarms:</strong> <span>${t("privacyPage.permissions.optionalAlarms")}</span></li>
                </ul>
                <p><strong>${t("privacyPage.permissions.note")}</strong> <span>${t("privacyPage.permissions.noteDesc")}</span></p>

                <h3>${t("privacyPage.permissions.whenRequested")}</h3>
                <p>${t("privacyPage.permissions.whenRequestedIntro")}</p>
                <ul>
                    <li>${t("privacyPage.permissions.whenRequested1")}</li>
                    <li>${t("privacyPage.permissions.whenRequested2")}</li>
                    <li>${t("privacyPage.permissions.whenRequested3")}</li>
                </ul>
                <p><strong>${t("privacyPage.permissions.canDeny")}</strong> <span>${t("privacyPage.permissions.canDenyDesc")}</span></p>

                <h3>${t("privacyPage.permissions.why")}</h3>
                <p>${t("privacyPage.permissions.whyIntro")}</p>
                <ul>
                    <li>${t("privacyPage.permissions.why1")}</li>
                    <li>${t("privacyPage.permissions.why2")}</li>
                    <li>${t("privacyPage.permissions.why3")}</li>
                    <li>${t("privacyPage.permissions.why4")}</li>
                </ul>
            </section>

            <section class="policy-section">
                <h2>${t("privacyPage.rights.title")}</h2>
                <p>${t("privacyPage.rights.intro")}</p>
                <ul>
                    <li><strong>${t("privacyPage.rights.access")}</strong> <span>${t("privacyPage.rights.accessDesc")}</span></li>
                    <li><strong>${t("privacyPage.rights.deletion")}</strong> <span>${t("privacyPage.rights.deletionDesc")}</span>
                        <ul>
                            <li>${t("privacyPage.rights.deletion1")}</li>
                            <li>${t("privacyPage.rights.deletion2")}</li>
                            <li>${t("privacyPage.rights.deletion3")}</li>
                        </ul>
                    </li>
                    <li><strong>${t("privacyPage.rights.portability")}</strong> <span>${t("privacyPage.rights.portabilityDesc")}</span></li>
                    <li><strong>${t("privacyPage.rights.control")}</strong> <span>${t("privacyPage.rights.controlDesc")}</span></li>
                </ul>
            </section>

            <section class="policy-section">
                <h2>${t("privacyPage.retention.title")}</h2>
                <p>${t("privacyPage.retention.intro")}</p>
                <ul>
                    <li><strong>${t("privacyPage.retention.configData")}</strong> <span>${t("privacyPage.retention.configDataDesc")}</span></li>
                    <li><strong>${t("privacyPage.retention.cachedData")}</strong> <span>${t("privacyPage.retention.cachedDataDesc")}</span></li>
                    <li><strong>${t("privacyPage.retention.preferences")}</strong> <span>${t("privacyPage.retention.preferencesDesc")}</span></li>
                </ul>
                <p>${t("privacyPage.retention.uninstall")}</p>
            </section>

            <section class="policy-section" id="website-forms">
                <h2>${t("privacyPage.websiteForms.title")}</h2>
                <p>${t("privacyPage.websiteForms.intro")}</p>
                <ul>
                    <li><strong>${t("privacyPage.websiteForms.waitlist")}</strong> <span>${t("privacyPage.websiteForms.waitlistDesc")}</span></li>
                    <li><strong>${t("privacyPage.websiteForms.services")}</strong> <span>${t("privacyPage.websiteForms.servicesDesc")}</span></li>
                </ul>
                <p>${t("privacyPage.websiteForms.where")}</p>
                <p><strong>${t("privacyPage.websiteForms.web3formsPolicy")}</strong> <a href="https://web3forms.com/privacy" target="_blank">https://web3forms.com/privacy</a></p>
                <p>${t("privacyPage.websiteForms.purpose")}</p>
                <ul>
                    <li>${t("privacyPage.websiteForms.purposeWaitlist")}</li>
                    <li>${t("privacyPage.websiteForms.purposeServices")}</li>
                </ul>
                <p>${t("privacyPage.websiteForms.retention")}</p>
                <ul>
                    <li>${t("privacyPage.websiteForms.retentionWaitlist")}</li>
                    <li>${t("privacyPage.websiteForms.retentionServices")}</li>
                </ul>
                <p>${t("privacyPage.websiteForms.retentionTrash")}</p>
                <p>${t("privacyPage.websiteForms.legalBasis")}</p>
                <p>${t("privacyPage.websiteForms.rights")}</p>
            </section>

            <section class="policy-section">
                <h2>${t("privacyPage.children.title")}</h2>
                <p>${t("privacyPage.children.desc")}</p>
            </section>

            <section class="policy-section">
                <h2>${t("privacyPage.changes.title")}</h2>
                <p>${t("privacyPage.changes.desc1")}</p>
                <p>${t("privacyPage.changes.desc2")}</p>
            </section>

            <section class="policy-section">
                <h2>${t("privacyPage.contact.title")}</h2>
                <p>${t("privacyPage.contact.desc")}</p>
                <p><strong>${t("privacyPage.overview.developer")}</strong> OdooIntegrations Team<br>
                <strong>Email:</strong> odoointegrations.team@gmail.com</p>
            </section>

            <section class="policy-section">
                <h2>${t("privacyPage.legal.title")}</h2>
                <p>${t("privacyPage.legal.desc1")}</p>
                <p>${t("privacyPage.legal.desc2")}</p>
                <p>${t("privacyPage.legal.desc3")}</p>
            </section>

            <div class="back-link">
                <a href="./">← <span>${t("privacyPage.backToHome")}</span></a>
            </div>
        </div>
    </div>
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
