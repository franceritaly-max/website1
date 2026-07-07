import { motion } from "framer-motion";
import { NAMES } from "../config/appConfig";
import "../styles/welcome.css";

const ORBS = [
  { top: "10%", left: "8%", size: 140 },
  { top: "65%", left: "80%", size: 200 },
  { top: "20%", left: "75%", size: 90 },
  { top: "78%", left: "15%", size: 120 },
];

export default function WelcomeSection() {
  return (
    <section className="scroll-section welcome">
      {ORBS.map((orb, i) => (
        <span
          key={i}
          className="welcome__orb"
          style={{ top: orb.top, left: orb.left, width: orb.size, height: orb.size, animationDelay: `${i * 1.3}s` }}
        />
      ))}

      <motion.div
        className="welcome__content"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="welcome__eyebrow">La panchina dei vecchietti</p>
        <h1 className="welcome__title">Bentornata, {NAMES.her}</h1>
        <p className="welcome__subtitle">
          Il nostro angolo tranquillo. Scorri, quando vuoi: qui dentro c'è tutto quello
          che abbiamo raccolto insieme.
        </p>
      </motion.div>

      <span className="scroll-scroll-hint" aria-hidden="true">
        ↓
      </span>
    </section>
  );
}
