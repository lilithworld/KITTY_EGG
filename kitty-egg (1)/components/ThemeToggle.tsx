
import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  isDark: boolean;
  onToggle: () => void;
}

const ThemeToggle: React.FC<Props> = ({ isDark, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="relative w-16 h-9 rounded-full bg-white dark:bg-zinc-900 p-1 flex items-center transition-all shadow-xl border-2 border-yellow-100 dark:border-zinc-800"
    >
      <motion.div
        animate={{ x: isDark ? 28 : 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="w-7 h-7 rounded-full bg-yellow-400 dark:bg-orange-600 shadow-md flex items-center justify-center"
      >
        {isDark ? (
          <Moon size={14} className="text-white" fill="currentColor" />
        ) : (
          <Sun size={14} className="text-white" fill="currentColor" />
        )}
      </motion.div>
    </button>
  );
};

export default ThemeToggle;
