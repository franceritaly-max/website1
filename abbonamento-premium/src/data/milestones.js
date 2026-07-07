import { RELATIONSHIP_START_DATE } from "../config/appConfig";

// Bigliettini segnaposto scritti da noi, nel tono giusto — sostituiscili
// quando avrete i testi veri per ogni 21 del mese (vedi CUSTOM_MILESTONES
// più sotto per i testi reali, uno per data).
const PLACEHOLDER_LETTERS = [
  {
    title: "Il primo 21",
    letter:
      "Cara Azzurra,\n\noggi è il primo 21 di tanti. Volevo solo scrivertelo da qualche parte, così non si perde: sono felice, in un modo semplice e un po' goffo, come quando l'agente 007 inciampa nel tappeto ma salva comunque la giornata.\n\nA presto, sulla nostra panchina.\n— Francesco",
  },
  {
    title: "Un 21 qualsiasi (che non lo è affatto)",
    letter:
      "Ciao tu,\n\nnon è successo niente di speciale oggi, ed è proprio per questo che è speciale: vuol dire che va tutto bene, che siamo ancora qui a scriverci bigliettini sciocchi.\n\nP.S. lo scolapasta ti manda i suoi saluti, sta ancora aspettando la sua occasione.\n— Francesco",
  },
  {
    title: "Scorte di Maxibon Red",
    letter:
      "Azzurra,\n\nufficialmente dichiaro il livello di dolcezza di questo mese superiore alla media, e non è colpa del Maxibon Red (anche se aiuta).\n\nGrazie per essere il posto dove torno sempre volentieri.\n— Francesco",
  },
  {
    title: "Sotto il cielo stellato",
    letter:
      "Cara Azzurra,\n\nse guardassi col telescopio proprio ora, vedresti solo stelle normali. Ma io lo so che una di quelle sei tu, e questo mi basta per sorridere come uno scemo.\n\nA presto.\n— Francesco",
  },
  {
    title: "Un po' di magia di Mary Poppins",
    letter:
      "Ciao amore mio,\n\noggi ci voleva un po' di magia in più, e allora ho pensato a te: basta un pizzico di zucchero (o un Maxibon Red) per rendere la giornata migliore.\n\nCon affetto,\n— Francesco",
  },
];

// Se avete già testi/foto veri per una data precisa, aggiungeteli qui:
// sovrascrivono automaticamente il segnaposto per quella data, senza
// toccare il resto della logica.
// Esempio:
// export const CUSTOM_MILESTONES = {
//   "2024-02-21": { title: "Il nostro mese", letter: "...", photo: "/foto.jpg" },
// };
export const CUSTOM_MILESTONES = {};

function toDateOnly(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function formatISO(d) {
  return d.toISOString().slice(0, 10);
}

/**
 * Genera l'elenco dei "21 del mese" dalla data di inizio relazione
 * a oggi (inclusi), più il prossimo 21 non ancora sbloccato.
 * Forma pronta per un futuro database: { id, date, title, letter, photo, unlocked }
 */
export function generateMilestones(today = new Date()) {
  const start = new Date(RELATIONSHIP_START_DATE);
  const todayOnly = toDateOnly(today);

  // primo 21 utile: se il giorno di inizio è già dopo il 21 del suo
  // mese, si parte dal 21 del mese successivo.
  let cursor = new Date(start.getFullYear(), start.getMonth(), 21);
  if (cursor < toDateOnly(start)) {
    cursor = new Date(start.getFullYear(), start.getMonth() + 1, 21);
  }

  const milestones = [];
  let index = 0;

  while (cursor <= todayOnly) {
    const iso = formatISO(cursor);
    const placeholder = PLACEHOLDER_LETTERS[index % PLACEHOLDER_LETTERS.length];
    const custom = CUSTOM_MILESTONES[iso];

    milestones.push({
      id: `m-${iso}`,
      date: iso,
      title: custom?.title ?? placeholder.title,
      letter: custom?.letter ?? placeholder.letter,
      photo: custom?.photo ?? null,
      unlocked: true,
    });

    index += 1;
    cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 21);
  }

  // il prossimo, ancora chiuso — per l'attesa felice
  const nextIso = formatISO(cursor);
  milestones.push({
    id: `m-${nextIso}`,
    date: nextIso,
    title: "Ancora da sbocciare",
    letter: null,
    photo: null,
    unlocked: false,
  });

  return milestones;
}
