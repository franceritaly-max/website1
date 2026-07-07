import { motion } from "framer-motion";
import "../styles/squishy-button.css";

// Bottone "gommoso": si schiaccia leggermente al tocco, per far sentire
// ogni interazione come una piccola coccola invece di un semplice click.
export default function SquishyButton({ children, className = "", variant = "sunset", ...props }) {
  return (
    <motion.button
      className={`squishy-btn squishy-btn--${variant} ${className}`.trim()}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 400, damping: 18 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
