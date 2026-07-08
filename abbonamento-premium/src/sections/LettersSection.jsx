import { motion } from "framer-motion";
import LetterCard from "../components/letters/LetterCard";
import { useMilestones } from "../hooks/useMilestones";
import "../styles/letters.css";

export default function LettersSection() {
  const { milestones, setReaction } = useMilestones();

  return (
    <section className="letters">
      <motion.p
        className="letters__whisper"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        Per te, un mese alla volta.
      </motion.p>

      <div className="letters__list">
        {milestones.map((m, i) => (
          <LetterCard
            key={m.id}
            milestone={m}
            onSetReaction={setReaction}
            delay={Math.min(i * 0.08, 0.4)}
          />
        ))}
      </div>
    </section>
  );
}
