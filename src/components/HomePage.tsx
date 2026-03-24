import { motion } from 'motion/react';
import { Sun, Moon, Globe } from 'lucide-react';
import { soundManager } from '../utils/sounds';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

export function HomePage() {
  const { isDark, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

  const handleThemeToggle = () => {
    soundManager.playToggle();
    toggleTheme();
  };

  const handleLanguageToggle = () => {
    soundManager.playToggle();
    toggleLanguage();
  };

  const textColor = isDark ? 'text-white/90' : 'text-[#5a3a4d]';
  const textColorMuted = isDark ? 'text-white/70' : 'text-[#5a3a4d]/80';
  const cardBg = isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.5)';
  const cardShadow = isDark ? '0 4px 20px rgba(0, 0, 0, 0.3)' : '0 4px 20px rgba(224, 120, 86, 0.15)';

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="fixed top-8 left-8 z-20 flex flex-col gap-4"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="rounded-2xl p-4 backdrop-blur-md"
          style={{
            background: cardBg,
            boxShadow: cardShadow,
          }}
        >
          <div className="flex items-center gap-3">
            <Sun size={18} className={isDark ? 'text-yellow-300' : 'text-[#e07856]'} />
            <button
              onClick={handleThemeToggle}
              className="relative w-12 h-6 rounded-full transition-all"
              style={{
                background: isDark
                  ? 'linear-gradient(135deg, #4A5568, #2D3047)'
                  : 'linear-gradient(135deg, #ffa384, #e07856)',
              }}
            >
              <motion.div
                className="absolute top-1 w-4 h-4 rounded-full bg-white"
                animate={{
                  x: isDark ? 26 : 2,
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
            <Moon size={18} className={isDark ? 'text-indigo-300' : 'text-[#5a3a4d]'} />
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="rounded-2xl p-4 backdrop-blur-md"
          style={{
            background: cardBg,
            boxShadow: cardShadow,
          }}
        >
          <div className="flex items-center gap-3">
            <span className={`text-sm font-medium ${language === 'en' ? (isDark ? 'text-blue-300' : 'text-[#e07856]') : textColorMuted}`}>
              EN
            </span>
            <button
              onClick={handleLanguageToggle}
              className="relative w-12 h-6 rounded-full transition-all"
              style={{
                background: language === 'fr'
                  ? isDark ? 'linear-gradient(135deg, #6B7C93, #4A5568)' : 'linear-gradient(135deg, #a78295, #d4a5b4)'
                  : isDark ? 'linear-gradient(135deg, #4A5568, #6B7C93)' : 'linear-gradient(135deg, #7b9eb8, #b8c5d6)',
              }}
            >
              <motion.div
                className="absolute top-1 w-4 h-4 rounded-full bg-white flex items-center justify-center"
                animate={{
                  x: language === 'fr' ? 26 : 2,
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              >
                <Globe size={10} className={isDark ? 'text-indigo-400' : 'text-[#5a3a4d]'} />
              </motion.div>
            </button>
            <span className={`text-sm font-medium ${language === 'fr' ? (isDark ? 'text-purple-300' : 'text-[#a78295]') : textColorMuted}`}>
              FR
            </span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="max-w-3xl text-center relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h1
            className="mb-6 font-bold"
            style={{
              fontSize: '3.5rem',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              background: isDark
                ? 'linear-gradient(135deg, #8896AB 0%, #A0AEC0 50%, #CBD5E0 100%)'
                : 'linear-gradient(135deg, #e07856 0%, #a78295 50%, #7b9eb8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
              WebkitFontSmoothing: 'antialiased',
              MozOsxFontSmoothing: 'grayscale',
            }}
          >
            {t.home.title}
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className={`max-w-2xl mx-auto ${textColorMuted}`}
          style={{ fontSize: '1.25rem', lineHeight: '1.8' }}
        >
          {t.home.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-12 flex justify-center gap-3"
        >
          <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-[#6B7C93]' : 'bg-[#e07856]'}`} />
          <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-[#8896AB]' : 'bg-[#d4a5b4]'}`} />
          <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-[#A0AEC0]' : 'bg-[#7b9eb8]'}`} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className={`mt-8 text-xs ${textColorMuted} max-w-md mx-auto italic`}
        >
          {t.home.navbarHint}
        </motion.p>
      </motion.div>
    </div>
  );
}
