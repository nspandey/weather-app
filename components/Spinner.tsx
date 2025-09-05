// components/Spinner.tsx
import { motion } from 'framer-motion';

export default function Spinner() {
  return (
    <div className="flex justify-center items-center">
      <motion.div
        className="relative w-20 h-20"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
      >
        {/* Outer pulsating ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-dashed border-white"
          initial={{ scale: 0.8, opacity: 0.7 }}
          animate={{ scale: [0.8, 1, 0.8], opacity: [0.7, 1, 0.7] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        />
        {/* Inner pulsating ring (offset in time for a layered effect) */}
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-dashed border-gray-300"
          initial={{ scale: 1.2, opacity: 0.5 }}
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut", delay: 0.75 }}
        />
      </motion.div>
    </div>
  );
}
