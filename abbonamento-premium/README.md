# L'Abbonamento Premium

Un diario dei ricordi privato, in 4 ambienti sensoriali: il Checkpoint del
Telescopio, la Panchina dei Vecchietti, il Giardino del Tempo e la Scatola
delle Connessioni.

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

Il routing usa `HashRouter`, quindi la build statica (`dist/`) funziona su
qualsiasi hosting statico (GitHub Pages incluso) senza bisogno di
configurare i rewrite lato server.

## Personalizzare i contenuti (per Francesco)

Tutto quello che serve modificare è in `src/config/appConfig.js` e in
`src/data/`:

- **`src/config/appConfig.js`** — il PIN del Checkpoint (`TELESCOPE_PIN`,
  segnaposto: `0721`) e la data di inizio relazione
  (`RELATIONSHIP_START_DATE`, segnaposto: `2024-01-21`).
- **`src/data/milestones.js`** — i bigliettini del Giardino del Tempo. I
  testi attuali sono segnaposto scritti nel tono giusto; per sostituirli
  con quelli veri per una data precisa, aggiungi una voce a
  `CUSTOM_MILESTONES` nello stesso file (c'è un esempio commentato).
- **`src/data/greetings.js`** — i saluti casuali dopo lo sblocco.
- **`src/data/postits.js`** ed **`excuses.js`** — contenuti di partenza
  della Scatola delle Connessioni.

Le risposte di Azzurra ("Lascia un sorriso") e i post-it aggiunti a mano
sono salvati in `localStorage`, in una forma già pronta per essere
sostituita da chiamate a un vero database in futuro (stessa firma di
`useLocalStorage`, solo lo storage cambia).

## Nota importante sulla privacy

Il PIN del Checkpoint è solo un gioco di ingresso lato client (JavaScript
nel browser), **non è una vera misura di sicurezza**: chiunque conosca
l'indirizzo del sito e sappia leggere il codice sorgente può vederlo. Va
benissimo per un regalo pensato per due persone che si fidano a vicenda,
ma se in futuro ci saranno foto o testi che preferite restino davvero
privati, meglio affiancare un hosting non indicizzato/non pubblico
piuttosto che affidarsi solo al PIN.

## Stack

- React 19 + Vite
- React Router (HashRouter)
- Framer Motion per le animazioni fluide
- canvas-confetti per i piccoli festeggiamenti
- Nessun backend: dati locali pronti per un futuro database
