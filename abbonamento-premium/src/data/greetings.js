import { NAMES } from "../config/appConfig";

// Saluti mostrati a caso dopo lo sblocco del Checkpoint.
// Struttura "database-ready": { id, text, emoji } — un giorno
// potranno arrivare da un backend invece che da questo array.
export const greetings = [
  {
    id: "g1",
    emoji: "🕵️‍♀️",
    text: `Missione compiuta, Agente 007. Benvenuta a bordo, ${NAMES.her}.`,
  },
  {
    id: "g2",
    emoji: "💨",
    text: "Attenta allo scolapasta oggi, potrebbe avere altri piani per i tuoi capelli.",
  },
  {
    id: "g3",
    emoji: "☂️",
    text: "Un po' di zucchero nel tè, un pizzico di magia... Benvenuta, Mary Poppins.",
  },
  {
    id: "g4",
    emoji: "🍫",
    text: "Livello scorte Maxibon Red: monitorato con affetto costante.",
  },
  {
    id: "g5",
    emoji: "🌅",
    text: `La panchina è pronta, ${NAMES.her}. Siediti un attimo con me.`,
  },
  {
    id: "g6",
    emoji: "🔭",
    text: "Il telescopio ti aspettava. Ha visto una stella con il tuo nome.",
  },
  {
    id: "g7",
    emoji: "💌",
    text: "Il diario si è aperto da solo quando ha sentito che eri tu.",
  },
];

export function randomGreeting() {
  return greetings[Math.floor(Math.random() * greetings.length)];
}
