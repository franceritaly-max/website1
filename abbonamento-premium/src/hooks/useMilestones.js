import { useMemo } from "react";
import { generateMilestones } from "../data/milestones";
import { useLocalStorage } from "./useLocalStorage";

// Espone i milestone insieme alle reazioni emoji salvate localmente,
// pronte a diventare righe di un DB.
export function useMilestones() {
  const milestones = useMemo(() => generateMilestones(), []);
  const [reactions, setReactions] = useLocalStorage("abbonamento-premium:reactions", {});

  function setReaction(milestoneId, emoji) {
    setReactions((prev) => ({
      ...prev,
      [milestoneId]: { emoji, savedAt: new Date().toISOString() },
    }));
  }

  const withReactions = milestones.map((m) => ({
    ...m,
    reaction: reactions[m.id]?.emoji ?? null,
  }));

  return { milestones: withReactions, setReaction };
}
