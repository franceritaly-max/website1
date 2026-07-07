import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import GlassCard from "../components/GlassCard";
import { NAMES, SESSION_STORAGE_KEY } from "../config/appConfig";
import "./hub.css";

const ORBS = [
  { top: "10%", left: "8%", size: 140 },
  { top: "65%", left: "80%", size: 200 },
  { top: "20%", left: "75%", size: 90 },
  { top: "78%", left: "15%", size: 120 },
];

export default function HubPage() {
  const navigate = useNavigate();

  function relock() {
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    navigate("/");
  }

  return (
    <div className="hub">
      {ORBS.map((orb, i) => (
        <span
          key={i}
          className="hub__orb"
          style={{
            top: orb.top,
            left: orb.left,
            width: orb.size,
            height: orb.size,
            animationDelay: `${i * 1.3}s`,
          }}
        />
      ))}

      <motion.div
        className="hub__intro"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="hub__eyebrow">La panchina dei vecchietti</p>
        <h1 className="hub__title">Bentornata, {NAMES.her}</h1>
        <p className="hub__subtitle">
          Il nostro angolo tranquillo. Da qui puoi andare dove preferisci.
        </p>
      </motion.div>

      <motion.div
        className="hub__paths"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassCard as={Link} to="/giardino" className="hub__path" float>
            <span className="hub__path-icon">🌱</span>
            <span className="hub__path-title">Il Giardino del Tempo</span>
            <span className="hub__path-desc">I nostri 21, uno per uno</span>
          </GlassCard>
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassCard as={Link} to="/connessioni" className="hub__path" float>
            <span className="hub__path-icon">🍫</span>
            <span className="hub__path-title">La Scatola delle Connessioni</span>
            <span className="hub__path-desc">Giochi, scuse e sorrisi</span>
          </GlassCard>
        </motion.div>
      </motion.div>

      <button type="button" className="hub__lock" onClick={relock}>
        Richiudi il diario
      </button>
    </div>
  );
}
