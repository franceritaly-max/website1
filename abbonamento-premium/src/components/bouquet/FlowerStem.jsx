import { motion } from "framer-motion";
import FlowerBud from "./FlowerBud";

/**
 * Un singolo stelo del bouquet: si dispone a ventaglio ruotando intorno
 * alla base comune (bottom center del contenitore). Il fiore in cima
 * resta dritto contro-ruotando rispetto allo stelo.
 */
export default function FlowerStem({
  angle,
  length,
  color,
  dormant = false,
  hasReply = false,
  onClick,
  flowerSize = 52,
  delay = 0,
}) {
  return (
    <motion.button
      type="button"
      className={`flower-stem ${dormant ? "is-dormant" : ""}`}
      style={{ height: length, rotate: `${angle}deg` }}
      onClick={dormant ? undefined : onClick}
      disabled={dormant}
      initial={{ opacity: 0, scaleY: 0.6 }}
      whileInView={{ opacity: 1, scaleY: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      aria-label={dormant ? "Fiore ancora da sbocciare" : "Apri il bigliettino di questo mese"}
    >
      <svg className="flower-stem__line" width="16" height={length} viewBox={`0 0 16 ${length}`} aria-hidden="true">
        <path
          d={`M8 ${length} Q ${length > 90 ? 2 : 14} ${length * 0.45} 8 4`}
          stroke="var(--leaf-green)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse
          cx={6}
          cy={length * 0.62}
          rx="9"
          ry="4"
          fill="var(--leaf-green)"
          transform={`rotate(-35 6 ${length * 0.62})`}
        />
      </svg>
      <div className="flower-stem__head" style={{ transform: `rotate(${-angle}deg)` }}>
        <FlowerBud open={!dormant} dormant={dormant} color={color} sway={!dormant} size={flowerSize} />
        {hasReply && <span className="flower-stem__reply-dot" title="Hai lasciato un sorriso" />}
      </div>
    </motion.button>
  );
}
