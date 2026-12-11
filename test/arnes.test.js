// La lógica propia del arnés de diseño (spec 125, T028), sin Docker ni navegador: los filtros para aprobar, la deuda,
// la elección de la referencia de rendimiento, el resumen y que la imagen de la Action sea la de package.json.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { filtroExacto, filtroAprobar, nombreCaptura, RUTAS, casosDe, tituloCaso, ENCUESTA } from '../herramientas/arnes/paginas.js';
import { entradasDelCaso, casaComprobacion } from '../herramientas/arnes/deuda.js';
import { elegirReferencia, sobrantes, propuestas, resumir, explicar, leerArgumentos, versionPlaywright } from '../herramientas/arnes/ejecutar.js';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const titulo = (t) => `visual herramientas/arnes/visual.spec.js ${t}`; // como lo ve --grep

test('los filtros casan el título exacto y nada más', () => {
  const r = new RegExp(filtroExacto('visual index.html de 390'));
  assert.ok(r.test(titulo('visual index.html de 390')));
  assert.ok(!r.test(titulo('visual index.html de 3900')));
  assert.ok(!r.test(titulo('visual indexXhtml de 390')), 'el punto no es comodín');
  const guia = new RegExp(filtroAprobar('visual', 'user-guide.html', { idioma: 'de' }));
  assert.ok(guia.test(titulo('visual user-guide.html de 768')));
  assert.ok(!guia.test(titulo('visual user-guide.html es 768')));
  const de = new RegExp(filtroAprobar('visual', 'de', {}));
  assert.ok(!de.test(titulo('visual user-guide.html de 768')), '«de» como ruta no casa con user-guide');
  const pagina = new RegExp(filtroAprobar('visual', 'blog.html'));
  assert.ok(pagina.test(titulo('visual blog.html pl 1440')));
  assert.ok(!pagina.test(titulo('visual blog/odoo-api-key-setup.html pl 1440')));
});

test('las páginas salen del manifiesto y las capturas tienen nombre de fichero', () => {
  // Las 12 páginas y la encuesta, que sale del build desde la spec 123.
  assert.equal(RUTAS.length, 13);
  assert.ok(RUTAS.includes('blog/manage-odoo-contacts.html'));
  assert.ok(RUTAS.includes(ENCUESTA));
  assert.equal(nombreCaptura('blog/odoo-api-key-setup.html', 'de', 768), 'blog-odoo-api-key-setup-de-768.png');
});

test('los casos de cada ruta: los cuatro idiomas, y la encuesta en en y es con su fragmento (spec 123)', () => {
  const portada = casosDe('index.html');
  assert.deepEqual(portada.map((c) => c.idioma), ['es', 'en', 'de', 'pl']);
  assert.ok(portada.every((c) => c.locale === 'en-US' && !c.url.includes('#')));
  const encuesta = casosDe(ENCUESTA);
  assert.deepEqual(encuesta.map((c) => [c.idioma, c.locale]), [['en', 'en-US'], ['es', 'es-ES']]);
  assert.ok(encuesta.every((c) => c.url.startsWith('http://sitio.test/gmail-odoo/uninstall/index.html#') && c.url.includes(`l=${c.idioma}`) && c.url.includes('a=')));
  const titulos = encuesta.map((c) => tituloCaso('visual', ENCUESTA, c.idioma, 390));
  assert.equal(new Set(titulos).size, 2);
  assert.match(titulos[1], new RegExp(filtroAprobar('visual', ENCUESTA, { idioma: 'es' })));
  assert.notEqual(nombreCaptura(ENCUESTA, 'en', 390), nombreCaptura(ENCUESTA, 'es', 390));
});

test('la deuda: límites, comprobación, sobrantes y propuestas', () => {
  const deuda = [
    { comprobacion: 'tactil', elemento: 'footer.footer a', motivo: 'pie' },
    { comprobacion: 'axe', elemento: '.save-badge', idiomas: ['de'], motivo: 'contraste' },
    { comprobacion: 'titulos', elemento: 'h4', rutas: ['team.html'], anchos: [390], motivo: 'team' },
  ];
  assert.deepEqual(entradasDelCaso(deuda, { ruta: 'index.html', idioma: 'es', ancho: 390 }).map((e) => e.indice), [0]);
  assert.deepEqual(entradasDelCaso(deuda, { ruta: 'team.html', idioma: 'de', ancho: 390 }).map((e) => e.indice), [0, 1, 2]);
  assert.deepEqual(entradasDelCaso(deuda, { ruta: 'team.html', idioma: 'de', ancho: 1440 }).map((e) => e.indice), [0, 1]);
  assert.ok(casaComprobacion(deuda[1], 'axe:color-contrast'));
  assert.ok(!casaComprobacion(deuda[0], 'titulos'));

  const registros = [
    { ruta: 'index.html', idioma: 'es', ancho: 390, usadas: [0], sinCubrir: [{ comprobacion: 'tactil', propuesta: '.nav a', detalle: '30×20' }] },
    { ruta: 'team.html', idioma: 'de', ancho: 390, usadas: [0], sinCubrir: [{ comprobacion: 'tactil', propuesta: '.nav a', detalle: '30×20' }] },
  ];
  assert.deepEqual(sobrantes(deuda, registros).map((e) => e.indice), [1, 2]);
  const p = propuestas(registros);
  assert.equal(p.length, 1);
  assert.deepEqual({ ...p[0], ejemplo: undefined }, { comprobacion: 'tactil', elemento: '.nav a', rutas: ['index.html', 'team.html'], idiomas: ['de', 'es'], anchos: [390], casos: 2, ejemplo: undefined, motivo: '' });
});

