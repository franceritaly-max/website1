import { motion } from "framer-motion";
import "../styles/glass.css";

export default function GlassCard({ children, className = "", float = false, as: As, ...props }) {
  const Component = As ?? motion.div;
  return (
    <Component
      className={`glass-card ${float ? "glass-card--float" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
