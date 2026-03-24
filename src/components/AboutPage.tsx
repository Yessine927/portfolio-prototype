import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import profileImage from '../assets/profile.jpg';

export function AboutPage() {
  const { isDark } = useTheme();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background decorative orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 right-20 w-[300px] h-[300px] rounded-full blur-3xl"
          style={{
            background: isDark
              ? 'radial-gradient(circle, #8896AB 0%, transparent 70%)'
              : 'radial-gradient(circle, #e07856 0%, transparent 70%)',
            opacity: isDark ? 0.15 : 0.2,
          }}
        />
        <div
          className="absolute bottom-20 left-20 w-[350px] h-[350px] rounded-full blur-3xl"
          style={{
            background: isDark
              ? 'radial-gradient(circle, #6B7280 0%, transparent 70%)'
              : 'radial-gradient(circle, #a78295 0%, transparent 70%)',
            opacity: isDark ? 0.15 : 0.2,
          }}
        />
      </div>

      <div className="max-w-6xl w-full relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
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
          {t.about.title}
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <div
              className="rounded-2xl p-6 backdrop-blur-sm"
              style={{
                background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.4)',
                boxShadow: isDark
                  ? '0 4px 20px rgba(0, 0, 0, 0.3)'
                  : '0 4px 20px rgba(224, 120, 86, 0.1)',
              }}
            >
              <p className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'} style={{ lineHeight: '1.8' }}>
                {t.about.intro}
              </p>
            </div>

            <div
              className="rounded-2xl p-6 backdrop-blur-sm"
              style={{
                background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.4)',
                boxShadow: isDark
                  ? '0 4px 20px rgba(0, 0, 0, 0.3)'
                  : '0 4px 20px rgba(167, 130, 149, 0.1)',
              }}
            >
              <p className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'} style={{ lineHeight: '1.8' }}>
                {t.about.journey}
              </p>
            </div>

            <div
              className="rounded-2xl p-6 backdrop-blur-sm"
              style={{
                background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.4)',
                boxShadow: isDark
                  ? '0 4px 20px rgba(0, 0, 0, 0.3)'
                  : '0 4px 20px rgba(123, 158, 184, 0.1)',
              }}
            >
              <p className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'} style={{ lineHeight: '1.8' }}>
                {t.about.beyond}
              </p>
            </div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-sm h-[500px]">
              {/* Gradient border */}
              <div
                className="absolute inset-0 rounded-3xl p-[2px]"
                style={{
                  background: isDark
                    ? 'linear-gradient(135deg, #8896AB, #6B7280, #4B5563)'
                    : 'linear-gradient(135deg, #e07856, #a78295, #7b9eb8)',
                }}
              >
                <div className={`absolute inset-[2px] rounded-3xl ${isDark ? 'bg-[#1a1b26]' : 'bg-white'}`} />
              </div>

              {/* Image container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden">
                <ImageWithFallback
                  src={profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover object-bottom"
                />
              </div>

              {/* Ambient glow */}
              <div
                className="absolute inset-0 -z-10 rounded-3xl blur-2xl"
                style={{
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(136, 150, 171, 0.3), rgba(107, 114, 128, 0.3))'
                    : 'linear-gradient(135deg, rgba(224, 120, 86, 0.5), rgba(167, 130, 149, 0.5))',
                  opacity: isDark ? 0.4 : 0.5,
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
