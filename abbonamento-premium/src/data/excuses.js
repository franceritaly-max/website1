// Scuse ufficiali (e molto poco convincenti) per non allenarsi oggi.
export const workoutExcuses = [
  "Il divano ha ufficialmente richiesto la mia presenza per un turno extra.",
  "Ho controllato le previsioni: oggi il cielo è troppo bello per non guardarlo dal letto.",
  "Sono in missione segreta sotto copertura come Agente 007, non posso muovermi.",
  "Lo scolapasta ha bisogno di me per un esperimento capillare urgente.",
  "Sto conservando le energie per una fuga romantica sulla panchina dei vecchietti.",
  "Livello Maxibon Red nel corpo troppo basso per qualsiasi attività fisica.",
  "Mary Poppins mi ha detto che oggi basta un pizzico di riposo, non di sudore.",
  "Ho un impegno molto importante: pensare a te per almeno un'altra ora.",
  "Le mie gambe hanno votato democraticamente per restare ferme oggi.",
  "Sto allenando solo il sorriso, va bene lo stesso vero?",
];

export function randomExcuse() {
  return workoutExcuses[Math.floor(Math.random() * workoutExcuses.length)];
}
