import { useState } from 'react';
import { motion } from 'motion/react';
import { Music, Plane, Palette, Video, Utensils, Dumbbell, Tent, Shield, Globe } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

type InterestTab = 'hobbies' | 'passions' | 'activities';

export function InterestsPage() {
  const [activeTab, setActiveTab] = useState<InterestTab>('hobbies');
  const { isDark } = useTheme();
  const { t } = useLanguage();

  const hobbies = [
    { name: t.data.interests.hobbies[0], icon: Video },
    { name: t.data.interests.hobbies[1], icon: Palette },
    { name: t.data.interests.hobbies[2], icon: Utensils },
    { name: t.data.interests.hobbies[3], icon: Dumbbell },
  ];

  const passions = [
    { name: t.data.interests.passions[0], icon: Music },
    { name: t.data.interests.passions[1], icon: Plane },
    { name: t.data.interests.passions[2], icon: Tent },
  ];

  const activities = [
    { name: t.data.interests.activities[0], icon: Globe },
    { name: t.data.interests.activities[1], icon: Shield },
  ];

  const getActiveContent = () => {
    switch (activeTab) {
      case 'hobbies':
        return hobbies;
      case 'passions':
        return passions;
      case 'activities':
        return activities;
    }
  };

  return (
    <div className="min-h-screen px-6 py-20 relative overflow-hidden">
      {/* Background decorative orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-10 right-10 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl"
          style={{
            background: isDark
              ? 'radial-gradient(circle, #6B7C93 0%, transparent 70%)'
              : 'radial-gradient(circle, #e07856 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-10 left-10 w-[350px] h-[350px] rounded-full opacity-15 blur-3xl"
          style={{
            background: isDark
              ? 'radial-gradient(circle, #8896AB 0%, transparent 70%)'
              : 'radial-gradient(circle, #7b9eb8 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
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
          {t.interests.title}
        </motion.h2>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div
            className="inline-flex rounded-2xl p-1.5 gap-1 backdrop-blur-md"
            style={{
              background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.5)',
              boxShadow: isDark
                ? '0 4px 20px rgba(0, 0, 0, 0.3)'
                : '0 4px 20px rgba(224, 120, 86, 0.15)',
            }}
          >
            {[
              { id: 'hobbies' as InterestTab, label: t.interests.hobbies },
              { id: 'passions' as InterestTab, label: t.interests.passions },
              { id: 'activities' as InterestTab, label: t.interests.activities },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-3 rounded-xl transition-all ${activeTab === tab.id
                  ? 'text-white'
                  : isDark
                    ? 'text-white/60 hover:text-white/80'
                    : 'text-[#5a3a4d]/70 hover:text-[#5a3a4d]'
                  }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="interestTab"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: isDark
                        ? 'linear-gradient(135deg, #5A6B8C, #7B8CA8)'
                        : 'linear-gradient(135deg, #e07856, #a78295)',
                      boxShadow: isDark
                        ? '0 4px 15px rgba(107, 124, 147, 0.4)'
                        : '0 4px 15px rgba(224, 120, 86, 0.4)',
                    }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Content Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {getActiveContent().map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative group rounded-2xl p-6 backdrop-blur-md"
                style={{
                  background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.5)',
                  boxShadow: isDark
                    ? '0 4px 15px rgba(0, 0, 0, 0.2)'
                    : '0 4px 15px rgba(224, 120, 86, 0.1)',
                }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{
                    background: isDark
                      ? 'linear-gradient(135deg, #5A6B8C, #7B8CA8)'
                      : 'linear-gradient(135deg, #e07856, #a78295)',
                  }}
                >
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'}>{item.name}</h3>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
