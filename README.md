# Al Panaretto

Sito locale responsive della pizzeria Al Panaretto a Romano d’Ezzelino. HTML semantico, CSS e JavaScript essenziale, senza framework e senza dipendenze da installare. Font di sistema e immagini locali: nessuna richiesta esterna durante il caricamento.

## Avvio

Con Node.js 20 o successivo:

```sh
npm run dev
```

Apri http://127.0.0.1:5173. Su PowerShell, se l’esecuzione di npm.ps1 è bloccata, usa `npm.cmd run dev`.

Puoi anche aprire `index.html` direttamente nel browser.

```sh
npm run check
npm run build
```

La build copia i file statici in `dist/`, utilizzabile su un hosting statico. Il server di sviluppo accetta solo connessioni locali. Nessuna pubblicazione è stata effettuata.

## Direzione

La pizza in primo piano; quarant’anni di esperienza e ingredienti a sostegno. Margherita e Bufala come protagoniste. Chiamata immediata per ritiro o consegna con driver interno; Foodracers come alternativa online. Nessun carrello o raccolta ordini sul sito: gli ordini si effettuano al telefono o sulla piattaforma esterna.

Layout per telefono, tablet e desktop, navigazione mobile, comando telefonico fisso su schermi piccoli, navigazione da tastiera, rispetto di `prefers-reduced-motion`. I contenuti e i contatti sono utilizzabili senza JavaScript.

## Dati e fonti — ricerca del 12 dicembre 2026

