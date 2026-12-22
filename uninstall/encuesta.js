// Encuesta de desinstalación (spec 034; en el sistema de diseño desde la spec 123, research R9). Es el <script> que
// vivía dentro de uninstall/index.html, con los mismos contratos (specs/034-uninstall-survey-context/contracts/):
// el contexto del fragmento de la URL, los 13 entry.* del Google Form con los mismos valores, y PostHog solo con #a=.
// Cambia de dónde salen los textos (el <script type="application/json" id="encuesta-datos"> de la página, que sale
// de datos/encuesta.json) y quién valida: interaccion.js del sistema, que lanza `formulario:valido`; aquí se envía y
// se pone data-estado (enviando, error, gracias) en el <form>.
(function () {
    'use strict';

    var DATOS = JSON.parse(document.getElementById('encuesta-datos').textContent);
    var I18N = DATOS.textos;

    // ---------- Contrato de la URL (contracts/uninstall-url.md) ----------
    // Los mismos patrones que gmail-extension/src/background/services/uninstall-survey/uninstall-url.ts.
    var PATTERNS = {
        v: /^\d+(\.\d+){1,3}$/,
        p: /^(free|plus)$/,
        s: /^(none|connected|logged)$/,
        ov: /^[0-9A-Za-z.~+-]{1,24}$/,
        oe: /^(e|c)$/,
        h: /^(odoo\.com|odoo\.sh|self-hosted)$/,
        l: /^(en|es|fr|de|it|nl|pt_BR)$/,
        a: /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
        d: /^1$/
    };

    function isValidInstallDate(value) {
        if (value === 'old') return true;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        var date = new Date(value + 'T00:00:00Z');
        if (isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return false;
        return date.getTime() <= Date.now();
    }

    /** Solo los parámetros válidos; los desconocidos se ignoran. */
    function readContext() {
        var params = new URLSearchParams(location.hash.slice(1));
        var ctx = {};
        Object.keys(PATTERNS).forEach(function (key) {
            var value = params.get(key);
            if (value !== null && PATTERNS[key].test(value)) ctx[key] = value;
        });
        var i = params.get('i');
        if (i !== null && isValidInstallDate(i)) ctx.i = i;
        return ctx;
    }

    var ctx = readContext();

    // ---------- Google Form (contracts/form-submission.md) ----------
    var FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfRhLcliEjGmyu1XCWht0AqP-7ykj7nONW_CVpNm6DV-SRK9Q/formResponse';
    var ENTRY = {
        reasons: 'entry.1591633300',
        improve: 'entry.326955045',
        odooVersion: 'entry.539732907',
        usage: 'entry.856095737',
        version: 'entry.1696159737',
        plan: 'entry.1470649061'
    };
    // Preguntas internas de la sección 2, a la que el formulario nunca lleva (T015, 13-oct-2026).
    var INTERNAL_ENTRY = {
        stage: 'entry.1178820917',
        installDate: 'entry.1135346881',
        edition: 'entry.1311209028',
        hosting: 'entry.2071997415',
        locale: 'entry.1629740373',
        analyticsId: 'entry.1003726422',
        build: 'entry.364659386'
    };
    // '0,1' declara que se pasó por la sección 2: sin eso Google descarta sus valores (verificado en T001).
    var PAGE_HISTORY = '0,1';

    // Textos exactos del Form (datos/encuesta.json): un carácter distinto rompe el envío sin aviso.
    var REASONS = DATOS.motivos.map(function (m) { return { key: m.clave, label: m.valor }; });
    var OTHER = DATOS.otro;
    var USAGE = DATOS.uso;

    function daysSinceInstall() {
        if (!ctx.i || ctx.i === 'old') return undefined;
        var install = Date.parse(ctx.i + 'T00:00:00Z');
        var now = new Date();
        var today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
        return Math.max(0, Math.floor((today - install) / 86400000));
    }

    /** Tramo de «How long» a partir de la fecha (data-model §3). */
    function usageBucket() {
        if (ctx.i === 'old') return USAGE[4];
        var days = daysSinceInstall();
        if (days === undefined) return undefined;
        if (days === 0) return USAGE[0];
        if (days <= 6) return USAGE[1];
        if (days <= 30) return USAGE[2];
        if (days <= 92) return USAGE[3];
        return USAGE[4];
    }

    var EDITION = { e: 'enterprise', c: 'community' };

    // ---------- Idioma (FR-011) ----------
    // Se traduce lo que se ve. Lo que se envía al Form son siempre los textos en inglés de REASONS y USAGE.

    /** El de la extensión (`l`); si no llega, el del navegador si es uno de los 7; si no, inglés. */
    function pickLanguage() {
        if (ctx.l && I18N[ctx.l]) return ctx.l;
        var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
        for (var i = 0; i < langs.length; i++) {
            var code = String(langs[i]).toLowerCase();
            if (code.indexOf('pt') === 0) return 'pt_BR';
            var base = code.split('-')[0];
            if (I18N[base]) return base;
        }
        return 'en';
    }

    var LANG = pickLanguage();
    var TEXT = I18N[LANG];
    var form = document.getElementById('survey');
    var $ = function (sel) { return document.querySelector(sel); };
    var poner = function (sel, texto) { var el = $(sel); if (el) el.textContent = texto; };
    /** El texto de una opción: el último <span> de la <label> de su casilla o píldora. */
    var ponerOpcion = function (id, texto) { var i = document.getElementById(id); if (i) i.parentNode.lastElementChild.textContent = texto; };

    /** Los textos del idioma elegido sobre el marcado de la pieza `formulario` (que sale en inglés). */
    function applyTexts() {
        document.documentElement.lang = LANG === 'pt_BR' ? 'pt-BR' : LANG;
        document.title = TEXT.title;
        poner('.pagina-encuesta__titulo', TEXT.heading);
        poner('.pagina-encuesta__aviso > span', TEXT.reloadNote);
        poner('.formulario__intro', TEXT.intro);
        poner('#reasons legend > span:first-child', TEXT.why);
        poner('#reasons legend .sr-only', TEXT.required);
        $('#reasons').setAttribute('data-error', TEXT.errReason);
        REASONS.forEach(function (r, idx) { ponerOpcion('reasons-' + idx, TEXT.reasons[r.key]); });
        ponerOpcion('reasons-otro', TEXT.other);
        var otherText = $('#reason-other-text');
        otherText.setAttribute('aria-label', TEXT.otherAria);
        otherText.setAttribute('data-error', TEXT.errOther);
        poner('label[for="improve"] > span:first-child', TEXT.improve);
        poner('label[for="odoo-version"] > span:first-child', TEXT.odooVersion);
        $('#odoo-version').setAttribute('placeholder', TEXT.odooPlaceholder);
        var usageLegend = $('#usage legend');
        if (usageLegend && usageLegend.firstChild) usageLegend.firstChild.textContent = TEXT.usage;
        USAGE.forEach(function (_, idx) { ponerOpcion('usage-' + idx, TEXT.usageOptions[idx]); });
        poner('.formulario__enviar-texto', TEXT.send);
        poner('.formulario__enviando > span', TEXT.sending);
        poner('.formulario__red > span', TEXT.netError);
        poner('#survey-gracias .formulario__gracias-texto', TEXT.thanks);
    }

    // ---------- PostHog (contracts/posthog-events.md) ----------
    var POSTHOG_URL = 'https://eu.i.posthog.com/capture/';
    var POSTHOG_KEY = 'phc_OAwR3rWOBJk9KH5PDXxG2ZXbq0ieq4j71elbZrOw66p';

    function baseProperties() {
        var props = { source: 'uninstall_page', is_unpacked: ctx.d === '1' };
        if (ctx.s) props.stage = ctx.s;
        if (ctx.v) props.extension_version = ctx.v;
        if (ctx.p) props.plan = ctx.p;
        if (ctx.ov) props.odoo_version = ctx.ov;
        if (ctx.oe) props.odoo_edition = EDITION[ctx.oe];
        if (ctx.h) props.host_pattern = ctx.h;
        var days = daysSinceInstall();
        if (days !== undefined) props.days_since_install = days;
        if (ctx.l) props.locale = ctx.l;
        return props;
    }

    /** Sin identificador no hay eventos (FR-002). Un fallo nunca afecta a la encuesta (FR-010). */
    function capture(event, extra) {
        if (!ctx.a) return;
        try {
            var properties = baseProperties();
            Object.keys(extra || {}).forEach(function (k) { properties[k] = extra[k]; });
            fetch(POSTHOG_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain' },
                body: JSON.stringify({
                    api_key: POSTHOG_KEY,
                    event: event,
                    distinct_id: ctx.a,
                    properties: properties,
                    timestamp: new Date().toISOString()
                }),
                keepalive: true
            }).catch(function () { /* bloqueador o sin red: la encuesta sigue */ });
        } catch (e) { /* idem */ }
    }

    /** Una vez por desinstalación: recargar no repite el evento. */
    function trackUninstall() {
        if (!ctx.a) return;
        var mark = 'uninstall_tracked:' + ctx.a;
        try {
            if (sessionStorage.getItem(mark)) return;
            sessionStorage.setItem(mark, '1');
        } catch (e) { /* sin sessionStorage se manda igual */ }
        capture('extension_uninstalled');
    }

    // ---------- Formulario ----------
    var askOdooVersion = !ctx.ov;
    var askUsage = !ctx.i;

    function showAskedFields() {
        // Solo se pregunta lo que no llega de la extensión (FR-007).
        $('#odoo-version').closest('.formulario__campo').hidden = !askOdooVersion;
        $('#usage').hidden = !askUsage;
    }

    function checkedReasons() {
        return Array.prototype.slice.call(form.querySelectorAll('input[name="reason"]:checked'))
            .map(function (input) { return input.value; });
    }

    function buildBody() {
        var body = new URLSearchParams();
        var reasons = checkedReasons();
        reasons.forEach(function (value) { body.append(ENTRY.reasons, value); });
        if (reasons.indexOf(OTHER) !== -1) {
            body.append(ENTRY.reasons + '.other_option_response', $('#reason-other-text').value.trim());
        }
        // Opcional (spec 140): vacío o con solo espacios, no se manda, como los demás campos opcionales.
        var improve = $('#improve').value.trim();
        if (improve) body.append(ENTRY.improve, improve);

        var odooVersion = askOdooVersion ? $('#odoo-version').value.trim() : ctx.ov;
        if (odooVersion) body.append(ENTRY.odooVersion, odooVersion);

        var usage = askUsage
            ? (form.querySelector('input[name="usage"]:checked') || {}).value
            : usageBucket();
        if (usage) body.append(ENTRY.usage, usage);

        if (ctx.v) body.append(ENTRY.version, ctx.v);
        if (ctx.p) body.append(ENTRY.plan, ctx.p);

        var internal = {
            stage: ctx.s,
            installDate: ctx.i === 'old' ? 'before 2026-03-04' : ctx.i,
            edition: ctx.oe ? EDITION[ctx.oe] : undefined,
            hosting: ctx.h,
            locale: ctx.l,
            analyticsId: ctx.a,
            build: ctx.d === '1' ? 'unpacked' : undefined
        };
        Object.keys(internal).forEach(function (k) {
            if (INTERNAL_ENTRY[k] && internal[k]) body.append(INTERNAL_ENTRY[k], internal[k]);
        });

        body.append('pageHistory', PAGE_HISTORY);
        body.append('fvv', '1');
        return body;
    }

    function reasonKeys() {
        return checkedReasons().map(function (value) {
            if (value === OTHER) return 'other';
            for (var i = 0; i < REASONS.length; i++) if (REASONS[i].label === value) return REASONS[i].key;
            return 'other';
        });
    }

    // interaccion.js ya validó (motivo, y el texto de «Otro» si está marcado; «mejorar» es opcional) y quitó data-estado.
    form.addEventListener('formulario:valido', function (event) {
        event.preventDefault();
        if (form.getAttribute('data-estado') === 'enviando') return;
        form.setAttribute('data-estado', 'enviando');

        var submitted = { reasons: reasonKeys(), asked_odoo_version: askOdooVersion, asked_usage_time: askUsage };

        fetch(FORM_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: buildBody() })
            .then(function () {
                // Respuesta opaca: lo que no lanza se da por enviado.
                capture('uninstall_survey_submitted', submitted);
                form.setAttribute('data-estado', 'gracias');
            })
            .catch(function () {
                form.setAttribute('data-estado', 'error');
            });
    });

    applyTexts();
    showAskedFields();
    trackUninstall();
})();
