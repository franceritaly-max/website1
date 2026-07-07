import { secretThoughts } from "../data/secretThoughts";
import { useLocalStorage } from "./useLocalStorage";

// Scambio reciproco: ogni pensiero che Azzurra sigilla sblocca il
// prossimo pensiero segreto di Francesco. Forma database-ready:
// { id, text, createdAt } per i suoi, indice numerico per i suoi.
export function useThoughtsCapsule() {
  const [herThoughts, setHerThoughts] = useLocalStorage("abbonamento-premium:her-thoughts", []);

  const unlockedCount = Math.min(herThoughts.length, secretThoughts.length);
  const exhausted = herThoughts.length >= secretThoughts.length;

  function sealThought(text) {
    const trimmed = text.trim();
    if (!trimmed || exhausted) return;
    setHerThoughts((prev) => [
      ...prev,
      { id: `h-${Date.now()}`, text: trimmed, createdAt: new Date().toISOString() },
    ]);
  }

  const pairs = herThoughts
    .map((hers, i) => ({ hers, his: secretThoughts[i] ?? null }))
    .filter((p) => p.his)
    .reverse();

  return { pairs, unlockedCount, exhausted, sealThought };
}
