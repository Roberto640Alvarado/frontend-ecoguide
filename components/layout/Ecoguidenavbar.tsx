'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Menu, X, LogIn, UserPlus } from 'lucide-react';

const translations = {
  es: {
    login: 'Iniciar Sesión',
    register: 'Registrarse',
  },
  en: {
    login: 'Log In',
    register: 'Sign Up',
  },
};

export function EcoGuideNavbar() {
  const { language, toggleLanguage } = useLanguage();
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = translations[language];

  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const closeLanguageMenu = () => setIsLanguageOpen(false);

  const languageVariants = {
    hidden: { opacity: 0, y: -10, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -10, scale: 0.95 },
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: 'auto' },
    exit: { opacity: 0, height: 0 },
  };

  return (
    <motion.nav 
      className="sticky top-0 z-50 bg-cream border-b border-navy-200 shadow-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-2 md:py-3">

          {/* Logo y Texto */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-3 flex-shrink-0 group"
            >
              <div className="relative w-10 h-10 md:w-12 md:h-12 flex-shrink-0">
                <Image
                  src="/logo.png"
                  alt="EcoGuide"
                  fill
                  className="object-contain group-hover:opacity-80 transition-opacity"
                  priority
                />
              </div>

              <div className="hidden sm:flex flex-col">
                <div className="flex items-baseline gap-1">
                  <motion.span 
                    className="text-lg md:text-2xl font-bold text-forest-700"
                    animate={{ letterSpacing: 0 }}
                  >
                    Eco
                  </motion.span>
                  <motion.span 
                    className="text-lg md:text-2xl font-bold text-azure-700"
                    animate={{ letterSpacing: 0 }}
                  >
                    Guide
                  </motion.span>
                </div>
                <motion.span 
                  className="text-xs md:text-xs text-navy-500 font-semibold uppercase tracking-widest"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Training
                </motion.span>
              </div>
            </Link>
          </motion.div>

          {/* Controles */}
          <div className="flex items-center gap-1 sm:gap-2 md:gap-3">

            {/* Idioma */}
            <div className="relative">
              <motion.button
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                whileHover={{ backgroundColor: 'rgba(0,0,0,0.05)' }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1.5 px-2 sm:px-3 md:px-4 py-2 rounded-lg text-sm font-medium text-navy-700 transition-all duration-200 border border-transparent hover:border-navy-300"
                aria-label="Cambiar idioma"
              >
                <Globe className="w-4 h-4 md:w-5 md:h-5 text-forest-600" />
                <span className="font-semibold hidden sm:inline text-xs md:text-sm">{language.toUpperCase()}</span>
              </motion.button>

              <AnimatePresence>
                {isLanguageOpen && (
                  <motion.div
                    variants={languageVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-navy-200 overflow-hidden z-10"
                  >
                    <motion.button
                      onClick={() => {
                        toggleLanguage();
                        closeLanguageMenu();
                      }}
                      whileHover={{ backgroundColor: 'rgba(98, 186, 62, 0.1)' }}
                      className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors flex items-center gap-3 ${
                        language === 'es'
                          ? 'bg-leaf-50 text-forest-900 font-bold'
                          : 'text-navy-700 hover:bg-navy-50'
                      }`}
                    >
                      <span className="text-lg">🇪🇸</span>
                      <span>Español</span>
                      {language === 'es' && (
                        <motion.div
                          className="ml-auto w-2 h-2 rounded-full bg-forest-600"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                        />
                      )}
                    </motion.button>
                    <motion.button
                      onClick={() => {
                        toggleLanguage();
                        closeLanguageMenu();
                      }}
                      whileHover={{ backgroundColor: 'rgba(98, 186, 62, 0.1)' }}
                      className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors flex items-center gap-3 border-t border-navy-200 ${
                        language === 'en'
                          ? 'bg-leaf-50 text-forest-900 font-bold'
                          : 'text-navy-700 hover:bg-navy-50'
                      }`}
                    >
                      <span className="text-lg">🇬🇧</span>
                      <span>English</span>
                      {language === 'en' && (
                        <motion.div
                          className="ml-auto w-2 h-2 rounded-full bg-forest-600"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                        />
                      )}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Divisor */}
            <motion.div 
              className="hidden md:block w-px h-6 bg-navy-200"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.3 }}
            />

            {/* Login */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/login"
                className="hidden sm:flex items-center justify-center gap-2 px-3 md:px-4 py-2 text-xs md:text-sm font-medium text-navy-700 rounded-lg border border-navy-300 hover:bg-navy-50 hover:border-navy-400 transition-all duration-200"
              >
                <LogIn className="w-4 h-4 md:w-5 md:h-5" />
                <span className="hidden md:inline">{t.login}</span>
              </Link>
            </motion.div>

            {/* Register - Primary CTA */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              <Link
                href="/register"
                className="flex items-center justify-center gap-2 px-3 sm:px-4 md:px-5 py-2 md:py-2.5 text-xs sm:text-sm md:text-base font-bold text-cream bg-gradient-to-r from-forest-600 to-leaf-600 hover:from-forest-700 hover:to-leaf-700 rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
              >
                <UserPlus className="w-4 h-4 md:w-5 md:h-5" />
                <span className="hidden sm:inline">{t.register}</span>
                <span className="sm:hidden text-xs font-bold">Join</span>
              </Link>
            </motion.div>

            {/* Menu Móvil */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileHover={{ backgroundColor: 'rgba(0,0,0,0.05)' }}
              whileTap={{ scale: 0.95 }}
              className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-navy-600 transition-colors"
              aria-label="Menu"
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="sm:hidden border-t border-navy-200 overflow-hidden"
            >
              <motion.div
                className="flex flex-col gap-2 py-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <motion.div
                  whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
                >
                  <Link
                    href="/login"
                    onClick={closeMobileMenu}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-medium text-navy-700 rounded-lg border border-navy-300 hover:bg-navy-50 transition-all duration-200"
                  >
                    <LogIn className="w-5 h-5" />
                    {t.login}
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}