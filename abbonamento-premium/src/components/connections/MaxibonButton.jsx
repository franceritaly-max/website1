import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import SquishyButton from "../SquishyButton";

export default function MaxibonButton() {
  const [sent, setSent] = useState(false);

  function requestMaxibon() {
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#c0392b", "#7a3b1e", "#ffd3ae", "#ff8a5b"],
    });
    setSent(true);
    setTimeout(() => setSent(false), 3200);
  }

  return (
    <div className="connection-block">
      <span className="connection-block__icon">🍫</span>
      <h3 className="connection-block__title">Emergenza dolcezza</h3>
      <p className="connection-block__desc">Quando serve solo un Maxibon Red per stare meglio.</p>
      <SquishyButton variant="sunset" onClick={requestMaxibon}>
        Richiedi Maxibon Red d'emergenza
      </SquishyButton>
      <AnimatePresence>
        {sent && (
          <motion.p
            className="connection-block__feedback"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            Richiesta inviata! Francesco è già in missione 🕵️🍫
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
