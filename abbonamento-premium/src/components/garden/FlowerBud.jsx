import { motion } from "framer-motion";

const PETAL_ANGLES = [0, 72, 144, 216, 288];

const petalVariants = {
  closed: { scaleY: 0.25, scaleX: 0.4, opacity: 0.85 },
  open: (i) => ({
    scaleY: 1,
    scaleX: 1,
    opacity: 1,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const centerVariants = {
  closed: { scale: 0.6 },
  open: { scale: 1, transition: { delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

/**
 * Fiore SVG che sboccia dolcemente. `open` controlla lo stato:
 * false = bocciolo chiuso, true = sbocciato (petali distesi).
 */
export default function FlowerBud({ open = false, size = 56, dormant = false, color = "petal" }) {
  const petalFill = color === "gold" ? "var(--star-gold)" : "var(--petal-pink)";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={open ? "Fiore sbocciato" : "Bocciolo chiuso"}
      style={{ opacity: dormant ? 0.4 : 1 }}
    >
      <g transform="translate(50 50)">
        {PETAL_ANGLES.map((angle, i) => (
          <motion.ellipse
            key={angle}
            cx="0"
            cy="-22"
            rx="12"
            ry="22"
            fill={petalFill}
            custom={i}
            variants={petalVariants}
            animate={open ? "open" : "closed"}
            initial="closed"
            style={{ transformOrigin: "0px 22px", rotate: angle }}
          />
        ))}
        <motion.circle
          r="12"
          fill="var(--star-gold)"
          variants={centerVariants}
          animate={open ? "open" : "closed"}
          initial="closed"
        />
      </g>
    </svg>
  );
}
