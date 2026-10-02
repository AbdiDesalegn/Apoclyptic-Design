'use client';

import { motion } from 'framer-motion';
import { Monitor, Sparkles } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  const isRetro = theme === 'retro';

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.94 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="theme-toggle flex items-center gap-2 px-2 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-black/10 shadow-sm cursor-pointer"
      aria-label={`Switch to ${isRetro ? 'Modern' : 'Retro'} theme`}
      title={`Switch to ${isRetro ? 'Modern' : 'Retro'} theme`}
    >
      <span
        className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
          isRetro
            ? 'bg-gradient-to-br from-[#000080] to-[#1084d0] text-white'
            : 'bg-gradient-to-br from-orange-500 to-red-500 text-white'
        }`}
      >
        {isRetro ? (
          <Monitor className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        ) : (
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        )}
      </span>
      <span className="text-xs font-bold text-black pr-1 hidden sm:block min-w-[64px]">
        {isRetro ? 'RETRO' : 'MODERN'}
      </span>
    </motion.button>
  );
};

export default ThemeToggle;
