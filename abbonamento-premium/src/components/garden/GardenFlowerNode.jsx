import { motion } from "framer-motion";
import GardenFlower from "./GardenFlower";

// Il fiore siede direttamente sulla vite, come un vero rampicante: la
// posizione (in left/top, mai transform) è condivisa con il path SVG,
// così non possono disallinearsi. Il transform resta libero per
// l'animazione di comparsa e per l'oscillazione interna del fiore.
export default function GardenFlowerNode({ x, y, color, dormant, size, delay = 0 }) {
  return (
    <motion.div
      className={`garden-flower-node ${dormant ? "is-dormant" : ""}`}
      style={{
        left: `calc(${x}% - ${size / 2}px)`,
        top: y - size / 2,
        width: size,
        height: size,
      }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <GardenFlower open={!dormant} color={color} sway={!dormant} size={size} />
    </motion.div>
  );
}
