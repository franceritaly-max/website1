import { motion } from "framer-motion";
import MaxibonButton from "../components/connections/MaxibonButton";
import ExcuseGenerator from "../components/connections/ExcuseGenerator";
import "../styles/connections.css";

export default function ConnectionsSection() {
  return (
    <section className="scroll-section connections">
      <motion.p
        className="connections__eyebrow"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        La Scatola delle Connessioni
      </motion.p>
      <h2 className="connections__title">Giochi & inside jokes</h2>

      <div className="connections__stack">
        <MaxibonButton />
        <span className="connections__divider" aria-hidden="true" />
        <ExcuseGenerator />
      </div>

      <span className="scroll-scroll-hint" aria-hidden="true">
        ↓
      </span>
    </section>
  );
}
