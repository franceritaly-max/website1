import { useEffect, useState } from "react";

// Persistenza locale "database-ready": stessa firma di un futuro
// useRemoteState(key, fallback) basato su API — solo lo storage cambia.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage non disponibile: l'esperienza continua senza persistenza
    }
  }, [key, value]);

  return [value, setValue];
}
