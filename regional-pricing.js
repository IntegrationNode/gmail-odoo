/**
 * Regional Pricing for Odoo Integration for Gmail
 *
 * Uses ParityDeals API to detect visitor's location and display
 * appropriate pricing that matches the checkout price.
 *
 * Prices are defined in PLANS (single source of truth).
 * HTML elements use data-plan/data-price/data-price-format attributes.
 */

(function() {
    'use strict';

    // ===========================================
    // CONFIGURATION — Single source of truth
    // ===========================================

    const PLANS = {
        plus: {
            monthlyPrice: 19,
            annualDiscount: 0.8 // 20% off for annual
        },
        team: {
            // `pricePerUser` y `annualDiscount` los usan la tarjeta de Precios y su insignia anual
            // (calculateSavings): no quitarlos.
            pricePerUser: 19,
            annualDiscount: 0.8,
            // Precio por asiento de cada tramo (spec 080), por volumen y sin saltos: el tamaño del equipo
            // decide el precio de todos sus asientos. El anual son cifras fijas, las de Polar: calcularlo
            // daría 131,328 en el tramo de 10 o más y Polar cobra 131,33.
            tiers: [
                { key: 't1', monthly: 19.00, annual: 182.40 },
                { key: 't2', monthly: 15.20, annual: 145.92 },
                { key: 't3', monthly: 13.68, annual: 131.33 }
            ],
            // La ilustración de la página de Team: una factura al mes de 5 asientos (tramo 5-9).
            illustrationSeats: 5,
            illustrationTier: 't2'
        }
    };

    // El enlace de pago de Team en Polar (spec 080, «Gmail Team»). Vacío, el botón «Prueba gratis 14 días»
    // de la página de Team lleva a la ficha de la tienda. La web no se publica antes de que la 1.0.1.0 esté
    // en la tienda (FR-012).
    const TEAM_CHECKOUT_URL = 'https://buy.polar.sh/polar_cl_UdW7crmQsOzyE3pN1aKbRDrgK0gbKrUoMTBje1YQca0';
    // Los idiomas del sitio que se mandan al pago de Polar como `locale` (el portugués del sitio es `pt`).
    const SITE_LANGS = ['en', 'es', 'fr', 'de', 'it', 'pt', 'nl', 'pl'];

    const CACHE_DURATION_MS = 60 * 60 * 1000; // 1 hour
    // Mismo deal que consume la extension (PARITY_DEALS_CONFIG.PRODUCT_ID en
    // gmail-extension/src/shared/constants/polar-config.ts). Tiene que ser el
    // mismo: el cupon que la extension manda al checkout de Polar sale de aqui,
    // asi que un deal distinto anunciaria un precio que no es el que se cobra.
    const PD_PRODUCT_ID = 'promo_969631955eba49849c1b005f0e4b675f';
    const PARITY_DEALS_API = 'https://api.paritydeals.com/api/v1/deals/discount/?product_id=' + PD_PRODUCT_ID;

    // ===========================================
    // PARITY DEALS API
    // ===========================================

    /**
     * Fetch discount information from ParityDeals API
     * @returns {Promise<Object|null>} Discount data or null on error
     */
    // Sin respuesta en 3 s se sigue con el precio de lista: los importes están ocultos hasta entonces (spec 123).
    const PARITY_DEALS_TIMEOUT_MS = 3000;

    async function fetchParityDealsDiscount() {
        const controller = typeof AbortController === 'function' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), PARITY_DEALS_TIMEOUT_MS) : null;
        try {
            const response = await fetch(PARITY_DEALS_API, {
                method: 'GET',
                headers: { 'Accept': 'application/json' },
                signal: controller ? controller.signal : undefined
            });

            if (!response.ok) {
                console.warn('[RegionalPricing] ParityDeals API returned:', response.status);
                return null;
            }

            return await response.json();
        } catch (error) {
            console.warn('[RegionalPricing] Failed to fetch from ParityDeals:', error.message);
            return null;
        } finally {
            if (timer) clearTimeout(timer);
        }
    }

    // ===========================================
    // PRICE CALCULATION
    // ===========================================

    /**
     * Split a raw price into integer and cents parts
     * @param {number} raw - Raw price value
     * @returns {{ integer: number, cents: string }}
     */
    function splitPrice(raw) {
        const integer = Math.floor(raw);
        const cents = Math.round((raw - integer) * 100).toString().padStart(2, '0');
        return { integer, cents };
    }

    /**
     * Calculate prices for the PLUS plan
     * @param {number} discountPercent - Regional discount percentage
     * @returns {Object} Price data keyed by data-price attribute values
     */
    function calculatePlusPrices(discountPercent) {
        const multiplier = 1 - (discountPercent / 100);
        const monthlyRaw = PLANS.plus.monthlyPrice * multiplier;
        const annualRaw = monthlyRaw * 12 * PLANS.plus.annualDiscount;

        return {
            monthly: splitPrice(monthlyRaw),
            annual: splitPrice(annualRaw)
        };
    }

    /**
     * Calculate prices for the Team plan
     * @param {number} discountPercent - Regional discount percentage
     * @returns {Object} Price data keyed by data-price attribute values
     */
    function calculateTeamPrices(discountPercent) {
        const multiplier = 1 - (discountPercent / 100);
        const prices = {
            perUser: splitPrice(PLANS.team.pricePerUser * multiplier)
        };
        // Por asiento, con el descuento del país: lo que muestra la tabla de la página de Team. Puede
        // diferir en algún céntimo de lo que cobra Polar, que aplica el descuento al total (decisión A de
        // la spec 080, SC-001).
        PLANS.team.tiers.forEach(function(tier) {
            prices[tier.key + 'm'] = splitPrice(roundCents(tier.monthly * multiplier));
            prices[tier.key + 'a'] = splitPrice(roundCents(tier.annual * multiplier));
        });
        // Un total se calcula como Polar, sobre el total: este sí coincide al céntimo con el pago.
        var illusTier = PLANS.team.tiers.find(function(t) { return t.key === PLANS.team.illustrationTier; });
        prices.illus = splitPrice(roundCents(PLANS.team.illustrationSeats * illusTier.monthly * multiplier));
        return prices;
    }

    /** Redondea a céntimos antes de partir el precio: splitPrice daría «9.100» con 9,996. */
    function roundCents(raw) {
        return Math.round(raw * 100) / 100;
    }

    /**
     * List prices — what the visitor would pay with no discount at all.
     *
     * The annual anchor is 12 months at the monthly list price, NOT the annual
     * price: that one already has the 20% annual discount baked in, so using it
     * would make the annual plan look like it discounts less than the monthly one.
     *
     * @returns {Object} Anchor prices keyed by data-anchor attribute values
     */
    function calculateListPrices() {
        return {
            plus: {
                monthly: splitPrice(PLANS.plus.monthlyPrice),
                annualList: splitPrice(PLANS.plus.monthlyPrice * 12)
            },
            team: (function() {
                // annualList: el anual por asiento medido como el de Plus, contra 12 meses a precio de lista ($228), para
                // que la franja de Team de Precios y la tarjeta de Plus digan lo mismo (Laciel, 11-dic). Los tachados
                // t1a… de la tabla de Team son otra cosa: el anual de cada tramo sin el descuento por país.
                var list = { perUser: splitPrice(PLANS.team.pricePerUser), annualList: splitPrice(PLANS.team.pricePerUser * 12) };
                PLANS.team.tiers.forEach(function(tier) {
                    list[tier.key + 'm'] = splitPrice(tier.monthly);
                    list[tier.key + 'a'] = splitPrice(tier.annual);
                });
                return list;
            })()
        };
    }

    /**
     * Savings percentages for the badges.
     *
     * Monthly is the regional discount as-is. Annual compounds it with the annual
     * discount, measured against 12 months at the list price:
     *   1 - (1 - regional) * annualDiscount
     * With no regional discount that is the plain 20%; with 40% regional it is 52%.
     *
     * The annual figure is per plan: both plans discount 20% today, but reading it
     * from each plan keeps the badge honest if that ever stops being true.
     *
     * @param {number} discountPercent - Regional discount percentage
     * @returns {{ monthly: number, annual: Object }} Rounded percentages
     */
    function calculateSavings(discountPercent) {
        const regional = discountPercent / 100;
        const compound = function(annualDiscount) {
            return Math.round((1 - (1 - regional) * annualDiscount) * 100);
        };

        return {
            monthly: Math.round(discountPercent),
            annual: {
                plus: compound(PLANS.plus.annualDiscount),
                team: compound(PLANS.team.annualDiscount)
            }
        };
    }

    // ===========================================
    // PRICE FORMATTING
    // ===========================================

    /**
     * Price for machines (JSON-LD, the data-precio-* mark): "182" or "182.40", always with a dot.
     * @param {number} integer - Integer part
     * @param {string} cents - Cents part (2 digits)
     */
    function machinePrice(integer, cents) {
        if (cents === '00') {
            return integer.toString();
        }
        return integer + '.' + cents;
    }

    /**
     * Price as people read it in the page language (spec 123): no currency (the symbol and its position are in the
     * HTML, from each language's text), two decimals with that language's separator, none if it is a whole amount.
     * "182,40" in es, "182.40" in en, "19" in all of them. Used for large and text formats alike.
     * @param {number} integer - Integer part
     * @param {string} cents - Cents part (2 digits)
     */
    function formatPriceText(integer, cents) {
        if (cents === '00') {
            return integer.toString();
        }
        try {
            var lang = (document.documentElement.lang || 'en').toLowerCase();
            return new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false })
                .format(Number(integer + '.' + cents));
        } catch (e) {
            return machinePrice(integer, cents);
        }
    }

    // ===========================================
    // DOM UPDATE — Generic by data attributes
    // ===========================================

    /**
     * Update all DOM elements for a given plan using data attributes.
     *
     * Elements must have:
     *   data-plan="planId"         — which plan (e.g. "plus", "team")
     *   data-price="priceKey"      — which price (e.g. "monthly", "annual")
     *   data-price-format="large" | "text" — the same number (formatPriceText); the size is the HTML's
     *
     * @param {string} planId - Plan identifier matching data-plan attribute
     * @param {Object} prices - Object keyed by data-price values, each { integer, cents }
     */
    function updatePlanPrices(planId, prices) {
        document.querySelectorAll('[data-plan="' + planId + '"]').forEach(function(el) {
            var priceKey = el.getAttribute('data-price');
            var format = el.getAttribute('data-price-format') || 'text';
            var priceData = prices[priceKey];
            if (!priceData) return;

            el.textContent = formatPriceText(priceData.integer, priceData.cents);
        });
    }

    // ===========================================
    // PRICE ANCHORS & SAVE BADGES
    // ===========================================

    /**
     * Reveal the struck-through list price next to each effective price.
     *
     * Elements must have data-plan + data-anchor, and start out `hidden`.
     * The monthly / per-user anchor only makes sense when there is a regional
     * discount; the annual one always does (there is always the annual discount).
     *
     * @param {string} planId - Plan identifier matching data-plan attribute
     * @param {Object} anchors - Object keyed by data-anchor values, each { integer, cents }
     * @param {boolean} showRegional - Whether a regional discount applies
     */
    function updateAnchors(planId, anchors, showRegional) {
        document.querySelectorAll('[data-plan="' + planId + '"][data-anchor]').forEach(function(el) {
            var key = el.getAttribute('data-anchor');
            var priceData = anchors[key];
            if (!priceData) return;
            if (key !== 'annualList' && !showRegional) return;

            el.textContent = formatPriceText(priceData.integer, priceData.cents);
            // el importe vive en un hijo del <s>, que es quien lleva el hidden
            // (el <s> tambien contiene la etiqueta para lectores de pantalla)
            (el.closest('.price-anchor') || el).removeAttribute('hidden');
        });
    }

    /**
     * Fill in the `{pct}` placeholder left by static-i18n and reveal the badge.
     *
     * Each dynamic badge replaces a static one (`[data-save-fallback]`) that says
     * "Save 20%", so the card still reads correctly if this script never runs.
     *
     * @param {{ monthly: number, annual: number }} savings - Percentages to display
     * @param {boolean} showRegional - Whether a regional discount applies
     */
    function updateSaveBadges(savings, showRegional) {
        document.querySelectorAll('[data-save]').forEach(function(el) {
            var key = el.getAttribute('data-save');
            var pct = key === 'annual'
                ? savings.annual[el.getAttribute('data-plan')]
                : savings.monthly;
            if (key !== 'annual' && !showRegional) return;
            if (typeof pct !== 'number' || isNaN(pct)) return;

            el.textContent = el.textContent.replace('{pct}', pct);
            el.removeAttribute('hidden');

            var fallback = el.parentNode && el.parentNode.querySelector('[data-save-fallback]');
            if (fallback) fallback.setAttribute('hidden', '');
        });
    }

    // ===========================================
    // SCHEMA.ORG UPDATE
    // ===========================================

    /**
     * Update Schema.org structured data with calculated prices
     * @param {Object} allPrices - Object keyed by plan name, each containing price data
     */
    function updateSchemaOrg(allPrices) {
        var schemaScripts = document.querySelectorAll('script[type="application/ld+json"]');
        schemaScripts.forEach(function(script) {
            try {
                var schema = JSON.parse(script.textContent);

                // Handle @graph wrapper
                var offers = null;
                if (schema['@graph']) {
                    for (var i = 0; i < schema['@graph'].length; i++) {
                        if (schema['@graph'][i].offers) {
                            offers = schema['@graph'][i].offers;
                            break;
                        }
                    }
                } else if (schema.offers) {
                    offers = schema.offers;
                }

                if (!offers || !Array.isArray(offers)) return;

                var modified = false;
                offers.forEach(function(offer) {
                    if (!offer.name) return;

                    // Match PLUS offers
                    if (allPrices.plus) {
                        if (offer.name === 'PLUS Monthly') {
                            offer.price = machinePrice(allPrices.plus.monthly.integer, allPrices.plus.monthly.cents);
                            modified = true;
                        } else if (offer.name === 'PLUS Yearly') {
                            offer.price = machinePrice(allPrices.plus.annual.integer, allPrices.plus.annual.cents);
                            modified = true;
                        }
                    }

                    // Match Team offers (por asiento, tramo de 3-4)
                    if (allPrices.team && offer.name === 'Team Monthly') {
                        offer.price = machinePrice(allPrices.team.perUser.integer, allPrices.team.perUser.cents);
                        modified = true;
                    } else if (allPrices.team && offer.name === 'Team Yearly') {
                        offer.price = machinePrice(allPrices.team.t1a.integer, allPrices.team.t1a.cents);
                        modified = true;
                    }
                });

                if (modified) {
                    script.textContent = JSON.stringify(schema);
                }
            } catch (e) {
                // Ignore JSON parse errors
            }
        });
    }

    // ===========================================
    // ANALYTICS
    // ===========================================

    /**
     * Report the resolved pricing context to GA4.
     *
     * The anchor only shows up where there is a regional discount, so without the
     * country breakdown there is no way to tell whether it moves the needle.
     * Fired on every path, including when ParityDeals could not be reached.
     *
     * @param {Object|null} data - ParityDeals response, or null if unavailable
     * @param {number} discountPercent - Discount actually applied
     */
    function trackPricingView(data, discountPercent) {
        if (typeof gtag !== 'function') return;

        gtag('event', 'pricing_viewed', {
            country: (data && data.country) || 'unknown',
            country_code: (data && data.countryCode) || 'unknown',
            discount_percentage: discountPercent,
            is_vpn: !!(data && (data.isVpn || data.isProxy || data.isTor)),
            pd_resolved: !!data
        });
    }

    // ===========================================
    // TEAM CHECKOUT (spec 080)
    // ===========================================

    /** El idioma de esta página del sitio: la carpeta (`es/`, `pt/`…) o el inglés de la raíz. */
    function siteLang() {
        var parts = window.location.pathname.split('/');
        for (var i = 0; i < parts.length; i++) {
            if (SITE_LANGS.indexOf(parts[i]) > 0) return parts[i];
        }
        return 'en';
    }

    /**
     * Prepara los botones `[data-team-checkout]` de la página de Team.
     *
     * Con TEAM_CHECKOUT_URL (W2), llevan al pago de Team con el código del país de ParityDeals
     * (`discount_code`, salvo con VPN, proxy o Tor: entonces no hay descuento, como en el precio), el
     * idioma de la página (`locale`; si Polar no lo tiene, enseña el inglés) y la etiqueta de campaña de la
     * página. Sin él (W1), se quedan como están: a la ficha de la tienda. En los dos casos, el clic se cuenta
     * en GA4.
     *
     * @param {Object|null} data - Respuesta de ParityDeals, o null
     */
    function updateTeamCheckout(data) {
        var buttons = document.querySelectorAll('[data-team-checkout]');
        if (!buttons.length) return;
        var vpn = !!(data && (data.isVpn || data.isProxy || data.isTor));
        var code = data && !vpn && data.couponCode ? String(data.couponCode) : '';

        if (TEAM_CHECKOUT_URL) {
            var params = new URLSearchParams();
            if (code) params.set('discount_code', code);
            params.set('locale', siteLang());
            params.set('utm_source', 'web');
            params.set('utm_medium', 'team_page');
            params.set('utm_campaign', 'team');
            var href = TEAM_CHECKOUT_URL + (TEAM_CHECKOUT_URL.indexOf('?') >= 0 ? '&' : '?') + params.toString();
            buttons.forEach(function(el) { el.setAttribute('href', href); });
        }

        buttons.forEach(function(el) {
            if (el.dataset.teamCheckoutTracked) return;
            el.dataset.teamCheckoutTracked = '1';
            el.addEventListener('click', function() {
                if (typeof gtag !== 'function') return;
                gtag('event', 'team_checkout_clicked', { discount_code_applied: !!(TEAM_CHECKOUT_URL && code) });
            });
        });
    }

    // ===========================================
    // CACHING
    // ===========================================

    /**
     * Store discount data in sessionStorage
     * @param {Object} data - ParityDeals response data
     */
    function cacheDiscountData(data) {
        try {
            sessionStorage.setItem('parity_deals_discount', JSON.stringify(data));
            sessionStorage.setItem('parity_deals_timestamp', Date.now().toString());
        } catch (e) {
            // sessionStorage not available
        }
    }

    /**
     * Get cached discount data if still valid
     * @returns {Object|null} Cached data or null
     */
    function getCachedDiscountData() {
        try {
            var data = sessionStorage.getItem('parity_deals_discount');
            var timestamp = sessionStorage.getItem('parity_deals_timestamp');

            if (data && timestamp) {
                var age = Date.now() - parseInt(timestamp, 10);
                if (age < CACHE_DURATION_MS) {
                    return JSON.parse(data);
                }
            }
        } catch (e) {
            // sessionStorage not available or parse error
        }
        return null;
    }

    // ===========================================
    // PRICE VISIBILITY CONTROL
    // ===========================================

    const PRICE_SELECTORS = '[data-plan][data-price], [data-plan][data-anchor]';

    /**
     * Hide price elements initially to prevent flash
     * Note: CSS is already in HTML <head>, this is just a fallback
     */
    function hidePrices() {
        if (document.getElementById('regional-pricing-hide')) return;
        var style = document.createElement('style');
        style.id = 'regional-pricing-hide';
        style.textContent = PRICE_SELECTORS + ' { opacity: 0; }';
        document.head.appendChild(style);
    }

    /**
     * Show price elements with fade-in
     */
    function showPrices() {
        var style = document.getElementById('regional-pricing-hide');
        if (style) {
            style.textContent = PRICE_SELECTORS + ' { opacity: 1; transition: opacity 0.2s ease-in; }';
        }
    }

    // ===========================================
    // MAIN INITIALIZATION
    // ===========================================

    /**
     * The mark offers-web.js reads (spec 123, research R4): `data-precios="listos"` on <html> with the Plus annual
     * price after the regional discount and the annual list price, in machine format, and the `precios:listos` event.
     * A mark and not only an event: with the discount cached, init() ends before offers-web.js loads.
     * @param {{ integer: number, cents: string }} annual - Plus annual price shown
     */
    function markReady(annual) {
        try {
            var list = calculateListPrices().plus.annualList;
            var root = document.documentElement;
            root.setAttribute('data-precio-anual', machinePrice(annual.integer, annual.cents));
            root.setAttribute('data-precio-lista', machinePrice(list.integer, list.cents));
            root.setAttribute('data-precios', 'listos');
            document.dispatchEvent(new CustomEvent('precios:listos'));
        } catch (e) {
            console.warn('[RegionalPricing] Could not mark prices as ready:', e);
        }
    }

    async function init() {
        // Only run on pages with pricing content
        var hasPricingContent = document.querySelector('[data-plan]');
        if (!hasPricingContent) {
            return;
        }

        // Hide prices immediately to prevent flash
        hidePrices();

        // Check cache first
        var data = getCachedDiscountData();

        if (!data) {
            data = await fetchParityDealsDiscount();
            if (data) {
                cacheDiscountData(data);
            }
        }

        if (!data) {
            console.log('[RegionalPricing] No discount data available, using default prices');
            trackPricingView(null, 0);
            updateTeamCheckout(null);
            showPrices();
            markReady(calculatePlusPrices(0).annual);
            return;
        }

        // Log API response for debugging
        console.log('[RegionalPricing] API response:', {
            country: data.country,
            countryCode: data.countryCode,
            discountPercentage: data.discountPercentage,
            isVpn: data.isVpn,
            isProxy: data.isProxy,
            isTor: data.isTor
        });

        // Determine discount percentage
        var discountPercent = 0;

        // Check for VPN/proxy - use base price if detected
        if (data.isVpn || data.isProxy || data.isTor) {
            console.log('[RegionalPricing] VPN/Proxy detected, using default prices');
        } else {
            discountPercent = parseFloat(data.discountPercentage || 0);

            // A non-numeric or out-of-range value would propagate NaN all the way
            // into the card ($NaNNaN/month), so fall back to list prices instead.
            if (!isFinite(discountPercent) || discountPercent < 0 || discountPercent >= 100) {
                console.warn('[RegionalPricing] Invalid discount, using default prices:', data.discountPercentage);
                discountPercent = 0;
            }

            if (discountPercent === 0) {
                console.log('[RegionalPricing] No discount for', data.country || 'this region');
            } else {
                console.log('[RegionalPricing] Applying', discountPercent + '% discount for', data.country);
            }
        }

        trackPricingView(data, discountPercent);

        // Prices start at opacity 0 and only showPrices() reveals them, so any
        // failure below must not leave the card blank — hence the finally.
        var plusPrices = null;
        try {
            // Calculate and update all plan prices
            var allPrices = {};

            plusPrices = calculatePlusPrices(discountPercent);
            allPrices.plus = plusPrices;
            updatePlanPrices('plus', plusPrices);

            var teamPrices = calculateTeamPrices(discountPercent);
            allPrices.team = teamPrices;
            updatePlanPrices('team', teamPrices);

            // Reveal the list price alongside it, and the matching save badges
            var listPrices = calculateListPrices();
            var savings = calculateSavings(discountPercent);
            var showRegional = discountPercent > 0;

            updateAnchors('plus', listPrices.plus, showRegional);
            updateAnchors('team', listPrices.team, showRegional);
            updateSaveBadges(savings, showRegional);

            // Update Schema.org structured data
            updateSchemaOrg(allPrices);
        } finally {
            updateTeamCheckout(data);
            showPrices();
            // After the DOM is written, and even if painting failed: offers-web.js must not wait forever.
            markReady((plusPrices || calculatePlusPrices(0)).annual);
        }
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
