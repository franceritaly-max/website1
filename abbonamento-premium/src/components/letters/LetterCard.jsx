import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import FlowerBud from "../bouquet/FlowerBud";
import PhotoPlaceholder from "./PhotoPlaceholder";
import ReactionRow from "./ReactionRow";
import { useMeasuredHeight } from "../../hooks/useMeasuredHeight";
import { useTypewriter } from "../../hooks/useTypewriter";

function formatStamp(iso) {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd} · ${mm} · ${d.getFullYear()}`;
}

function daysUntil(iso) {
  const diff = Math.ceil((new Date(iso) - new Date()) / (1000 * 60 * 60 * 24));
  return Math.max(diff, 0);
}

export default function LetterCard({ milestone, onSetReaction, delay = 0 }) {
  const [isOpen, setIsOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const contentRef = useRef(null);
  const reduced = useReducedMotion();
  const measuredHeight = useMeasuredHeight(contentRef, isOpen);

  const typed = useTypewriter(milestone.letter, { active: typing, reduced, speed: 20 });

  function toggle() {
    setIsOpen((v) => !v);
  }

  function handleOpenComplete() {
    if (isOpen && !typing) setTyping(true);
  }

  if (!milestone.unlocked) {
    return (
      <motion.div
        className="letter-card letter-card--dormant"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="letter-card__stamp is-dormant">
          <span className="letter-card__stamp-date">{formatStamp(milestone.date)}</span>
          <span className="letter-card__stamp-wait">tra {daysUntil(milestone.date)} giorni</span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="letter-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <button type="button" className="letter-card__stamp" onClick={toggle} aria-expanded={isOpen}>
        <span className="letter-card__stamp-date">{formatStamp(milestone.date)}</span>
        <FlowerBud open={isOpen} size={30} color="pink" />
      </button>

      <motion.div
        className="letter-card__body"
        animate={{ height: isOpen ? measuredHeight : 0 }}
        transition={{ duration: reduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        onAnimationComplete={handleOpenComplete}
        style={{ overflow: "hidden" }}
      >
        <div ref={contentRef} className="letter-card__content" aria-hidden={!isOpen}>
          {milestone.photo ? (
            <img src={milestone.photo} alt="" className="letter-card__photo" />
          ) : (
            <PhotoPlaceholder />
          )}
          <h3 className="letter-card__title">{milestone.title}</h3>
          <p className="letter-card__letter">{typed}</p>
          <ReactionRow
            value={milestone.reaction}
            onSelect={(emoji) => onSetReaction(milestone.id, emoji)}
            disabled={!isOpen}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
