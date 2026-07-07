import { useState } from "react";
import { motion } from "framer-motion";
import { TELESCOPE_PIN } from "../../config/appConfig";
import "./pinpad.css";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "🔭"];

export default function PinPad({ onSuccess }) {
  const [digits, setDigits] = useState("");
  const [shake, setShake] = useState(false);

  function handleKey(key) {
    if (key === "⌫") {
      setDigits((d) => d.slice(0, -1));
      return;
    }
    if (key === "🔭") {
      submit();
      return;
    }
    if (digits.length >= TELESCOPE_PIN.length) return;
    const next = digits + key;
    setDigits(next);
    if (next.length === TELESCOPE_PIN.length) {
      submit(next);
    }
  }

  function submit(value = digits) {
    if (value === TELESCOPE_PIN) {
      onSuccess();
    } else if (value.length > 0) {
      setShake(true);
      setTimeout(() => {
        setShake(false);
        setDigits("");
      }, 420);
    }
  }

  return (
    <div className="pinpad">
      <motion.div
        className="pinpad__dots"
        animate={shake ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        aria-live="polite"
      >
        {Array.from({ length: TELESCOPE_PIN.length }).map((_, i) => (
          <span key={i} className={`pinpad__dot ${i < digits.length ? "is-filled" : ""}`} />
        ))}
      </motion.div>

      <div className="pinpad__grid">
        {KEYS.map((key) => (
          <motion.button
            key={key}
            type="button"
            className="pinpad__key"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => handleKey(key)}
            aria-label={key === "⌫" ? "Cancella" : key === "🔭" ? "Conferma" : key}
          >
            {key}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
