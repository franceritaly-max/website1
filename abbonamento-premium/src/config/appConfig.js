// ─────────────────────────────────────────────────────────────
// CONFIG DI FRANCESCO — modifica solo qui, nient'altro da toccare.
// ─────────────────────────────────────────────────────────────

// Il PIN del Checkpoint del Telescopio. Segnaposto: cambialo con
// qualcosa di vostro (una data, un numero speciale...).
export const TELESCOPE_PIN = "0721";

// Il giorno in cui è iniziata la vostra storia (formato YYYY-MM-DD).
// Serve al Giardino del Tempo per sapere quanti "21" avete già
// festeggiato. Segnaposto: sostituisci con la data vera.
export const RELATIONSHIP_START_DATE = "2024-01-21";

// I nomi usati nei testi dell'app.
export const NAMES = {
  her: "Azzurra",
  him: "Francesco",
};

// Quanto a lungo resta sbloccato il Checkpoint prima di richiedere
// di nuovo il PIN (in minuti). Impostato sulla sessione del browser:
// richiude da solo quando si chiude la scheda.
export const SESSION_STORAGE_KEY = "abbonamento-premium:unlocked";
