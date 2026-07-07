// Post-it di partenza per la Bacheca dei Sorrisi. Forma database-ready:
// { id, author, text, color, createdAt } — pronta per essere sostituita
// da chiamate API in futuro.
export const seedPostits = [
  {
    id: "p1",
    author: "Francesco",
    text: "Buongiorno alla persona più carina che conosco 🌅",
    color: "peach",
    createdAt: "2024-01-21T08:00:00.000Z",
  },
  {
    id: "p2",
    author: "Francesco",
    text: "Promemoria: sei fortissima, anche senza scolapasta come casco.",
    color: "blue",
    createdAt: "2024-02-14T09:00:00.000Z",
  },
  {
    id: "p3",
    author: "Francesco",
    text: "Missione del giorno, Agente 007: sorridi almeno una volta di più del solito.",
    color: "sunset",
    createdAt: "2024-03-01T09:00:00.000Z",
  },
];

export const POSTIT_COLORS = ["peach", "blue", "sunset", "gold"];
