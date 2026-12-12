import { readFile, stat } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { pizzas, extras, additions, allergens } from './menu-data.mjs';
assert.equal(new Set(pizzas.map(p => p[0])).size, pizzas.length, 'Nome pizza duplicato');
for (const [name, price, ingredients, codes] of pizzas) {
  assert(name && ingredients && Number.isFinite(price) && price > 0, 'Voce menù non valida');
  assert(codes === null || (codes.length > 0 && codes.every(code => Number.isInteger(code) && code >= 1 && code <= allergens.length)), `Codici non validi: ${name}`);
}
for (const [name, price] of [...extras, ...additions]) {
  assert(name && Number.isFinite(price) && price > 0, 'Prezzo extra non valido');
}
const menu = await readFile('menu.html', 'utf8');
assert.equal((menu.match(/class="menu-item"/g) || []).length, pizzas.length, 'Pizze mancanti nella pagina');
for (const page of ['index.html', 'menu.html']) {
const html = await readFile(page, 'utf8');
assert.match(html, /<html lang="it">/, 'Lingua italiana assente');
assert.match(html, /name="viewport"/, 'Viewport responsive assente');
assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Serve un titolo principale');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'ID duplicati');
for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  const value = match[1];
  if (value.startsWith('#')) { assert(ids.includes(value.slice(1)), `Ancora mancante: ${value}`); continue; }
  if (/^(https:|tel:)/.test(value)) continue;
  const [file, fragment] = value.split('#');
  assert((await stat(file)).isFile(), `File mancante: ${value}`);
  if (fragment && file.endsWith('.html')) {
    const target = await readFile(file, 'utf8');
    assert(target.includes(`id="${fragment}"`), `Ancora mancante: ${value}`);
  }
}
for (const match of html.matchAll(/<img\b[^>]*>/g)) {
  assert.match(match[0], /\balt="[^"]*"/, 'Testo alternativo mancante');
  assert.match(match[0], /\bwidth="\d+"/, 'Larghezza immagine assente');
  assert.match(match[0], /\bheight="\d+"/, 'Altezza immagine assente');
}
for (const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
  assert.match(match[0], /rel="[^"]*noopener/, 'Link esterno privo di protezione');
}
console.log(`Pagina verificata: ${page}`);
}
const image = await readFile('assets/pizza-hero.webp');
assert.equal(image.toString('ascii', 0, 4), 'RIFF', 'Immagine WebP non valida');
assert.equal(image.toString('ascii', 8, 12), 'WEBP', 'Formato WebP non valido');
assert(image.length < 500_000, 'Immagine hero oltre 500 KB');
console.log(`Verificati collegamenti interni, file, immagini, metadati e link esterni. Hero: ${Math.round(image.length / 1024)} KB.`);
