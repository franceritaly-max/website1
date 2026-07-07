import { motion } from "framer-motion";
import FlowerBud from "./FlowerBud";

function formatMonthYear(iso) {
  const d = new Date(iso);
  const label = new Intl.DateTimeFormat("it-IT", { month: "long", year: "numeric" }).format(d);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function daysUntil(iso) {
  const target = new Date(iso);
  const today = new Date();
  const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  return Math.max(diff, 0);
}

export default function GardenTimeline({ milestones, onOpen }) {
  return (
    <ol className="garden-timeline">
      {milestones.map((m, i) => (
        <motion.li
          key={m.id}
          className="garden-timeline__item"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.4), ease: [0.22, 1, 0.36, 1] }}
        >
          {i > 0 && <span className="garden-timeline__vine" aria-hidden="true" />}
          <button
            type="button"
            className={`garden-timeline__node ${m.unlocked ? "" : "is-dormant"}`}
            onClick={() => m.unlocked && onOpen(m)}
            disabled={!m.unlocked}
          >
            <FlowerBud open={false} dormant={!m.unlocked} />
            {m.reply && <span className="garden-timeline__reply-dot" title="Hai lasciato un sorriso" />}
          </button>
          <div className="garden-timeline__label">
            <span className="garden-timeline__date">{formatMonthYear(m.date)}</span>
            <span className="garden-timeline__status">
              {m.unlocked ? m.title : `Sboccia tra ${daysUntil(m.date)} giorni`}
            </span>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
