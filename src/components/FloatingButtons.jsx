import React from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

const FloatingButtons = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 flex flex-col items-end gap-3 z-50">

      {/* THEME BUTTON (Hidden on mobile) */}
      <motion.button
        onClick={toggleTheme}
        className="hidden sm:flex w-14 h-14 bg-white dark:bg-secondary text-secondary dark:text-white rounded-full items-center justify-center shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 relative group border border-secondary/10 dark:border-white/10"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
      >
        {theme === "dark" ? (
          <Sun className="w-6 h-6 text-yellow-500" />
        ) : (
          <Moon className="w-6 h-6 text-blue-600" />
        )}

        {/* Tooltip */}
        <span className="absolute right-16 md:right-20 bg-white dark:bg-secondary text-secondary dark:text-white px-3 py-1 rounded shadow-md text-xs sm:text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-secondary/10 dark:border-white/10">
          {theme === "dark"
            ? "Switch to Light Mode"
            : "Switch to Dark Mode"}
        </span>
      </motion.button>

      {/* WHATSAPP BUTTON */}
      <motion.a
        href="https://wa.me/919876543210?text=Hi%20TECHNO%20WIN,%20I%20am%20interested%20in%20your%20products."
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 relative group"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
      >
        <FaWhatsapp className="w-7 h-7" />

        {/* Ping Animation */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-30 animate-ping z-0"></span>

        {/* Tooltip */}
        <span className="hidden sm:block absolute right-16 md:right-20 bg-white text-secondary px-3 py-1 rounded shadow-md text-xs sm:text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat on WhatsApp
        </span>
      </motion.a>
    </div>
  );
};

export default FloatingButtons;
