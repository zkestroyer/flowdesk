import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Moon, Sun, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <header className="h-24 sticky top-0 z-20 flex items-center justify-between px-8 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl">
      <div className="flex-1">
        {/* Search moved to Tasks page in the Bento redesign, leaving Navbar ultra-clean */}
      </div>

      <div className="flex items-center space-x-4">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-3 rounded-full bg-bento-light dark:bg-bento-dark border border-black/5 dark:border-white/5 shadow-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-primary rounded-full border-2 border-white dark:border-bento-dark"></span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setDarkMode(!darkMode)}
          className="p-3 rounded-full bg-bento-light dark:bg-bento-dark border border-black/5 dark:border-white/5 shadow-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </motion.button>
      </div>
    </header>
  );
}
