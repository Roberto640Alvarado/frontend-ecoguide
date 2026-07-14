'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/context/LanguageContext';
import { motion } from 'framer-motion';
import {
  MessageCircle,
  Target,
  Volume2,
  ArrowRight,
} from 'lucide-react';

const translations = {
  es: {
    welcome: 'BIENVENIDO A',
    ecoguide: 'ECOGUIDE TRAINING',
    subtitle: 'Practica Inglés. Guía con Confianza.',
    description:
      'Plataforma interactiva para estudiantes de turismo que mejoren sus habilidades de comunicación en escenarios realistas.',
    startPracticing: 'Comenzar Ahora',
    ecoGreeting: 'Hola, soy Eco',
    ecoQuestion: '¿A dónde te gustaría viajar hoy?',
    howYouLearn: 'Cómo Aprendes',
    feature1Title: 'CONVERSACIONES REALES',
    feature1Desc: 'Responde preguntas y da direcciones como un verdadero guía turístico.',
    feature2Title: 'PRUEBAS INTERACTIVAS',
    feature2Desc: 'Prueba tu conocimiento sobre cada área protegida.',
    feature3Title: 'MEJORA TU PRONUNCIACIÓN',
    feature3Desc: 'Construye fluidez y confianza en inglés.',
    ctaHeading: '¿Listo para comenzar?',
    ctaSubtext: 'Únete a miles de estudiantes mejorando sus habilidades de inglés',
  },
  en: {
    welcome: 'WELCOME TO',
    ecoguide: 'ECOGUIDE TRAINING',
    subtitle: 'Practice English. Guide with Confidence.',
    description:
      'Interactive platform designed for tourism students to improve communication skills through realistic scenarios.',
    startPracticing: 'Start Now',
    ecoGreeting: 'Hi, I\'m Eco',
    ecoQuestion: 'Where would you like to travel today?',
    howYouLearn: 'How You Learn',
    feature1Title: 'REAL CONVERSATIONS',
    feature1Desc: 'Answer questions and give directions like a real tour guide.',
    feature2Title: 'INTERACTIVE QUIZZES',
    feature2Desc: 'Test your knowledge about each protected area.',
    feature3Title: 'IMPROVE YOUR SPEAKING',
    feature3Desc: 'Build fluency and confidence in English.',
    ctaHeading: 'Ready to start learning?',
    ctaSubtext: 'Join thousands of students improving their English skills',
  },
};

// Animated Background with Blur Effect
const AnimatedBackground = () => (
  <div className="absolute inset-0 overflow-hidden -z-10">
    <motion.div
      className="absolute inset-0 bg-gradient-to-br from-azure-50/80 via-cream/60 to-leaf-50/80 backdrop-blur-3xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    />
    <svg
      className="w-full h-full opacity-50"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5d9f77" />
          <stop offset="50%" stopColor="#62ba3e" />
          <stop offset="100%" stopColor="#4e8564" />
        </linearGradient>
        <filter id="blur">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
        </filter>
        <style>{`
          @keyframes float1 {
            0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.08; }
            50% { transform: translateY(-30px) translateX(20px); opacity: 0.12; }
          }
          @keyframes float2 {
            0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.06; }
            50% { transform: translateY(25px) translateX(-25px); opacity: 0.1; }
          }
          .float1 { animation: float1 12s ease-in-out infinite; }
          .float2 { animation: float2 15s ease-in-out infinite; }
        `}</style>
      </defs>

      <circle cx="150" cy="100" r="100" fill="url(#bgGradient)" className="float1" />
      <circle cx="1050" cy="650" r="140" fill="url(#bgGradient)" className="float2" />
      <circle cx="600" cy="50" r="80" fill="url(#bgGradient)" className="float1" />
      <circle cx="200" cy="700" r="110" fill="url(#bgGradient)" className="float2" />
      <circle cx="950" cy="150" r="90" fill="url(#bgGradient)" className="float1" />
    </svg>
  </div>
);

