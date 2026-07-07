import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SquishyButton from "../SquishyButton";
import { useTypewriter } from "../../hooks/useTypewriter";
import { useThoughtsCapsule } from "../../hooks/useThoughtsCapsule";

function RevealedPair({ pair, typewrite }) {
  const typed = useTypewriter(pair.his.text, { active: typewrite, speed: 16 });

  return (
    <div className="thought-pair">
      <p className="thought-pair__hers">
        <span className="thought-pair__label">Tu</span>
        {pair.hers.text}
      </p>
      <p className="thought-pair__his">
        <span className="thought-pair__label">Francesco</span>
        {typewrite ? typed : pair.his.text}
      </p>
    </div>
  );
}

export default function ThoughtsCapsule() {
  const { pairs, exhausted, sealThought } = useThoughtsCapsule();
  const [draft, setDraft] = useState("");
  const [justSealed, setJustSealed] = useState(false);

  function handleSeal() {
    if (!draft.trim() || exhausted) return;
    sealThought(draft);
    setDraft("");
    setJustSealed(true);
    setTimeout(() => setJustSealed(false), 1400);
  }

  return (
    <div className="thoughts-capsule">
      {!exhausted ? (
        <div className="thoughts-capsule__form">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Scrivi un pensiero segreto..."
            rows={2}
          />
          <SquishyButton variant="gold" onClick={handleSeal} disabled={!draft.trim()}>
            Sigilla la capsula
          </SquishyButton>
        </div>
      ) : (
        <p className="thoughts-capsule__exhausted">
          Hai sbloccato tutti i pensieri che Francesco aveva preparato... per ora. Presto ce ne
          saranno altri.
        </p>
      )}

      <AnimatePresence>
        {justSealed && (
          <motion.span
            className="thoughts-capsule__seal"
            initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1.15, 1, 1], rotate: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            💌
          </motion.span>
        )}
      </AnimatePresence>

      {pairs.length > 0 && (
        <div className="thoughts-capsule__history">
          {pairs.map((pair, i) => (
            <RevealedPair key={pair.hers.id} pair={pair} typewrite={i === 0} />
          ))}
        </div>
      )}
    </div>
  );
}