test('el resumen: PASA, FALLA o ERROR DEL ARNÉS, con su código', () => {
  const tanda = (pruebas) => ({ nombre: 'capas', resultados: { pruebas, erroresGlobales: [] } });
  const ok = { titulo: 'visual index.html es 390', capa: 'visual', estado: 'passed', mensajes: [], anotaciones: [] };
  assert.equal(resumir({ raiz: { distintos: [] }, tandas: [tanda([ok])] }).codigo, 0);
  const mal = { ...ok, estado: 'failed', mensajes: ['Error: Screenshot comparison failed:\n\n  1234 pixels (ratio 0.01 of all image pixels) are different.\n\n  > 17 | await expect'] };
  const r = resumir({ raiz: { distintos: [] }, tandas: [tanda([ok, mal])] });
  assert.equal(r.codigo, 1);
  assert.match(r.texto, /^FALLA \(1 fallo: visual\)/);
  assert.match(r.texto, /1234 pixels/);
  const arnes = { ...ok, estado: 'failed', mensajes: ['Error: [ARNÉS] http://sitio.test/gmail-odoo/x respondió 404'] };
  const e = resumir({ raiz: { distintos: [] }, tandas: [tanda([mal, arnes])] });
  assert.equal(e.codigo, 2);
  assert.match(e.texto, /^ERROR DEL ARNÉS: /);
  assert.match(resumir({ raiz: { distintos: ['es/index.html'] }, tandas: [] }).texto, /^FALLA \(1 fallo: raíz\)/);
  assert.equal(resumir({ raiz: { distintos: [] }, tandas: [], referencia: { error: 'sin base' } }).codigo, 2);
  assert.match(explicar("Error: A snapshot doesn't exist at /web/.arnes/referencias/index-es-390.png."), /falta la referencia \.arnes\/referencias\/index-es-390\.png/);
});

test('los argumentos del comando', () => {
  assert.deepEqual(leerArgumentos(['--capa', 'visual', '--solo', 'index.html']).capas, ['visual']);
  assert.equal(leerArgumentos(['aprobar', 'team.html', '--idioma', 'de']).aprobar, 'team.html');
  assert.ok(leerArgumentos(['aprobar', '--todas']).todas);
  assert.throws(() => leerArgumentos(['--capa', 'otra']), /capa desconocida/);
  assert.throws(() => leerArgumentos(['aprobar']), /necesita una ruta/);
});

test('la referencia de rendimiento según dónde se ejecute', () => {
  const dir = mkdtempSync(join(tmpdir(), 'arnes-ref-'));
  const g = (...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd: dir, encoding: 'utf8' }).trim();
  try {
    g('init', '-q', '-b', 'main');
    writeFileSync(join(dir, 'a'), '1'); g('add', 'a'); g('commit', '-q', '-m', 'uno');
    const uno = g('rev-parse', 'HEAD');
    writeFileSync(join(dir, 'a'), '2'); g('commit', '-q', '-am', 'dos');
    const dos = g('rev-parse', 'HEAD');
    g('update-ref', 'refs/remotes/origin/main', uno);
    const ceros = '0'.repeat(40);
    // En local: origin/main.
    assert.equal(elegirReferencia({ entorno: {}, raiz: dir }).ref, uno);
    // En GitHub, en main: el commit anterior a la subida; si no existe, error del arnés.
    assert.equal(elegirReferencia({ entorno: { GITHUB_ACTIONS: 'true', GITHUB_REF_NAME: 'main', GITHUB_EVENT_BEFORE: uno }, raiz: dir }).ref, uno);
    assert.ok(elegirReferencia({ entorno: { GITHUB_ACTIONS: 'true', GITHUB_REF_NAME: 'main', GITHUB_EVENT_BEFORE: ceros }, raiz: dir }).error);
    assert.ok(elegirReferencia({ entorno: { GITHUB_ACTIONS: 'true', GITHUB_REF_NAME: 'main', GITHUB_EVENT_BEFORE: 'f'.repeat(40) }, raiz: dir }).error);
    // En otra rama: la base con origin/main, también en su primera subida (before en ceros).
    assert.equal(elegirReferencia({ entorno: { GITHUB_ACTIONS: 'true', GITHUB_REF_NAME: 'prueba', GITHUB_EVENT_BEFORE: ceros }, raiz: dir }).ref, uno);
    // En una propuesta de cambio: su base.
    assert.equal(elegirReferencia({ entorno: { GITHUB_ACTIONS: 'true', GITHUB_EVENT_NAME: 'pull_request', GITHUB_BASE_SHA: dos }, raiz: dir }).ref, dos);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('la imagen de la Action es la de la versión de @playwright/test', () => {
  const flujo = readFileSync(join(RAIZ, '.github', 'workflows', 'check-design.yml'), 'utf8');
  const imagenes = [...flujo.matchAll(/mcr\.microsoft\.com\/playwright:v([\d.]+)-noble/g)].map((m) => m[1]);
  assert.ok(imagenes.length >= 1);
  for (const v of imagenes) assert.equal(v, versionPlaywright(RAIZ));
});