// Feature Card Component
const FeatureCard = ({
  icon: Icon,
  title,
  description,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    whileHover={{ y: -12, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)' }}
    className="group relative p-6 sm:p-8 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/20 shadow-lg transition-all duration-300 overflow-hidden"
  >
    {/* Gradient background on hover */}
    <motion.div
      className="absolute inset-0 bg-gradient-to-br from-forest-50/50 to-leaf-50/50"
      initial={{ opacity: 0 }}
      whileHover={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{ zIndex: -1 }}
    />

    {/* Icon */}
    <motion.div
      className="mb-4 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-forest-100 to-leaf-100 text-forest-700 shadow-md"
      whileHover={{ scale: 1.15, rotate: 10 }}
      transition={{ type: 'spring', stiffness: 400, damping: 10 }}
    >
      <div className="w-6 h-6 sm:w-7 sm:h-7">{Icon}</div>
    </motion.div>

    {/* Content */}
    <h3 className="text-base sm:text-lg font-bold text-navy-900 mb-2 sm:mb-3 leading-tight">
      {title}
    </h3>
    <p className="text-sm sm:text-base text-navy-700 leading-relaxed font-medium">
      {description}
    </p>

    {/* Bottom accent line */}
    <motion.div
      className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-forest-600 to-leaf-600 rounded-tr-xl"
      initial={{ width: 0 }}
      whileHover={{ width: '100%' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    />
  </motion.div>
);

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-azure-50 via-cream to-leaf-50 overflow-hidden">
      {/* ============ ANIMATED BACKGROUND ============ */}
      <AnimatedBackground />

      {/* ============ HERO SECTION ============ */}
      <section className="relative min-h-screen flex items-center pb-12 sm:pb-16 md:pb-0 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center min-h-screen lg:min-h-auto py-12 lg:py-0">
            {/* LEFT: Content */}
            <motion.div
              className="space-y-6 sm:space-y-8 max-w-2xl"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Headline */}
              <motion.div variants={itemVariants} className="space-y-2 sm:space-y-3">
                <motion.p 
                  className="text-xs sm:text-sm font-bold text-forest-700 uppercase tracking-widest"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {t.welcome}
                </motion.p>
                <motion.h1 
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight text-navy-900"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {t.ecoguide}
                </motion.h1>
              </motion.div>

              {/* Subtitle */}
              <motion.h2
                variants={itemVariants}
                className="text-xl sm:text-2xl md:text-3xl font-bold text-navy-800 leading-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {t.subtitle}
              </motion.h2>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="text-base sm:text-lg text-navy-700 leading-relaxed max-w-xl font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {t.description}
              </motion.p>

              {/* CTA Button */}
              <motion.div variants={itemVariants}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <Link
                    href="/practice"
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-forest-600 to-leaf-600 text-cream font-bold rounded-xl shadow-xl text-sm sm:text-base w-fit overflow-hidden group relative hover:shadow-2xl transition-all"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-forest-700 to-leaf-700"
                      initial={{ x: '100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ zIndex: -1 }}
                    />

                    <span className="relative flex items-center gap-2 sm:gap-3">
                      {t.startPracticing}
                      <motion.div
                        whileHover={{ x: 4 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                      >
                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </motion.div>
                    </span>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* RIGHT: Avatar + Message - Only Desktop */}
            <motion.div
              className="hidden lg:flex flex-col items-center justify-center gap-0 relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {/* Message Bubble */}
              <motion.div
                className="relative z-20 mb-0 max-w-sm w-full"
                initial={{ opacity: 0, y: -30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <motion.div 
                  className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border-2 border-navy-900/10"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <motion.p
                    className="text-navy-900 font-bold text-base mb-1 leading-tight"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    {t.ecoGreeting}
                  </motion.p>
                  <motion.p
                    className="text-navy-700 text-base leading-relaxed font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    {t.ecoQuestion}
                  </motion.p>
                </motion.div>
                <motion.div 
                  className="absolute -bottom-3 left-8 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white"
                  style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.12))' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                />
              </motion.div>

              {/* Avatar */}
              <motion.div
                className="relative w-full max-w-md pt-4"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <motion.div
                  className="absolute -inset-8 bg-gradient-to-br from-forest-600/10 to-leaf-600/10 rounded-full blur-3xl"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 4.5, repeat: Infinity }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <Image
                    src="/eco-avatar.png"
                    alt="Eco - Tour Guide"
                    width={350}
                    height={450}
                    className="relative object-contain drop-shadow-2xl"
                    priority
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ FEATURES SECTION ============ */}
      <motion.section
        className="relative py-16 sm:py-20 md:py-28 bg-gradient-to-b from-cream/50 via-transparent to-cream/50 border-y border-navy-200/30 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            className="text-center mb-12 sm:mb-16 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-3xl sm:text-4xl md:text-5xl font-black text-navy-900 mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              {t.howYouLearn}
            </motion.h2>
            <motion.div
              className="w-16 sm:w-20 h-1.5 bg-gradient-to-r from-forest-600 via-leaf-600 to-forest-600 mx-auto rounded-full shadow-lg"
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: 80, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            />
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <FeatureCard
              icon={<MessageCircle className="w-full h-full" />}
              title={t.feature1Title}
              description={t.feature1Desc}
              delay={0}
            />

            <FeatureCard
              icon={<Target className="w-full h-full" />}
              title={t.feature2Title}
              description={t.feature2Desc}
              delay={0.15}
            />

            <FeatureCard
              icon={<Volume2 className="w-full h-full" />}
              title={t.feature3Title}
              description={t.feature3Desc}
              delay={0.3}
            />
          </div>
        </div>
      </motion.section>

      {/* ============ FINAL CTA SECTION ============ */}
      <motion.section
        className="relative py-16 sm:py-20 md:py-28 bg-gradient-to-r from-forest-600 via-forest-500 to-azure-700 text-cream overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {/* Animated background overlay */}
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          }}
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {t.ctaHeading}
          </motion.h2>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-leaf-50 font-medium max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            {t.ctaSubtext}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 py-4 sm:py-5 bg-cream hover:bg-leaf-50 text-forest-700 font-black rounded-xl shadow-2xl text-base sm:text-lg transition-all overflow-hidden group relative"
              >
                <motion.div
                  className="absolute inset-0 bg-leaf-50"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ zIndex: -1 }}
                />

                <span className="relative flex items-center gap-2 sm:gap-3">
                  {t.ctaHeading.includes('?') ? t.ctaSubtext.split(' ')[0] : language === 'es' ? 'Comenzar Ahora' : 'Start Now'}
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </motion.div>
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}