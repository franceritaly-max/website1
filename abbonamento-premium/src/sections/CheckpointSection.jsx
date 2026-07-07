import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Starfield from "../components/Starfield";
import ConstellationLock from "../components/telescope/ConstellationLock";
import { randomGreeting } from "../data/greetings";
import "../styles/checkpoint.css";

export default function CheckpointSection({ onUnlock }) {
  const [stage, setStage] = useState("locked"); // locked -> focusing -> greeting
  const [greeting] = useState(randomGreeting);
  const reduced = useReducedMotion();

  function handleUnlock() {
    setStage("focusing");
    setTimeout(() => setStage("greeting"), reduced ? 50 : 900);
  }

  return (
    <div className="checkpoint">
      <Starfield />

      <AnimatePresence mode="wait">
        {stage === "locked" && (
          <motion.div
            key="locked"
            className="checkpoint__content"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.5, filter: "blur(18px)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="checkpoint__eyebrow">Tocca le stelle giuste</p>
            <h1 className="checkpoint__title">L'Abbonamento Premium</h1>
            <p className="checkpoint__hint">Il cielo conosce la strada per aprire il diario</p>
          </motion.div>
        )}
      </AnimatePresence>

      {stage === "locked" && <ConstellationLock onUnlock={handleUnlock} />}

      <AnimatePresence>
        {stage === "focusing" && (
          <motion.div
            key="focusing"
            className="checkpoint__lens"
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: 1.4, opacity: [0, 1, 0] }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {stage === "greeting" && (
          <motion.div
            key="greeting"
            className="checkpoint__content"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="checkpoint__greeting-emoji">{greeting.emoji}</span>
            <p className="checkpoint__greeting-text">{greeting.text}</p>
            <button type="button" className="checkpoint__enter" onClick={onUnlock}>
              scorri per continuare ↓
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
