import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import GardenTimeline from "../components/garden/GardenTimeline";
import LetterFocusModal from "../components/garden/LetterFocusModal";
import { useMilestones } from "../hooks/useMilestones";
import { RELATIONSHIP_START_DATE } from "../config/appConfig";
import "./garden.css";

function daysTogether() {
  const start = new Date(RELATIONSHIP_START_DATE);
  const today = new Date();
  return Math.max(Math.floor((today - start) / (1000 * 60 * 60 * 24)), 0);
}

export default function GardenPage() {
  const { milestones, saveReply } = useMilestones();
  const [active, setActive] = useState(null);

  return (
    <div className="garden">
      <div className="garden__header">
        <p className="garden__eyebrow">Il Giardino del Tempo</p>
        <h1 className="garden__title">I nostri 21</h1>
        <p className="garden__counter">{daysTogether()} giorni insieme, un bocciolo alla volta 🌱</p>
      </div>

      <GardenTimeline milestones={milestones} onOpen={setActive} />

      <Link to="/hub" className="garden__back">
        ← Torna alla panchina
      </Link>

      <AnimatePresence>
        {active && (
          <LetterFocusModal
            milestone={active}
            onClose={() => setActive(null)}
            onSaveReply={saveReply}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
