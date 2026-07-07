import { useMemo } from "react";
import { generateMilestones } from "../data/milestones";
import { useLocalStorage } from "./useLocalStorage";

// Espone i milestone del Giardino insieme alle risposte ("Lascia un
// sorriso") salvate localmente, pronte a diventare righe di un DB.
export function useMilestones() {
  const milestones = useMemo(() => generateMilestones(), []);
  const [replies, setReplies] = useLocalStorage("abbonamento-premium:replies", {});

  function saveReply(milestoneId, text) {
    setReplies((prev) => ({
      ...prev,
      [milestoneId]: { text, savedAt: new Date().toISOString() },
    }));
  }

  const withReplies = milestones.map((m) => ({
    ...m,
    reply: replies[m.id]?.text ?? "",
  }));

  return { milestones: withReplies, saveReply };
}
