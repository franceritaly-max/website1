// ─────────────────────────────────────────────────────────────
// CONFIG DI FRANCESCO — modifica solo qui, nient'altro da toccare.
// ─────────────────────────────────────────────────────────────

// Il giorno in cui è iniziata la vostra storia (formato YYYY-MM-DD).
// Serve al Bouquet del Tempo per sapere quanti "21" avete già
// festeggiato e quanti fiori mostrare.
export const RELATIONSHIP_START_DATE = "2026-05-21";

// I nomi usati nei testi dell'app.
export const NAMES = {
  her: "Azzurra",
  him: "Francesco",
};

// Al Checkpoint del Telescopio, invece di un PIN numerico, si toccano
// alcune stelle in un ordine preciso (vedi src/data/stars.js per le
// posizioni). Qui l'ordine giusto, per id — cambialo quando vuoi,
// bastano gli id delle stelle che preferisci usare come "costellazione".
export const CONSTELLATION_SEQUENCE = ["s2", "s4", "s1", "s3"];

// Chiave di sessione: il Checkpoint richiede di nuovo la costellazione
// quando si chiude la scheda del browser.
export const SESSION_STORAGE_KEY = "abbonamento-premium:unlocked";
