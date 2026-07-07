import { useState } from "react";
import { motion } from "framer-motion";
import SquishyButton from "../SquishyButton";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { seedPostits, POSTIT_COLORS } from "../../data/postits";
import { NAMES } from "../../config/appConfig";

function rotationFor(id) {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) % 360;
  return (hash % 10) - 5; // tra -5 e 5 gradi
}

export default function PostItBoard() {
  const [postits, setPostits] = useLocalStorage("abbonamento-premium:postits", seedPostits);
  const [draft, setDraft] = useState("");

  function addPostit() {
    const text = draft.trim();
    if (!text) return;
    const note = {
      id: `p-${Date.now()}`,
      author: NAMES.her,
      text,
      color: POSTIT_COLORS[postits.length % POSTIT_COLORS.length],
      createdAt: new Date().toISOString(),
    };
    setPostits((prev) => [note, ...prev]);
    setDraft("");
  }

  return (
    <div className="connections-card connections-card--wide">
      <span className="connections-card__icon">💌</span>
      <h3 className="connections-card__title">Bacheca dei sorrisi</h3>
      <p className="connections-card__desc">Post-it felici, per augurarsi buongiorno o dire una sciocchezza carina.</p>

      <div className="postit-form">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Scrivi un pensiero carino..."
          rows={2}
        />
        <SquishyButton variant="gold" onClick={addPostit} disabled={!draft.trim()}>
          Appendi il post-it
        </SquishyButton>
      </div>

      <div className="postit-board">
        {postits.map((p) => (
          <motion.div
            key={p.id}
            className={`postit postit--${p.color}`}
            style={{ rotate: `${rotationFor(p.id)}deg` }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="postit__text">{p.text}</p>
            <span className="postit__author">— {p.author}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
