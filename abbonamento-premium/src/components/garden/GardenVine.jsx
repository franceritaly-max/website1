import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

// L'unico stelo che collega tutti i fiori: si "disegna" mentre si
// scorre, legato al progresso di scroll del contenitore del giardino
// (non alla viewport), quindi funziona a prescindere da quanto è alto.
export default function GardenVine({ containerRef, d, height }) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // "end end" invece di "end start": la vite deve poter arrivare
    // completamente disegnata anche quando il contenitore è l'ultimo
    // elemento della pagina (non c'è scroll a sufficienza perché il
    // suo bordo inferiore superi la cima del viewport).
    offset: ["start end", "end end"],
  });
  const drawn = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <svg
      className="garden-vine"
      viewBox={`0 0 100 ${height}`}
      preserveAspectRatio="none"
      width="100%"
      height={height}
      aria-hidden="true"
    >
      <motion.path
        d={d}
        fill="none"
        stroke="var(--leaf-green-deep)"
        strokeWidth="4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        style={{ pathLength: reduced ? 1 : drawn }}
      />
    </svg>
  );
}
