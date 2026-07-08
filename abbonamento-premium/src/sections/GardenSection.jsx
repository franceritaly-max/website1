import { motion } from "framer-motion";
import GardenScene from "../components/garden/GardenScene";
import { useMilestones } from "../hooks/useMilestones";
import "../styles/garden.css";

export default function GardenSection() {
  const { milestones } = useMilestones();

  return (
    <section className="garden-section">
      <motion.p
        className="garden-section__whisper"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        ...e adesso, un passo nella sala dei fiori.
      </motion.p>

      <GardenScene milestones={milestones} />
    </section>
  );
}