- Informazioni fornite dal titolare in chat: 40 anni di esperienza e ricerca dell’impasto, ingredienti di prima scelta, fior di latte fresco direttamente dai caseifici del Sud, Margherita e Bufala, asporto e consegna propria, due tavoli da 6 e 4 posti.
- [Foodracers, scheda Al Panaretto](https://www.foodracers.com/it/cities/bassano-del-grappa/restaurants/al-panaretto-bassano): affiliazione e indirizzo Via Don Pietro Gheno 9/11, Romano d’Ezzelino. Link usato nel sito.
- [Tripadvisor](https://www.tripadvisor.it/Restaurant_Review-g1440423-d20953043-Reviews-Pizzeria_al_Panaretto-Romano_d_Ezzelino_Province_of_Vicenza_Veneto.html) e [Restaurant Guru](https://restaurantguru.it/Pizzeria-Al-Panaretto-Romano-Dezzelino): telefono 0424 511512, martedì–domenica 18:00–22:30, lunedì chiuso. **Da confermare con il titolare**, perché provengono da directory.
- Alcune directory riportano il civico 95: è stato scelto 9/11 perché coincide con Foodracers e con più fonti.
- `pizzeriapanaretto.it` appartiene all’omonima pizzeria di Cornedo Vicentino: non è stata usata per menù, contatti o informazioni aziendali.
- Il profilo Instagram `pizzeriaalpanaretto` è citato da Restaurant Guru ma non è stato accessibile per verifica; non è stato inserito nel sito.

## Immagini e marchio

- `assets/logo-originale.jpg`: logo dalla scheda Foodracers della pizzeria, risoluzione originale ridotta (108 × 108). Sostituire con il file originale ad alta risoluzione quando disponibile.
- `assets/pizza-hero.webp`: **foto dimostrativa, non raffigura un prodotto di Al Panaretto**. [Sorgente Unsplash](https://images.unsplash.com/photo-1579751626657-72bc17010498). Ottimizzata WebP e ospitata localmente. Prima di pubblicare sostituirla con una fotografia autentica della vostra pizza e aggiornare testi alternativi e dicitura dimostrativa. La foto non costituisce una dichiarazione sul vostro forno o sul tipo di cottura.
- `assets/favicon.svg`: monogramma provvisorio per la scheda del browser.

## Da completare prima della pubblicazione

1. Confermare telefono, indirizzo e orari con il titolare.
2. Sostituire la foto dimostrativa e fornire il logo originale.
3. Inserire il menù ufficiale con prezzi e allergeni, se desiderato: non sono stati inventati o copiati dall’omonima attività.
4. Aggiungere i dati aziendali (ragione sociale, P. IVA e contatti) e l’informativa riferita al servizio di hosting effettivamente scelto. Non sono stati aggiunti moduli, analytics, cookie di profilazione o mappe incorporate.
5. Impostare dominio e metadati social assoluti in base alla destinazione di pubblicazione.

## File

- `index.html`: testi, contatti e struttura.
- `styles.css`: stile e breakpoint responsive.
- `main.js`: chiusura del menù mobile con link, clic esterno o Escape.
- `scripts/serve.mjs`: server locale, senza pacchetti esterni.
- `scripts/check.mjs`: controllo dei file e collegamenti, metadati e peso dell’immagine.
- `scripts/build.mjs`: creazione della cartella statica da pubblicare.

## Menù dalle fotografie del titolare

Il 12 dicembre 2026 sono state fornite le fotografie dei due lati del menù. Sono stati trascritti **108 voci nella sezione pizze (compreso il Crostino), 9 extra e 16 aggiunte**, con prezzi, ingredienti e codici allergeni stampati.

- `menu.html`: pagina statica responsive, con sezioni alfabetiche, extra, aggiunte e legenda allergeni. Funziona anche aprendo il file direttamente, senza JavaScript.
- `scripts/menu-data.mjs`: dati trascritti da aggiornare quando cambia il listino.
- `scripts/render-menu.mjs`: genera la pagina usando header e footer della home. Viene eseguito automaticamente con `npm run check` e `npm run build`; per aggiornare solo la pagina, usare `node scripts/render-menu.mjs`.
- `assets/menu-interno.jpeg` e `assets/menu-esterno.jpeg`: fotografie originali, accessibili tramite link nella pagina menù. Non vengono caricate durante la normale lettura della pagina.
- Pulsanti «Menù» nell’header, anche su telefono, e «Guarda il menù» accanto alla chiamata nella sezione iniziale. Il collegamento sotto Margherita e Bufala apre ora il menù locale.

Le foto confermano telefono fisso 0424 511512, civico 9/11, titolare Cutillo Giuseppe, località Fellette e chiusura il lunedì. Riportano anche il cellulare 366 622 3905. Gli orari non sono stampati: l’orario già presente in `index.html` al momento della modifica (18:00–22:00) è stato conservato.

### Punti da confermare nel cartaceo

Nomi, prezzi e ingredienti risultano leggibili. Alcuni codici allergeni del cartaceo sono da verificare con il titolare; non sono stati completati o corretti per deduzione:

- **Crudo e Marinara**: nessun codice stampato vicino al nome. Sulla pagina è scritto esplicitamente che i codici non sono riportati, senza indicare assenza di allergeni.
- **Baccalà**: ingredienti «mozz., baccalà», codici stampati **1, 4**, senza il 7.
- **Carbonara**: ingredienti comprendono uovo, codici stampati **1, 7**, senza il 3.
- **Frutti di mare**: codici stampati **1, 2, 7**, mentre Mare - Monti riporta anche il 14. Verificare l’effettiva composizione prima di modificare i codici.
- Sono state mantenute le due voci distinte **Bufala (€ 9,00)** e **Marghe + Bufala (€ 9,50)**: la prima indica pomodoro e mozzarella di bufala; la seconda anche mozzarella.
- «No glutine» (+€ 4,50) è riportato come voce del listino, senza dichiarazioni aggiunte su certificazioni o idoneità.

Le precedenti note su menù e allergeni mancanti sono superate da questa trascrizione. Restano da verificare i codici sopra citati e la validità attuale del listino prima della pubblicazione.

## Verifiche eseguite

- `npm.cmd run build`: completata, inclusi i controlli strutturali di `scripts/check.mjs`.
- `node --check`: sintassi verificata per il JavaScript del sito e gli script Node.
- Foto hero WebP: circa 222 KB. Nessun framework, web font remoto o dipendenza runtime.
- **Limite della verifica**: il browser non ha autorizzato l’apertura dell’origine locale. I breakpoint sono implementati, ma non è stato possibile verificare visivamente il rendering o le interazioni su dispositivi emulati. Prima della pubblicazione verificare almeno larghezze 320, 390, 768, 1024 e 1440 px, menù mobile, navigazione da tastiera e link telefonici su un telefono.
