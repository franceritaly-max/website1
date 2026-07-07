import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Starfield from "../components/Starfield";
import PinPad from "../components/telescope/PinPad";
import GlassCard from "../components/GlassCard";
import SquishyButton from "../components/SquishyButton";
import { randomGreeting } from "../data/greetings";
import { useSessionStorage } from "../hooks/useSessionStorage";
import { SESSION_STORAGE_KEY } from "../config/appConfig";
import "./checkpoint.css";

export default function CheckpointPage() {
  const [, setUnlocked] = useSessionStorage(SESSION_STORAGE_KEY, false);
  const [stage, setStage] = useState("locked"); // locked -> focusing -> greeting
  const [greeting] = useState(randomGreeting);
  const navigate = useNavigate();
  const reduced = useReducedMotion();

  function handleSuccess() {
    setUnlocked(true);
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
            <p className="checkpoint__eyebrow">Checkpoint del Telescopio</p>
            <h1 className="checkpoint__title">L'Abbonamento Premium</h1>
            <p className="checkpoint__hint">Digita il codice per aprire il diario</p>
            <PinPad onSuccess={handleSuccess} />
          </motion.div>
        )}

        {stage === "focusing" && (
          <motion.div
            key="focusing"
            className="checkpoint__lens"
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: 1.4, opacity: [0, 1, 0] }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        )}

        {stage === "greeting" && (
          <motion.div
            key="greeting"
            className="checkpoint__content"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard className="checkpoint__greeting-card" float>
              <span className="checkpoint__greeting-emoji">{greeting.emoji}</span>
              <p className="checkpoint__greeting-text">{greeting.text}</p>
              <SquishyButton onClick={() => navigate("/hub")}>
                Entra nella panchina →
              </SquishyButton>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
