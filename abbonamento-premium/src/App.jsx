import { AnimatePresence, motion } from "framer-motion";
import CheckpointSection from "./sections/CheckpointSection";
import LettersSection from "./sections/LettersSection";
import GardenSection from "./sections/GardenSection";
import { useSessionStorage } from "./hooks/useSessionStorage";
import { SESSION_STORAGE_KEY } from "./config/appConfig";
import "./styles/scroll-experience.css";

function App() {
  const [unlocked, setUnlocked] = useSessionStorage(SESSION_STORAGE_KEY, false);

  return (
    <AnimatePresence mode="wait">
      {!unlocked ? (
        <motion.div key="checkpoint" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
          <CheckpointSection onUnlock={() => setUnlocked(true)} />
        </motion.div>
      ) : (
        <motion.main
          key="experience"
          className="scroll-experience"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <LettersSection />
          <GardenSection />
        </motion.main>
      )}
    </AnimatePresence>
  );
}

export default App;
