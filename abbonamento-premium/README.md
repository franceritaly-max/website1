# L'Abbonamento Premium

Un diario dei ricordi privato, in un'unica esperienza a scorrimento continuo
(niente pagine, niente barre di navigazione): il Cielo del Checkpoint, la
Panchina dei Vecchietti, il Bouquet del Tempo, la Scatola delle Connessioni
e la Capsula dei Pensieri Reciproci.

Progetto React + Vite, self-contained, indipendente dal sito principale
nella root del repository.

## Avviare in locale

```bash
npm install
npm run dev
```

## Build di produzione

```bash
npm run build
npm run preview
```

Nessun router: è una singola pagina che scorre in verticale, quindi la
build statica (`dist/`) funziona su qualsiasi hosting statico (GitHub
Pages incluso) senza configurazioni particolari.

## Personalizzare i contenuti (per Francesco)

Tutto quello che serve modificare è in `src/config/appConfig.js` e in
`src/data/`:

- **`src/config/appConfig.js`** — la data di inizio relazione
  (`RELATIONSHIP_START_DATE`, oggi impostata al 21 maggio 2026) e l'ordine
  delle stelle da toccare per aprire il Checkpoint (`CONSTELLATION_SEQUENCE`).
- **`src/data/stars.js`** — le posizioni delle stelle "speciali" sul cielo
  (comprese quelle "esca", non necessarie all'apertura).
- **`src/data/milestones.js`** — i bigliettini del Bouquet del Tempo. I
  testi attuali sono segnaposto scritti nel tono giusto; per sostituirli
  con quelli veri per una data precisa, aggiungi una voce a
  `CUSTOM_MILESTONES` nello stesso file (c'è un esempio commentato).
- **`src/data/greetings.js`** — i saluti casuali dopo lo sblocco.
- **`src/data/secretThoughts.js`** — i pensieri segreti di Francesco che si
  sbloccano uno alla volta nella Capsula dei Pensieri.
- **`src/data/excuses.js`** — le scuse per non allenarsi, nella Scatola
  delle Connessioni.

Le risposte di Azzurra ("Lascia un sorriso") e i pensieri scritti nella
Capsula sono salvati in `localStorage`, in una forma già pronta per essere
sostituita da chiamate a un vero database in futuro (stessa firma di
`useLocalStorage`, solo lo storage cambia).

## Nota importante sulla privacy

Il "PIN a costellazione" del Checkpoint è solo un gioco di ingresso lato
client (JavaScript nel browser), **non è una vera misura di sicurezza**:
chiunque conosca l'indirizzo del sito e sappia leggere il codice sorgente
può vederlo. Va benissimo per un regalo pensato per due persone che si
fidano a vicenda, ma se in futuro ci saranno foto o testi che preferite
restino davvero privati, meglio affiancare un hosting non
indicizzato/non pubblico piuttosto che affidarsi solo a questo.

## Stack

- React 19 + Vite
- Framer Motion per le animazioni fluide (nessun router: scroll singolo)
- canvas-confetti per i piccoli festeggiamenti
- Nessun backend: dati locali pronti per un futuro database
