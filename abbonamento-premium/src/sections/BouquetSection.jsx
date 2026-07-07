import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import BouquetScene from "../components/bouquet/BouquetScene";
import LetterFocusModal from "../components/bouquet/LetterFocusModal";
import { useMilestones } from "../hooks/useMilestones";
import "../styles/bouquet.css";

export default function BouquetSection() {
  const { milestones, saveReply } = useMilestones();
  const [active, setActive] = useState(null);

  return (
    <section className="scroll-section bouquet">
      <div className="bouquet__header">
        <p className="bouquet__eyebrow">Il Bouquet del Tempo</p>
        <h2 className="bouquet__title">Un fiore per ogni 21</h2>
        <p className="bouquet__subtitle">Tocca un fiore per leggere il bigliettino di quel mese.</p>
      </div>

      <BouquetScene milestones={milestones} onOpen={setActive} />

      <AnimatePresence>
        {active && (
          <LetterFocusModal
            milestone={active}
            onClose={() => setActive(null)}
            onSaveReply={saveReply}
          />
        )}
      </AnimatePresence>

      <span className="scroll-scroll-hint" aria-hidden="true">
        ↓
      </span>
    </section>
  );
}
