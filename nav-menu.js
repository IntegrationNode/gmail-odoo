/*
 * Menú ☰ de la cabecera (spec 099).
 *
 * Por debajo de 1150 px la cabecera esconde los enlaces de sección y «Productos» (style.css, bloque
 * «Spec 099»). Este script monta, oculto, un panel con copias de esos enlaces y lo abre y cierra con el
 * botón .nav-menu-toggle que trae cada página. Los textos y los href salen de la propia cabecera: si
 * cambia un enlace, el menú lo sigue.
 *
 * ES5 a propósito, como el script de idioma de cada página.
 */
(function () {
    'use strict';

    var header = document.querySelector('header.pricing-header');
    var toggle = header && header.querySelector('.nav-menu-toggle');
    var container = header && header.querySelector('.container');
    if (!header || !toggle || !container) return;

    var WIDE_QUERY = '(min-width: 1150px)';
    var root = document.documentElement;
    var icon = toggle.querySelector('.material-symbols-outlined');
    var openLabel = toggle.getAttribute('aria-label') || '';
    var closeLabel = toggle.getAttribute('data-label-close') || openLabel;
    var resizeObserver = null;

    function iconSpan(name, extraClass) {
        var span = document.createElement('span');
        span.className = 'material-symbols-outlined' + (extraClass ? ' ' + extraClass : '');
        span.setAttribute('aria-hidden', 'true');
        span.textContent = name;
        return span;
    }

    function buildPanel() {
        var panel = document.createElement('div');
        panel.id = 'nav-menu-panel';
        panel.className = 'nav-menu-panel';
        panel.hidden = true;

        var sections = document.createElement('ul');
        sections.className = 'nav-menu-sections';
        var links = header.querySelectorAll('.nav-links > a:not(.btn)');
        for (var i = 0; i < links.length; i++) {
            var li = document.createElement('li');
            li.appendChild(links[i].cloneNode(true));
            sections.appendChild(li);
        }
        panel.appendChild(sections);

        var productToggle = header.querySelector('.product-toggle');
        var products = header.querySelectorAll('.product-menu .product-item');
        if (products.length) {
            var group = document.createElement('div');
            var labelSpan = productToggle && productToggle.querySelectorAll('span')[1];
            if (labelSpan) {
                var title = document.createElement('p');
                title.className = 'nav-menu-group';
                title.textContent = labelSpan.textContent;
                group.appendChild(title);
            }
            var list = document.createElement('ul');
            list.className = 'nav-menu-products';
            for (var j = 0; j < products.length; j++) {
                var item = products[j].cloneNode(true);
                var isCurrent = item.classList.contains('is-current');
                item.classList.remove('product-item');
                item.classList.remove('is-current');
                if (!item.className) item.removeAttribute('class');
                item.removeAttribute('role');
                if (isCurrent) {
                    item.setAttribute('aria-current', 'true');
                    item.insertBefore(iconSpan('check'), item.firstChild);
                } else {
                    item.removeAttribute('aria-current');
                    item.insertBefore(iconSpan('check', 'nav-menu-check-gap'), item.firstChild);
                }
                var itemLi = document.createElement('li');
                itemLi.appendChild(item);
                list.appendChild(itemLi);
            }
            group.appendChild(list);
            panel.appendChild(group);
        }

        container.parentNode.insertBefore(panel, container.nextSibling);
        return panel;
    }

    var panel = buildPanel();

    function isOpen() {
        return !panel.hidden;
    }

    function placePanel() {
        panel.style.top = Math.max(0, Math.round(header.getBoundingClientRect().bottom)) + 'px';
    }

    function open() {
        placePanel();
        panel.hidden = false;
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', closeLabel);
        if (icon) icon.textContent = 'close';
        root.classList.add('nav-menu-open');
        window.addEventListener('resize', placePanel);
        if (typeof ResizeObserver === 'function') {
            resizeObserver = new ResizeObserver(placePanel);
            resizeObserver.observe(document.body);
        }
    }

    function close(returnFocus) {
        if (!isOpen()) return;
        panel.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', openLabel);
        if (icon) icon.textContent = 'menu';
        root.classList.remove('nav-menu-open');
        window.removeEventListener('resize', placePanel);
        if (resizeObserver) {
            resizeObserver.disconnect();
            resizeObserver = null;
        }
        if (returnFocus) toggle.focus();
    }

    toggle.addEventListener('click', function () {
        if (isOpen()) close(false);
        else open();
    });

    panel.addEventListener('click', function (e) {
        var target = e.target;
        while (target && target !== panel) {
            if (target.tagName === 'A') {
                close(false);
                return;
            }
            target = target.parentNode;
        }
    });

    document.addEventListener('keydown', function (e) {
        if (isOpen() && (e.key === 'Escape' || e.key === 'Esc')) close(true);
    });

    // Se cierra si el foco se va a algo de fuera de la cabecera. Con relatedTarget nulo (un clic en el
    // fondo del panel, por ejemplo) no: el foco cae en <body> y el menú debe seguir abierto.
    header.addEventListener('focusout', function (e) {
        var next = e.relatedTarget;
        if (isOpen() && next && !header.contains(next)) close(false);
    });

    if (window.matchMedia) {
        var wide = window.matchMedia(WIDE_QUERY);
        var onWide = function (e) {
            if (e.matches) close(false);
        };
        if (wide.addEventListener) wide.addEventListener('change', onWide);
        else if (wide.addListener) wide.addListener(onWide);
    }
})();
