import { useState } from "react";
import { motion } from "framer-motion";
import SquishyButton from "../SquishyButton";
import { randomExcuse } from "../../data/excuses";

export default function ExcuseGenerator() {
  const [excuse, setExcuse] = useState(null);
  const [flipped, setFlipped] = useState(false);

  function draw() {
    setFlipped(false);
    setTimeout(() => {
      setExcuse(randomExcuse());
      setFlipped(true);
    }, 180);
  }

  return (
    <div className="connections-card">
      <span className="connections-card__icon">🏃‍♀️</span>
      <h3 className="connections-card__title">Scuse per non allenarsi</h3>
      <p className="connections-card__desc">Gira la carta e scopri la scusa ufficiale di oggi.</p>

      <div className="flip-card" onClick={draw} role="button" tabIndex={0}>
        <motion.div
          className="flip-card__inner"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flip-card__face flip-card__front">
            <span>🎴</span>
            <p>Tocca per girare la carta</p>
          </div>
          <div className="flip-card__face flip-card__back">
            <p>{excuse ?? "..."}</p>
          </div>
        </motion.div>
      </div>

      <SquishyButton variant="blue" onClick={draw}>
        Genera una nuova scusa
      </SquishyButton>
    </div>
  );
}
