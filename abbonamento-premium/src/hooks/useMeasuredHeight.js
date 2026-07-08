import { useEffect, useState } from "react";

// Tiene traccia dell'altezza reale di un contenuto che cambia nel tempo
// (testo a macchina da scrivere, foto che carica), per animare
// un'apertura "in linea" fluida invece di un salto secco.
export function useMeasuredHeight(ref, active) {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!active || !ref.current) return undefined;

    const el = ref.current;
    const observer = new ResizeObserver(([entry]) => {
      setHeight(entry.contentRect.height);
    });
    observer.observe(el);
    setHeight(el.scrollHeight);

    return () => observer.disconnect();
  }, [ref, active]);

  return height;
}
