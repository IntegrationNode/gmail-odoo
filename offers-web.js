/**
 * La oferta también en la web (spec 098 del repo de la extensión, specs/098-franja-ofertas-web).
 *
 * Lee el mismo offers/v1.json que la extensión y, mientras una oferta está en curso, pinta una franja
 * arriba (portada y precios) y una etiqueta bajo el precio anual de la tarjeta de Plus (precios).
 *
 * Las reglas de validez y de fechas son una copia de las de la extensión, para que la web nunca enseñe
 * una oferta que la extensión descarta ni al revés:
 *   - gmail-extension/src/shared/utils/offer-validation.ts (esquema, parseLocalDateTime)
 *   - gmail-extension/src/content/core/models/offer.model.ts (isRunning, getActiveOffer, el ordinal del 1)
 * Si cambia el esquema allí, hay que cambiarlo aquí también.
 *
 * Lo que el fichero no puede llevar sin romper la extensión (los textos en polaco y las frases de la
 * fecha) va en este script: PHRASES y OWN_TEXTS.
 */
(function () {
    'use strict';

    // ===========================================
    // Reglas de la extensión (copiadas)
    // ===========================================

    var OFFER_LOCALES = ['en', 'es', 'fr', 'de', 'it', 'nl', 'pt_BR'];
    var OFFERS_FILE_MAX_BYTES = 32 * 1024;
    var MAX_OFFERS = 10;
    var MAX_DURATION_MS = 31 * 24 * 60 * 60 * 1000;
    var MINUTE_MS = 60 * 1000;

    var OFFER_KEYS = ['id', 'starts', 'ends', 'audience', 'coupon', 'texts'];
    var REQUIRED_OFFER_KEYS = ['id', 'starts', 'ends', 'audience', 'texts'];
    var TEXT_FIELDS = ['label', 'title', 'body', 'banner'];
    var TEXT_LIMITS = { label: 24, title: 48, body: 120, banner: 100 };

    var ID_PATTERN = /^[a-z0-9][a-z0-9-]{2,63}$/;
    var COUPON_PATTERN = /^[A-Za-z0-9]{3,256}$/;
    var LOCAL_DATE_TIME = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;
    var CONTROL_CHARS = /[\u0000-\u001f\u007f]/;

    function isRecord(value) {
        return typeof value === 'object' && value !== null && !Array.isArray(value);
    }

    function hasExactKeys(value, allowed, required) {
        var keys = Object.keys(value);
        return keys.every(function (k) { return allowed.indexOf(k) !== -1; }) &&
            required.every(function (k) { return keys.indexOf(k) !== -1; });
    }

    /** `YYYY-MM-DDTHH:mm` en la hora local, sin `Date.parse`. `null` si no existe. */
    function parseLocalDateTime(value) {
        var match = LOCAL_DATE_TIME.exec(value);
        if (!match) return null;
        var year = +match[1], month = +match[2], day = +match[3], hour = +match[4], minute = +match[5];
        if (month < 1 || month > 12 || hour > 23 || minute > 59) return null;
        var date = new Date(year, month - 1, day, hour, minute);
        if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
        return date;
    }

    function textProblem(value, max) {
        if (typeof value !== 'string') return 'no es texto';
        if (value.trim() === '') return 'está vacío';
        if (CONTROL_CHARS.test(value)) return 'tiene caracteres de control';
        if (value.length > max) return 'pasa de ' + max + ' caracteres';
        return null;
    }

    function textsProblem(value) {
        if (!isRecord(value)) return 'texts: no es un objeto';
        if (!hasExactKeys(value, OFFER_LOCALES, OFFER_LOCALES)) return 'texts: idiomas';
        for (var i = 0; i < OFFER_LOCALES.length; i++) {
            var texts = value[OFFER_LOCALES[i]];
            if (!isRecord(texts) || !hasExactKeys(texts, TEXT_FIELDS, TEXT_FIELDS)) return 'texts: campos';
            for (var j = 0; j < TEXT_FIELDS.length; j++) {
                var problem = textProblem(texts[TEXT_FIELDS[j]], TEXT_LIMITS[TEXT_FIELDS[j]]);
                if (problem) return 'texts.' + OFFER_LOCALES[i] + '.' + TEXT_FIELDS[j] + ': ' + problem;
            }
        }
        return null;
    }

    function offerProblem(value) {
        if (!isRecord(value)) return 'no es un objeto';
        if (!hasExactKeys(value, OFFER_KEYS, REQUIRED_OFFER_KEYS)) return 'campos';
        if (typeof value.id !== 'string' || !ID_PATTERN.test(value.id)) return 'id';
        var starts = typeof value.starts === 'string' ? parseLocalDateTime(value.starts) : null;
        if (!starts) return 'starts';
        var ends = typeof value.ends === 'string' ? parseLocalDateTime(value.ends) : null;
        if (!ends) return 'ends';
        if (ends <= starts) return 'ends <= starts';
        if (ends.getTime() - starts.getTime() > MAX_DURATION_MS) return 'más de 31 días';
        if (value.audience !== 'free') return 'audience';
        if (value.coupon !== undefined && (typeof value.coupon !== 'string' || !COUPON_PATTERN.test(value.coupon))) {
            return 'coupon';
        }
        return textsProblem(value.texts);
    }

    /**
     * Las ofertas válidas del fichero, sin las de `id` repetido. `null` si el fichero entero no vale.
     * A diferencia de `parseOffersFile`, no quita las terminadas: de eso se encarga `isRunning`, con el
     * minuto de `ends` incluido (research R3).
     */
    function parseOffersText(text) {
        if (typeof text !== 'string') return null;
        if (new TextEncoder().encode(text).length > OFFERS_FILE_MAX_BYTES) return null;
        var raw;
        try {
            raw = JSON.parse(text);
        } catch (e) {
            return null;
        }
        if (!isRecord(raw) || !hasExactKeys(raw, ['offers'], ['offers'])) return null;
        if (!Array.isArray(raw.offers) || raw.offers.length > MAX_OFFERS) return null;
        var valid = raw.offers.filter(function (candidate) { return offerProblem(candidate) === null; });
        var counts = {};
        valid.forEach(function (offer) { counts[offer.id] = (counts[offer.id] || 0) + 1; });
        return valid.filter(function (offer) { return counts[offer.id] === 1; });
    }

    /** `ends` es un minuto: «23:59» dura hasta las 23:59:59. */
    function isRunning(offer, now) {
        var starts = parseLocalDateTime(offer.starts);
        var ends = parseLocalDateTime(offer.ends);
        return !!starts && !!ends && starts <= now && now.getTime() < ends.getTime() + MINUTE_MS;
    }

    /** Con varias en curso, la que empezó antes; si empatan, la primera del fichero. */
    function activeOffer(offers, now) {
        var best = null;
        offers.forEach(function (offer) {
            if (!isRunning(offer, now)) return;
            if (!best || parseLocalDateTime(offer.starts) < parseLocalDateTime(best.starts)) best = offer;
        });
        return best;
    }

    // ===========================================
    // Textos de la web
    // ===========================================

    /** Las frases con la fecha, por idioma de la web. `$1` es la fecha. */
    var PHRASES = {
        en: { until: 'Until $1', fromExtension: 'In the extension, until $1.', afterFirstYear: 'Then $1 a year.', seeAnnual: 'See the annual price', seePrices: 'See prices' },
        es: { until: 'Hasta el $1', fromExtension: 'Desde la extensión, hasta el $1.', afterFirstYear: 'Después, $1 al año.', seeAnnual: 'Ver el precio anual', seePrices: 'Ver los precios' },
        fr: { until: 'Jusqu’au $1', fromExtension: 'Depuis l’extension, jusqu’au $1.', afterFirstYear: 'Ensuite, $1 par an.', seeAnnual: 'Voir le prix annuel', seePrices: 'Voir les prix' },
        de: { until: 'Bis zum $1', fromExtension: 'In der Erweiterung, bis zum $1.', afterFirstYear: 'Danach $1 pro Jahr.', seeAnnual: 'Jahrespreis ansehen', seePrices: 'Preise ansehen' },
        it: { until: 'Fino al $1', fromExtension: 'Dall’estensione, fino al $1.', afterFirstYear: 'Poi $1 all’anno.', seeAnnual: 'Vedi il prezzo annuale', seePrices: 'Vedi i prezzi' },
        nl: { until: 'Tot $1', fromExtension: 'Via de extensie, tot $1.', afterFirstYear: 'Daarna $1 per jaar.', seeAnnual: 'Bekijk de jaarprijs', seePrices: 'Bekijk de prijzen' },
        pt: { until: 'Até $1', fromExtension: 'Pela extensão, até $1.', afterFirstYear: 'Depois, $1 por ano.', seeAnnual: 'Ver o preço anual', seePrices: 'Ver os preços' },
        pl: { until: 'Do $1', fromExtension: 'W rozszerzeniu, do $1.', afterFirstYear: 'Potem $1 rocznie.', seeAnnual: 'Zobacz cenę roczną', seePrices: 'Zobacz ceny' }
    };

    /**
     * El descuento de cada oferta sobre el anual de Plus, por su `id` (spec 123, research R4): offers/v1.json no puede
     * llevarlo (la extensión descarta claves nuevas, y un `coupon` sustituiría al del país al pagar). Con él, la tarjeta
     * de Precios enseña en grande lo que se paga el primer año; sin él, solo sale la tira. Al publicar una oferta se
     * añade aquí (docs/producto/ofertas-operativa.md); `npm test` de la web falla si falta el de una oferta vigente.
     */
    var OFFER_PCT = {
        'black-friday-2026': 25
    };

    /**
     * Textos por oferta para los idiomas de la web que el fichero no tiene (hoy, el polaco). Mismos topes de
     * largo que el fichero. Una oferta sin textos aquí se ve en inglés en esos idiomas.
     */
    var OWN_TEXTS = {
        'black-friday-2026': {
            pl: {
                label: 'Black Friday',
                title: 'Dodatkowe 25% na Plus roczny',
                body: 'Od Twojej ceny, w pierwszym roku.',
                banner: '25% dodatkowej zniżki od Twojej ceny w planie rocznym, w pierwszym roku'
            }
        }
    };

    var DAY_ONE_ORDINAL = { fr: '1er', it: '1°', pt: '1º' };

    /**
     * Un solo idioma para textos, frases y fecha, para que nunca se mezclen. `null` en `texts` significa que
     * salen del fichero con la clave `fileKey`; si no, son los propios de la web.
     */
    function localeFor(offer, htmlLang) {
        var lang = String(htmlLang || '').toLowerCase().split('-')[0];
        if (lang === 'pt') return { phrases: 'pt', fileKey: 'pt_BR', intl: 'pt-BR', own: null, fallback: false };
        if (lang === 'pl') {
            var own = OWN_TEXTS[offer.id] && OWN_TEXTS[offer.id].pl;
            if (own) return { phrases: 'pl', fileKey: null, intl: 'pl', own: own, fallback: false };
            return { phrases: 'en', fileKey: 'en', intl: 'en', own: null, fallback: true };
        }
        if (lang !== 'en' && OFFER_LOCALES.indexOf(lang) !== -1) {
            return { phrases: lang, fileKey: lang, intl: lang, own: null, fallback: false };
        }
        return { phrases: 'en', fileKey: 'en', intl: 'en', own: null, fallback: lang !== 'en' };
    }

    function textsFor(offer, locale) {
        return locale.own || offer.texts[locale.fileKey] || offer.texts.en;
    }

    /** «1 de diciembre», «1er décembre»… en el idioma elegido. */
    function untilDate(offer, locale) {
        var ends = parseLocalDateTime(offer.ends);
        if (!ends) return '';
        var ordinal = DAY_ONE_ORDINAL[locale.phrases];
        return new Intl.DateTimeFormat(locale.intl, { day: 'numeric', month: 'long' })
            .formatToParts(ends)
            .map(function (part) { return part.type === 'day' && part.value === '1' && ordinal ? ordinal : part.value; })
            .join('');
    }

    function phrase(locale, key, date) {
        return PHRASES[locale.phrases][key].replace('$1', date);
    }

    /** El `banner` con punto final, salvo que ya acabe en puntuación. */
    function bannerSentence(banner) {
        return /[.!?…]$/.test(banner) ? banner : banner + '.';
    }

    /**
     * Lo que se paga el primer año con la oferta, sobre el anual ya rebajado por el país, y su ahorro contra el anual
     * de lista. firstYear(136.8, 228, 25) → { amount: 102.6, save: 55 }.
     */
    function firstYear(annual, list, pct) {
        var amount = Math.round(annual * (100 - pct)) / 100;
        return { amount: amount, save: Math.round((1 - amount / list) * 100) };
    }

    var api = {
        parseLocalDateTime: parseLocalDateTime,
        parseOffersText: parseOffersText,
        isRunning: isRunning,
        activeOffer: activeOffer,
        localeFor: localeFor,
        textsFor: textsFor,
        untilDate: untilDate,
        phrase: phrase,
        bannerSentence: bannerSentence,
        PHRASES: PHRASES,
        OWN_TEXTS: OWN_TEXTS,
        OFFER_PCT: OFFER_PCT,
        firstYear: firstYear
    };

    if (typeof module !== 'undefined' && module.exports) module.exports = api;

    // ===========================================
    // Pintado (solo en el navegador)
    // ===========================================

    if (typeof document === 'undefined' || !document.currentScript) return;

    // `currentScript` solo existe mientras el script se ejecuta: la URL se calcula ya.
    var FILE_URL = new URL('offers/v1.json', document.currentScript.src).href;
    var STORE_URL = 'https://chromewebstore.google.com/detail/hfnfieecjinfkhbhpoigfnnddpfoeomm/' +
        '?utm_source=landing&utm_medium=web&utm_campaign=site&utm_content=offer_banner';
    var CARD_ANCHOR = '.pricing-card-extended.featured .price-annual-option';
    // La raíz del sitio (la carpeta del script), para enlazar a Precios en el idioma de la página.
    var SITE_URL = new URL('.', document.currentScript.src).href;

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function renderBanner(offer, locale, texts, date) {
        var banner = el('div', 'offer-banner');
        banner.setAttribute('role', 'region');
        banner.setAttribute('aria-labelledby', 'offer-banner-label');
        var inner = el('div', 'offer-banner__inner');
        var text = el('span', 'offer-banner__text');
        if (locale.fallback) text.setAttribute('lang', 'en');
        var label = el('span', 'offer-banner__label', texts.label);
        label.id = 'offer-banner-label';
        text.appendChild(label);
        text.appendChild(document.createTextNode(' ' + bannerSentence(texts.banner) + ' '));
        text.appendChild(el('span', 'offer-banner__until', phrase(locale, 'until', date)));
        var headerCta = document.querySelector('.nav-links .btn-primary');
        var cta = el('a', 'offer-banner__cta', (headerCta && headerCta.textContent.trim()) || 'Get Extension');
        cta.href = STORE_URL;
        cta.target = '_blank';
        cta.rel = 'noopener';
        cta.addEventListener('click', function () {
            if (typeof gtag === 'function') {
                gtag('event', 'offer_banner_clicked', {
                    offer_id: offer.id,
                    page: document.querySelector(CARD_ANCHOR) ? 'pricing' : 'home'
                });
            }
        });
        inner.appendChild(text);
        inner.appendChild(cta);
        banner.appendChild(inner);
        // La tira va bajo la barra de producto (tira gris, «Estados del precio»); en una página sin las barras del
        // sistema, arriba del todo como antes.
        var header = document.querySelector('header.cabecera');
        if (header) header.parentNode.insertBefore(banner, header.nextSibling);
        else document.body.insertBefore(banner, document.body.firstChild);
    }

    function tagFor(locale, texts, date) {
        var tag = el('div', 'offer-tag');
        if (locale.fallback) tag.setAttribute('lang', 'en');
        var badge = el('p', 'offer-tag__badge');
        badge.appendChild(el('span', 'offer-tag__label', texts.label));
        var dot = el('span', '', '\u00a0· ');
        dot.setAttribute('aria-hidden', 'true');
        badge.appendChild(dot);
        badge.appendChild(el('span', 'offer-tag__title', texts.title));
        tag.appendChild(badge);
        tag.appendChild(el('p', 'offer-tag__note', texts.body + ' ' + phrase(locale, 'fromExtension', date)));
        return tag;
    }

    /** El número como se lee en el idioma de la página (como regional-pricing.js): «102,60», «19». */
    function readable(amount) {
        if (Math.round(amount * 100) % 100 === 0) return String(Math.round(amount));
        try {
            return new Intl.NumberFormat((document.documentElement.lang || 'en').toLowerCase(),
                { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false }).format(amount);
        } catch (e) {
            return amount.toFixed(2);
        }
    }

    /** El importe con el símbolo y la posición que tiene el precio anual de la tarjeta («$136,80», «136,80 $»). */
    function withCurrency(cifra, number) {
        var price = cifra && cifra.querySelector('[data-price]');
        if (!price) return number;
        var pre = price.previousSibling && price.previousSibling.nodeType === 3 ? price.previousSibling.textContent : '';
        var post = price.nextSibling && price.nextSibling.nodeType === 3 ? price.nextSibling.textContent : '';
        return pre + number + post;
    }

    /** Cuando regional-pricing.js ha pintado los precios (la marca de <html>, o en cada `precios:listos`). */
    function whenPrices(fn) {
        if (document.documentElement.getAttribute('data-precios') === 'listos') fn();
        document.addEventListener('precios:listos', fn);
    }

    function link(text, href) {
        var a = el('a', 'enlace', text);
        a.href = href;
        return a;
    }

    function renderCard(offer, locale, texts, date) {
        var card = document.querySelector('.plan--plus');
        if (!card) {
            // Una página sin la tarjeta del sistema: la etiqueta bajo el anual, como antes.
            var anchor = document.querySelector(CARD_ANCHOR);
            if (anchor) anchor.parentNode.insertBefore(tagFor(locale, texts, date), anchor.nextSibling);
            return;
        }
        var monthly = card.querySelector('.relevo__mensual');
        var annual = card.querySelector('.relevo__anual');
        if (!monthly || !annual) {
            // Portada (sin selector): la etiqueta bajo la línea del anual, con «Ver los precios ›» (PortadaOferta).
            var block = card.querySelector(':is(h2, h3) + div'); // h2 en Precios, h3 en la portada (ui 1.2.0)
            if (!block) return;
            var tag = tagFor(locale, texts, date);
            var lang = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
            tag.appendChild(link(PHRASES[locale.phrases].seePrices, new URL((lang === 'en' ? '' : lang + '/') + 'pricing.html', SITE_URL).href));
            block.appendChild(tag);
            return;
        }
        // Precios, Mensual: la etiqueta y un enlace que pasa el selector a Anual (MensualOferta).
        var monthlyTag = tagFor(locale, texts, date);
        var toAnnual = link(PHRASES[locale.phrases].seeAnnual, '#p-a');
        toAnnual.addEventListener('click', function (e) {
            var radio = document.getElementById('p-a');
            if (!radio) return;
            e.preventDefault();
            radio.checked = true;
            radio.dispatchEvent(new Event('change', { bubbles: true }));
            radio.focus();
        });
        monthlyTag.appendChild(toAnnual);
        monthly.firstElementChild.appendChild(monthlyTag);
        // Precios, Anual: la etiqueta y, si sabemos el descuento de la oferta, el primer año en grande (TarjetaB).
        var annualTag = tagFor(locale, texts, date);
        annual.firstElementChild.appendChild(annualTag);
        var pct = OFFER_PCT[offer.id];
        var amountEl = card.querySelector('[data-oferta="importe"]');
        var saveEl = card.querySelector('[data-oferta="ahorro"]');
        if (typeof pct !== 'number' || !amountEl || !saveEl) return;
        var after = el('span', 'offer-tag__after');
        annualTag.querySelector('.offer-tag__note').appendChild(after);
        whenPrices(function () {
            var root = document.documentElement;
            var annualPrice = parseFloat(root.getAttribute('data-precio-anual'));
            var listPrice = parseFloat(root.getAttribute('data-precio-lista'));
            if (!isFinite(annualPrice) || !isFinite(listPrice) || listPrice <= 0) return;
            var r = firstYear(annualPrice, listPrice, pct);
            amountEl.textContent = readable(r.amount);
            saveEl.textContent = (saveEl.getAttribute('data-plantilla') || '').replace('{pct}', r.save);
            after.textContent = ' ' + phrase(locale, 'afterFirstYear', withCurrency(annual.querySelector('.cifra:not([data-oferta])'), readable(annualPrice)));
            card.setAttribute('data-oferta-activa', '');
        });
    }

    function render(text) {
        var offers = parseOffersText(text);
        if (!offers) return;
        var offer = activeOffer(offers, new Date());
        if (!offer) return;
        var locale = localeFor(offer, document.documentElement.lang);
        var texts = textsFor(offer, locale);
        var date = untilDate(offer, locale);
        renderBanner(offer, locale, texts, date);
        renderCard(offer, locale, texts, date);
    }

    fetch(FILE_URL)
        .then(function (response) { return response.ok ? response.text() : null; })
        .then(function (text) { if (text !== null) render(text); })
        .catch(function (error) { console.warn('[offers-web]', error); });
})();
