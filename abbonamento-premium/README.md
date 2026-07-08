# L'Abbonamento Premium

Un diario dei ricordi privato, in un'unica esperienza a scorrimento continuo
(niente pagine, niente barre di navigazione, niente etichette di sezione):
il Cielo del Checkpoint, poi un bigliettino per ogni mese insieme, poi la
Sala dei Fiori, un giardino verticale che cresce di un fiore ogni 21.

Progetto React + Vite, self-contained, indipendente dal sito principale
nella root del repository.

**Nota:** la Scatola delle Connessioni e la Capsula dei Pensieri Reciproci
esistono ancora nel codice (`src/sections/ConnectionsSection.jsx`,
`src/sections/ThoughtsSection.jsx`) ma non sono al momento montate in
`src/App.jsx` — sono state messe da parte per concentrare tutto lo sforzo
sui bigliettini e sulla Sala dei Fiori, con l'idea di reintrodurle più
avanti nello stesso linguaggio visivo (niente da riscrivere da zero).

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
- **`src/data/milestones.js`** — i bigliettini di ogni mese (uno per 21).
  I testi attuali sono segnaposto scritti nel tono giusto; per sostituirli
  con quelli veri (e aggiungere una foto reale) per una data precisa,
  aggiungi una voce a `CUSTOM_MILESTONES` nello stesso file (c'è un esempio
  commentato). Finché `photo` è `null`, al suo posto compare un segnaposto
  disegnato — appena aggiungi un URL vero, lo sostituisce senza scatti.
- **`src/data/greetings.js`** — i saluti casuali dopo lo sblocco.
- **`src/data/reactions.js`** — il set di emoji con cui Azzurra può
  reagire a ogni bigliettino (al posto di una risposta a testo libero).

Le reazioni emoji sono salvate in `localStorage`, in una forma già pronta
per essere sostituita da chiamate a un vero database in futuro (stessa
firma di `useLocalStorage`, solo lo storage cambia).

## La Sala dei Fiori

`src/components/garden/` contiene il giardino verticale: `vineLayout.js`
calcola la posizione di ogni fiore lungo un'unica vite (coordinate x in
percentuale, y in pixel reali) e costruisce il path SVG con una spline di
Catmull-Rom, che passa esattamente per ogni fiore (non solo vicino).
`GardenVine.jsx` lega il disegno della vite allo scroll della pagina;
`GardenFlower.jsx` è il fiore vero e proprio (due strati di petali,
centro con dettagli radiali); `GardenFlowerNode.jsx` posiziona un fiore
sul suo punto della vite.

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
- canvas-confetti (usato dalla Scatola delle Connessioni, non montata ora)
- Nessun backend: dati locali pronti per un futuro database
