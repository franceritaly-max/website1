import { useState } from "react";
import { motion } from "framer-motion";
import { STARS } from "../../data/stars";
import { CONSTELLATION_SEQUENCE } from "../../config/appConfig";
import "./constellation-lock.css";

// Al posto di un tastierino, si toccano alcune stelle nell'ordine
// giusto: nessuna griglia, nessun numero, solo il cielo.
export default function ConstellationLock({ onUnlock }) {
  const [litIds, setLitIds] = useState([]);
  const [wrongId, setWrongId] = useState(null);

  function handleTap(id) {
    if (wrongId) return;
    const nextIndex = litIds.length;
    const expected = CONSTELLATION_SEQUENCE[nextIndex];

    if (id !== expected) {
      setWrongId(id);
      setTimeout(() => {
        setWrongId(null);
        setLitIds([]);
      }, 550);
      return;
    }

    const next = [...litIds, id];
    setLitIds(next);
    if (next.length === CONSTELLATION_SEQUENCE.length) {
      setTimeout(onUnlock, 350);
    }
  }

  return (
    <div className="constellation" aria-label="Tocca le stelle nell'ordine giusto per aprire il diario">
      {STARS.map((star) => {
        const lit = litIds.includes(star.id);
        const wrong = wrongId === star.id;
        return (
          <motion.button
            key={star.id}
            type="button"
            data-star-id={star.id}
            className={`constellation__star ${lit ? "is-lit" : ""} ${wrong ? "is-wrong" : ""}`}
            style={{ top: star.top, left: star.left }}
            onClick={() => handleTap(star.id)}
            whileTap={{ scale: 0.85 }}
            animate={wrong ? { x: [0, -6, 6, -4, 4, 0] } : {}}
            transition={{ duration: 0.4 }}
            aria-label="stella"
          />
        );
      })}
    </div>
  );
}
