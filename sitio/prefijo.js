// Rutas relativas por profundidad (research R6): la salida se sirve igual desde la raíz del repo en local que
// desde /gmail-odoo/ en producción.
export const IDIOMAS = ['en', 'es', 'fr', 'de', 'it', 'pt', 'nl', 'pl'];
export const IDIOMA_POR_DEFECTO = 'en';
export const BASE = 'https://integrationnode.com/gmail-odoo/';

const profundidad = (ruta) => ruta.split('/').length - 1;

// Hasta la raíz del sitio, para los recursos (CSS, scripts, imágenes): '', '../' o '../../'.
export const prefijo = ({ idioma, ruta }) => '../'.repeat((idioma === IDIOMA_POR_DEFECTO ? 0 : 1) + profundidad(ruta));

// Hasta la raíz del idioma, para los enlaces entre páginas (que se quedan en su idioma): '' o '../'.
export const subir = ({ ruta }) => '../'.repeat(profundidad(ruta));
