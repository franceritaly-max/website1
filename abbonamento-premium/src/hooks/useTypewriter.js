import { useEffect, useState } from "react";

// Rivela il testo un carattere alla volta, come una vecchia macchina
// da scrivere. Rispetta prefers-reduced-motion mostrando tutto subito.
export function useTypewriter(text, { speed = 22, active = true, reduced = false } = {}) {
  const [shown, setShown] = useState(reduced || !active ? text ?? "" : "");

  useEffect(() => {
    if (!text) {
      setShown("");
      return;
    }
    if (reduced || !active) {
      setShown(text);
      return;
    }

    setShown("");
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, active, reduced]);

  return shown;
}
