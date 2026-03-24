import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

export function LettrePage() {
  const { isDark } = useTheme();
  const { t } = useLanguage();

  const handleDoubleClick = () => {
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'Lettre_de_Motivation.pdf';
    link.click();
  };

  return (
    <div className="min-h-screen px-6 py-20 relative overflow-hidden">
      {/* Background decorative orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 right-1/4 w-[300px] h-[300px] rounded-full opacity-15 blur-3xl"
          style={{
            background: isDark
              ? 'radial-gradient(circle, #8896AB 0%, transparent 70%)'
              : 'radial-gradient(circle, #d4a5b4 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-20 left-1/4 w-[350px] h-[350px] rounded-full opacity-15 blur-3xl"
          style={{
            background: isDark
              ? 'radial-gradient(circle, #6B7A99 0%, transparent 70%)'
              : 'radial-gradient(circle, #7b9eb8 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center"
          style={{
            fontSize: '2.5rem',
            background: isDark
              ? 'linear-gradient(135deg, #8896AB 0%, #A0AEC0 100%)'
              : 'linear-gradient(135deg, #e07856 0%, #a78295 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {t.lettre.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`text-center mb-6 ${isDark ? 'text-white/70' : 'text-[#5a3a4d]/80'}`}
        >
          {t.lettre.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          onDoubleClick={handleDoubleClick}
          whileHover={{ scale: 1.02 }}
          className="rounded-3xl p-8 cursor-pointer transition-all backdrop-blur-md"
          style={{
            background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.5)',
            boxShadow: isDark
              ? '0 8px 30px rgba(0, 0, 0, 0.3)'
              : '0 8px 30px rgba(224, 120, 86, 0.2)',
          }}
        >
          <div
            className="w-full h-[420px] md:h-[560px] lg:h-[720px] rounded-2xl flex items-center justify-center border-2 border-dashed"
            style={{
              background: isDark
                ? 'linear-gradient(to bottom right, rgba(136, 150, 171, 0.2), rgba(107, 122, 153, 0.2))'
                : 'linear-gradient(to bottom right, rgba(212, 165, 180, 0.3), rgba(123, 158, 184, 0.3))',
              borderColor: isDark
                ? 'rgba(136, 150, 171, 0.3)'
                : 'rgba(167, 130, 149, 0.3)',
            }}
          >
            <div className="text-center">
              <motion.div
                whileHover={{ rotate: -5 }}
                className="w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(136, 150, 171, 0.2), rgba(107, 122, 153, 0.2))'
                    : 'linear-gradient(135deg, rgba(167, 130, 149, 0.2), rgba(123, 158, 184, 0.2))',
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12"
                  style={{ color: isDark ? '#8896AB' : '#a78295' }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </motion.div>
              <p className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'}>
                Cover Letter Document Preview
              </p>
              <p className={`mt-2 ${isDark ? 'text-white/70' : 'text-[#5a3a4d]/70'}`}>
                Double click to download
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
