import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import FlowerBud from "./FlowerBud";
import SquishyButton from "../SquishyButton";
import { useTypewriter } from "../../hooks/useTypewriter";

function formatFullDate(iso) {
  return new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso)
  );
}

export default function LetterFocusModal({ milestone, onClose, onSaveReply }) {
  const reduced = useReducedMotion();
  const [bloomed, setBloomed] = useState(false);
  const [draft, setDraft] = useState(milestone.reply ?? "");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setBloomed(true), reduced ? 0 : 150);
    return () => clearTimeout(t);
  }, [reduced]);

  const typed = useTypewriter(milestone.letter, {
    active: bloomed,
    reduced,
    speed: 18,
  });

  function handleSave() {
    onSaveReply(milestone.id, draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  }

  return (
    <motion.div
      className="letter-focus__backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
    >
      <motion.div
        className="letter-focus__card"
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.96 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="letter-focus__close" onClick={onClose} aria-label="Chiudi">
          ✕
        </button>

        <div className="letter-focus__flower">
          <FlowerBud open={bloomed} size={84} />
        </div>

        <p className="letter-focus__date">{formatFullDate(milestone.date)}</p>
        <h2 className="letter-focus__title">{milestone.title}</h2>

        <p className="letter-focus__letter">{typed}</p>

        <div className="letter-focus__reply">
          <label htmlFor="leave-a-smile" className="letter-focus__reply-label">
            Lascia un sorriso
          </label>
          <textarea
            id="leave-a-smile"
            className="letter-focus__textarea"
            placeholder="Scrivi qui la tua risposta a Francesco..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
          />
          <SquishyButton variant="blue" onClick={handleSave} disabled={!draft.trim()}>
            {saved ? "Sorriso salvato 💌" : "Salva il sorriso"}
          </SquishyButton>
        </div>
      </motion.div>
    </motion.div>
  );
}
