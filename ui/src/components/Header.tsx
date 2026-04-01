import { Scale } from "lucide-react";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center gap-3"
    >
      <div className="flex items-center gap-2.5">
        <Scale className="w-6 h-6 text-ink-300" />
        <h1 className="font-display text-2xl font-bold text-ink-100 tracking-tight">
          Legal Discovery
        </h1>
      </div>
    </motion.div>
  );
}
