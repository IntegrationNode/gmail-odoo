// El selector de idioma (research R5): los 7 enlaces van en el HTML, en el orden en…pl y sin el actual, con
// la misma ruta relativa que calculaba el script de antes; el script se queda con abrir y cerrar.
import { html, raw } from '@integrationnode/ui/html';
import { IDIOMAS, IDIOMA_POR_DEFECTO, prefijo } from './prefijo.js';

export const NOMBRES = {
  en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', it: 'Italiano', pt: 'Português', nl: 'Nederlands', pl: 'Polski',
};

export const enlacesIdioma = (ctx) => IDIOMAS.filter((l) => l !== ctx.idioma).map((l) => html`
                            <a href="${prefijo(ctx)}${l === IDIOMA_POR_DEFECTO ? '' : `${l}/`}${ctx.ruta}" role="menuitem" data-lang="${l}">${NOMBRES[l]}</a>`);

// Un solo script para todas las páginas: abre y cierra el menú, y lo cierra al pulsar fuera.
export const idiomaScript = () => raw(`<script>
    (function() {
        var dropdown = document.getElementById('lang-dropdown');
        if (!dropdown) return;

        var toggle = dropdown.querySelector('.lang-toggle');

        // Toggle dropdown
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            var expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', !expanded);
            dropdown.classList.toggle('open');
        });

        // Close on click outside
        document.addEventListener('click', function(e) {
            if (!dropdown.contains(e.target)) {
                toggle.setAttribute('aria-expanded', 'false');
                dropdown.classList.remove('open');
            }
        });
    })();
    </script>`);
