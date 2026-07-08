import { motion, useReducedMotion } from "framer-motion";

const OUTER_ANGLES = Array.from({ length: 8 }, (_, i) => i * 45);
const INNER_ANGLES = Array.from({ length: 5 }, (_, i) => i * 72 + 20);

const PALETTE = {
  pink: { outer: "var(--petal-pink)", inner: "var(--petal-pink-deep)" },
  gold: { outer: "var(--star-gold)", inner: "var(--flower-center)" },
  peach: { outer: "var(--sunset-peach)", inner: "var(--sunset-coral)" },
  blue: { outer: "var(--pastel-blue)", inner: "#7fa8e0" },
  coral: { outer: "var(--sunset-coral)", inner: "var(--dusk-pink)" },
};

const outerVariants = {
  closed: { scale: 0.3, opacity: 0.75 },
  open: (i) => ({
    scale: 1,
    opacity: 1,
    transition: { delay: i * 0.05, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const innerVariants = {
  closed: { scale: 0.2, opacity: 0.65 },
  open: (i) => ({
    scale: 1,
    opacity: 1,
    transition: { delay: 0.3 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

// Un fiore molto più botanico del vecchio FlowerBud: due strati di
// petali sfalsati (un ottagono esterno + un pentagono interno) e un
// centro con dettagli radiali, per sembrare un vero fiore essiccato.
export default function GardenFlower({ open = true, color = "pink", sway = true, size = 170 }) {
  const reduced = useReducedMotion();
  const palette = PALETTE[color] ?? PALETTE.pink;

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={{ overflow: "visible" }}
      animate={sway && open && !reduced ? { rotate: [-2.5, 2.5, -2.5] } : { rotate: 0 }}
      transition={sway ? { duration: 6, repeat: Infinity, ease: "easeInOut" } : undefined}
      role="img"
      aria-label={open ? "Fiore sbocciato" : "Bocciolo"}
    >
      <g transform="translate(100 100)">
        {OUTER_ANGLES.map((angle, i) => (
          <motion.path
            key={`o-${angle}`}
            d="M0,0 C -18,-30 -14,-64 0,-80 C 14,-64 18,-30 0,0 Z"
            fill={palette.outer}
            custom={i}
            variants={outerVariants}
            initial="closed"
            animate={open ? "open" : "closed"}
            style={{ transformOrigin: "0px 0px", rotate: angle }}
          />
        ))}
        {INNER_ANGLES.map((angle, i) => (
          <motion.path
            key={`i-${angle}`}
            d="M0,0 C -10,-18 -8,-42 0,-54 C 8,-42 10,-18 0,0 Z"
            fill={palette.inner}
            custom={i}
            variants={innerVariants}
            initial="closed"
            animate={open ? "open" : "closed"}
            style={{ transformOrigin: "0px 0px", rotate: angle }}
          />
        ))}
        <motion.circle
          r="16"
          fill="var(--flower-center)"
          initial={{ scale: 0.4 }}
          animate={{ scale: open ? 1 : 0.4 }}
          transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
        {Array.from({ length: 10 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            y1="0"
            x2="0"
            y2="-8"
            stroke="#b8862a"
            strokeWidth="1.5"
            opacity="0.5"
            transform={`rotate(${i * 36})`}
          />
        ))}
      </g>
    </motion.svg>
  );
}
