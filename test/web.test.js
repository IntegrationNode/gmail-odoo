// La web se construye con el build propio (T018): las 96 rutas y el sitemap, el manifiesto de lo publicado y una
// clave que falta detiene el build. Cada prueba trabaja en una copia del sitio en una carpeta temporal.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, cpSync, rmSync, symlinkSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { construir, publicar, leerManifiesto, ignorarPublicado } from '../construir.js';
import { IDIOMAS } from '../sitio/prefijo.js';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RUTAS = ['index.html', 'pricing.html', 'team.html', 'user-guide.html', 'changelog.html', 'privacy.html', 'comparison.html',
  'odoo-gmail-plugin-alternative.html', 'blog.html', 'blog/manage-odoo-contacts.html', 'blog/odoo-api-key-setup.html',
  'blog/odoo-gmail-domain-configuration.html'];
const PUBLICADAS = IDIOMAS.flatMap((l) => RUTAS.map((r) => (l === 'en' ? r : `${l}/${r}`)));

function copia() {
  const dir = mkdtempSync(join(tmpdir(), 'web-gmail-'));
  for (const f of ['paginas', 'sitio', 'locales', 'schemas', 'style.css', 'datos']) {
    if (existsSync(join(RAIZ, f))) cpSync(join(RAIZ, f), join(dir, f), { recursive: true });
  }
  symlinkSync(join(RAIZ, 'node_modules'), join(dir, 'node_modules'), 'dir');
  return { dir, borrar: () => rmSync(dir, { recursive: true, force: true }) };
}
const callado = async (fn) => {
  const log = console.log;
  console.log = () => {};
  try { return await fn(); } finally { console.log = log; }
};

test('el build sale con las 96 rutas y el sitemap, y el manifiesto los lista', async () => {
  const { dir, borrar } = copia();
  try {
    const r = await callado(() => construir(dir));
    assert.equal(r.paginas, 12);
    for (const f of PUBLICADAS) assert.ok(existsSync(join(dir, f)), `falta ${f} publicada`);
    assert.deepEqual(leerManifiesto(dir), [...PUBLICADAS, 'sitemap.xml'].sort());
    assert.equal((readFileSync(join(dir, 'sitemap.xml'), 'utf8').match(/<loc>/g) || []).length, 96);
    assert.ok(!existsSync(join(dir, 'dist', 'assets')), 'sin recursos del sistema de diseño');
  } finally { borrar(); }
});

test('publicar borra lo que ya no se genera y no toca lo que no es del build', async () => {
  const { dir, borrar } = copia();
  try {
    writeFileSync(join(dir, 'paginas', 'prueba.js'), readFileSync(join(dir, 'paginas', 'privacy.js'), 'utf8').replace('"privacy.html"', '"prueba.html"'));
    mkdirSync(join(dir, 'uninstall'));
    writeFileSync(join(dir, 'uninstall', 'index.html'), 'a mano');
    writeFileSync(join(dir, 'suelto.html'), 'no es del build');
    await callado(() => construir(dir));
    assert.ok(existsSync(join(dir, 'de', 'prueba.html')));
    rmSync(join(dir, 'paginas', 'prueba.js'));
    const r = await callado(() => construir(dir));
    assert.ok(!existsSync(join(dir, 'de', 'prueba.html')), 'la página quitada desaparece de la raíz');
    assert.equal(r.borrados.length, 8);
    assert.equal(readFileSync(join(dir, 'uninstall', 'index.html'), 'utf8'), 'a mano');
    assert.equal(readFileSync(join(dir, 'suelto.html'), 'utf8'), 'no es del build');
    assert.ok(!leerManifiesto(dir).includes('prueba.html'));
  } finally { borrar(); }
});

test('una clave que falta detiene el build con la página, el idioma y la clave (FR-003)', async () => {
  const { dir, borrar } = copia();
  try {
    const fr = JSON.parse(readFileSync(join(dir, 'locales', 'fr.json'), 'utf8'));
    delete fr.nav.blog;
    writeFileSync(join(dir, 'locales', 'fr.json'), JSON.stringify(fr));
    await assert.rejects(callado(() => construir(dir)), { message: /\[fr\]: falta la clave «nav\.blog»/ });
    assert.ok(!existsSync(join(dir, 'fr', 'index.html')), 'no se publica nada');
  } finally { borrar(); }
});

test('el modo de desarrollo ignora lo que publica el build', () => {
  const ignorar = ignorarPublicado(RAIZ);
  for (const f of ['.salida.json', 'es/pricing.html', 'blog/odoo-api-key-setup.html', 'es', 'es/blog', 'sitemap.xml']) assert.ok(ignorar(f), f);
  for (const f of ['paginas/pricing.js', 'locales/es.json', 'sitio/cabecera.js', 'style.css', 'paginas/blog']) assert.ok(!ignorar(f), f);
});

test('publicar no borra nada fuera del repo aunque el manifiesto lo pida', async () => {
  const { dir, borrar } = copia();
  try {
    await callado(() => construir(dir));
    writeFileSync(join(dir, '.salida.json'), JSON.stringify(['../fuera.html']));
    assert.throws(() => publicar(dir), /fuera del repo/);
  } finally { borrar(); }
});
