import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${isScrolled ? 'bg-white/90 dark:bg-[#050505]/90 backdrop-blur-xl border-b border-secondary/5 dark:border-white/5 py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <a href="#home" className="relative group">
            <span className="text-2xl font-extrabold tracking-[0.2em] text-secondary dark:text-white">
              TECHNO<span className="text-primary group-hover:text-secondary dark:group-hover:text-white transition-colors duration-500">WIN</span>
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.slice(1).map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-bold tracking-widest uppercase text-gray-600 dark:text-gray-400 hover:text-secondary dark:hover:text-white transition-colors relative group">
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-secondary/5 dark:hover:bg-white/5 transition-colors text-secondary dark:text-white"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

          {/* CTA */}
            <div className="hidden md:block">
              <a href="#contact" className="group flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-secondary dark:text-white bg-secondary/5 dark:bg-white/5 border border-secondary/10 dark:border-white/10 px-6 py-3 rounded-full hover:bg-secondary dark:hover:bg-white hover:text-white dark:hover:text-[#050505] transition-all duration-500">
                Inquire
                <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-500" />
              </a>
            </div>

          {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-4">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-secondary dark:text-white hover:text-primary focus:outline-none transition-colors"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
            </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-[#050505] absolute top-full left-0 w-full overflow-hidden border-t border-secondary/5 dark:border-white/5"
          >
            <div className="flex flex-col items-center justify-center h-full space-y-8 pb-20">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-bold tracking-widest uppercase text-gray-600 dark:text-gray-400 hover:text-secondary dark:hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xl font-bold tracking-widest uppercase text-primary mt-8"
              >
                Start Project
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
