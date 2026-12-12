import { readFile, writeFile } from 'node:fs/promises';
import { pizzas, extras, additions, allergens } from './menu-data.mjs';

const home = await readFile('index.html', 'utf8');
const escape = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = value => `€ ${value.toFixed(2).replace('.', ',')}`;
const ingredients = text => text.replace(/pom\.,/g,'pomodoro,').replace(/mozz\./g,'mozzarella');
const ordered = [...pizzas].sort((a,b) => a[0].localeCompare(b[0], 'it'));
const groups = [['ac','A–C', /^[ABC]/i], ['dl','D–L', /^[DEFGHIJKL]/i], ['mp','M–P', /^[MNOP]/i], ['qz','Q–Z', /^[QRSTUVWXYZ]/i]];
const header = home.match(/<header\b[\s\S]*?<\/header>/)[0]
  .replace(/href="#([^"]+)"/g, 'href="index.html#$1"')
  .replace(/href="menu.html"/g,'href="menu.html" aria-current="page"');
const footer = home.match(/<footer\b[\s\S]*?<\/footer>/)[0].replace('href="#inizio"','href="index.html"');
const mobile = home.match(/  <div class="mobile-order">[^\n]+/)[0];
const rows = items => `<dl class="price-list">${items.map(([name,price,sign]) => `<div><dt>${escape(name)}</dt><dd>${sign || ''}${money(price)}</dd></div>`).join('\n')}</dl>`;
const sections = groups.map(([id,label,pattern]) => `<section class="menu-group" id="${id}" aria-labelledby="title-${id}">
  <h2 id="title-${id}"><span class="eyebrow red">LE NOSTRE PIZZE</span>${label}</h2>
  <div class="menu-grid">${ordered.filter(p=>pattern.test(p[0])).map(([name,price,text,codes]) => `<article class="menu-item">
    <div class="menu-item-heading"><h3>${escape(name)}</h3><span class="menu-price">${money(price)}</span></div>
    <p>${escape(ingredients(text))}</p>
    <p class="menu-allergens">${codes ? `<a href="#allergeni" aria-label="Allergeni di ${escape(name)}: ${codes.join(', ')}. Vedi legenda">Allergeni: ${codes.join(', ')}</a>` : 'Codici allergeni non riportati sul cartaceo. Chiedici informazioni.'}</p>
  </article>`).join('\n')}</div>
  </section>`).join('\n');

await writeFile('menu.html', `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#191b17">
  <title>Menù, pizze e prezzi | Al Panaretto, Romano d’Ezzelino</title>
  <meta name="description" content="Il menù di Al Panaretto: pizze, ingredienti, prezzi, formati grandi e aggiunte. Ordina al telefono per asporto o consegna a Romano d’Ezzelino.">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="styles.css">
</head>
<body class="menu-page">
  <a class="skip-link" href="#contenuto">Vai al contenuto</a>
  ${header}
  <main id="contenuto">
    <section class="menu-intro container" aria-labelledby="menu-title">
      <a class="text-link" href="index.html">Torna alla pizzeria</a>
      <p class="eyebrow red">AL PANARETTO · IL NOSTRO MENÙ</p>
      <h1 id="menu-title">A ogni voglia,<br>la sua <em>pizza.</em></h1>
      <p>Un grande classico o qualcosa di diverso? Scegli la tua pizza e chiamaci per il ritiro o la consegna a domicilio.</p>
      <div class="menu-intro-actions"><a class="button" href="tel:+390424511512">Chiama e ordina · 0424 511512</a><a class="text-link" href="#allergeni">Consulta gli allergeni</a></div>
    </section>
    <nav class="menu-jumps" aria-label="Vai a una sezione del menù"><div class="container">
      ${groups.map(([id,label])=>`<a href="#${id}">Pizze ${label}</a>`).join('')}
      <a href="#extra">Extra</a><a href="#aggiunte">Aggiunte</a><a href="#allergeni">Allergeni</a>
    </div></nav>
    <div class="container menu-body">
      ${sections}
      <div class="menu-extras-grid">
        <section class="menu-group" id="extra" aria-labelledby="extra-title"><h2 id="extra-title">Formati e <em>extra.</em></h2>${rows(extras)}<p class="small-note">Per l’opzione «No glutine», disponibilità ed esigenze alimentari, contattaci prima di ordinare.</p></section>
        <section class="menu-group" id="aggiunte" aria-labelledby="additions-title"><h2 id="additions-title">Qualcosa <em>in più.</em></h2>${rows(additions.map(([name,price])=>[name,price,'+']))}</section>
      </div>
      <section class="allergen-section" id="allergeni" aria-labelledby="allergens-title">
        <p class="eyebrow red">LA LEGENDA DEL MENÙ</p><h2 id="allergens-title">Ingredienti e <em>allergeni.</em></h2>
        <p>I numeri sotto ogni pizza rimandano a questa legenda e riprendono quelli del menù cartaceo. In caso di allergie o intolleranze, chiamaci prima di ordinare per verificare ingredienti e preparazioni.</p>
        <ol class="allergen-list">${allergens.map(a=>`<li>${escape(a)}</li>`).join('')}</ol>
      </section>
      <section class="menu-originals" aria-labelledby="originals-title"><h2 id="originals-title">Il menù <em>cartaceo.</em></h2><p>Preferisci sfogliare l’originale? Apri le fotografie del nostro menù.</p><div><a class="text-link" href="assets/menu-interno.jpeg" target="_blank" rel="noopener noreferrer">Apri il lato interno<span class="sr-only"> (fotografia, nuova scheda)</span></a><a class="text-link" href="assets/menu-esterno.jpeg" target="_blank" rel="noopener noreferrer">Apri il lato esterno<span class="sr-only"> (fotografia, nuova scheda)</span></a></div></section>
      <div class="menu-last-call"><h2>Hai trovato la <em>tua?</em></h2><a class="button" href="tel:+390424511512">Ordina al telefono · 0424 511512</a><p>Asporto e consegna con il nostro driver. Oppure <a class="text-link" href="https://www.foodracers.com/it/cities/bassano-del-grappa/restaurants/al-panaretto-bassano" target="_blank" rel="noopener noreferrer">ordina su Foodracers<span class="sr-only"> (nuova scheda)</span></a>.</p></div>
    </div>
  </main>
  ${footer}
${mobile}
  <script src="main.js" defer></script>
</body>
</html>
`);
console.log(`Menù generato: ${pizzas.length} pizze, ${extras.length} extra, ${additions.length} aggiunte, ${allergens.length} voci in legenda.`);
