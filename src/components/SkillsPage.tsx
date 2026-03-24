import { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Database, Layout, Globe, Lightbulb, Users, MessageSquare, Target, Languages, Brain, Palette, Terminal, Server } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

type SkillTab = 'technical' | 'soft' | 'linguistic';

export function SkillsPage() {
  const [activeTab, setActiveTab] = useState<SkillTab>('technical');
  const { isDark } = useTheme();
  const { t } = useLanguage();

  // Create technical skills with appropriate icons
  const technicalSkills = t.data.skills.technical.map((name: string) => {
    // Assign icons based on skill type
    let icon = Code2;
    const nameLower = name.toLowerCase();

    if (nameLower.includes('sql') || nameLower.includes('database') || nameLower.includes('mongo') || nameLower.includes('room')) {
      icon = Database;
    } else if (nameLower.includes('angular') || nameLower.includes('bootstrap') || nameLower.includes('html') || nameLower.includes('css')) {
      icon = Layout;
    } else if (nameLower.includes('spring') || nameLower.includes('php')) {
      icon = Server;
    } else if (nameLower.includes('machine') || nameLower.includes('sbert') || nameLower.includes('statistical') || nameLower.includes('data') || nameLower.includes('analysis') || nameLower.includes('modélisation') || nameLower.includes('traitement')) {
      icon = Brain;
    } else if (nameLower.includes('photoshop') || nameLower.includes('illustrator') || nameLower.includes('blender') || nameLower.includes('premiere') || nameLower.includes('capcut')) {
      icon = Palette;
    } else if (nameLower === 'c' || nameLower === 'java' || nameLower === 'python') {
      icon = Terminal;
    } else if (nameLower === 'javascript') {
      icon = Globe;
    }

    return { name, icon };
  });

  const softSkills = [
    { name: t.data.skills.soft[0], icon: MessageSquare },
    { name: t.data.skills.soft[1], icon: Lightbulb },
    { name: t.data.skills.soft[2], icon: Target },
    { name: t.data.skills.soft[3], icon: Users },
  ];

  const linguisticSkills = [
    { name: t.data.skills.linguistic[0], fluency: 3 }, // English
    { name: t.data.skills.linguistic[1], fluency: 3 }, // French
    { name: t.data.skills.linguistic[2], fluency: 4 }, // Arabic
  ];

  return (
    <div className="min-h-screen px-6 py-20 relative overflow-hidden">
      {/* Background decorative orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-10 right-10 w-[400px] h-[400px] rounded-full blur-3xl"
          style={{
            background: isDark
              ? 'radial-gradient(circle, #8896AB 0%, transparent 70%)'
              : 'radial-gradient(circle, #e07856 0%, transparent 70%)',
            opacity: isDark ? 0.1 : 0.15,
          }}
        />
        <div
          className="absolute bottom-10 left-10 w-[350px] h-[350px] rounded-full blur-3xl"
          style={{
            background: isDark
              ? 'radial-gradient(circle, #6B7A99 0%, transparent 70%)'
              : 'radial-gradient(circle, #7b9eb8 0%, transparent 70%)',
            opacity: isDark ? 0.1 : 0.15,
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
          {t.skills.title}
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
              background: isDark ? 'rgba(45, 48, 71, 0.7)' : 'rgba(255, 255, 255, 0.5)',
              boxShadow: isDark
                ? '0 4px 20px rgba(0, 0, 0, 0.3)'
                : '0 4px 20px rgba(224, 120, 86, 0.15)',
            }}
          >
            {[
              { id: 'technical' as SkillTab, label: t.skills.technical },
              { id: 'soft' as SkillTab, label: t.skills.soft },
              { id: 'linguistic' as SkillTab, label: t.skills.linguistic },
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
                    layoutId="skillTab"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: isDark
                        ? 'linear-gradient(135deg, #5A6B8C, #7B8CA8)'
                        : 'linear-gradient(135deg, #e07856, #a78295)',
                      boxShadow: isDark
                        ? '0 4px 15px rgba(90, 107, 140, 0.4)'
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

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {(activeTab === 'technical' || activeTab === 'soft') && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {(activeTab === 'technical' ? technicalSkills : softSkills).map((skill: { name: string; icon: any }, index: number) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="rounded-2xl p-6 flex flex-col items-center text-center gap-3 backdrop-blur-md transition-shadow"
                    style={{
                      background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.5)',
                      boxShadow: isDark
                        ? '0 4px 15px rgba(0, 0, 0, 0.2)'
                        : '0 4px 15px rgba(224, 120, 86, 0.1)',
                    }}
                  >
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center"
                      style={{
                        background: isDark
                          ? 'linear-gradient(135deg, rgba(136, 150, 171, 0.2), rgba(107, 122, 153, 0.2))'
                          : 'linear-gradient(135deg, rgba(224, 120, 86, 0.2), rgba(167, 130, 149, 0.2))',
                      }}
                    >
                      <Icon size={28} style={{ color: isDark ? '#8896AB' : '#e07856' }} />
                    </div>
                    <span className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'}>{skill.name}</span>
                  </motion.div>
                );
              })}
            </div>
          )}

          {activeTab === 'linguistic' && (
            <div className="max-w-2xl mx-auto space-y-6">
              {linguisticSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-2xl p-6 backdrop-blur-md"
                  style={{
                    background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.5)',
                    boxShadow: isDark
                      ? '0 4px 15px rgba(0, 0, 0, 0.2)'
                      : '0 4px 15px rgba(224, 120, 86, 0.1)',
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Languages size={24} style={{ color: isDark ? '#8896AB' : '#e07856' }} />
                      <span className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'}>{skill.name}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <motion.div
                        key={level}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: index * 0.05 + level * 0.05 }}
                        className="h-2 flex-1 rounded-full origin-left"
                        style={{
                          background:
                            level <= skill.fluency
                              ? isDark
                                ? 'linear-gradient(90deg, #5A6B8C, #8896AB)'
                                : 'linear-gradient(90deg, #e07856, #a78295)'
                              : isDark
                                ? 'rgba(136, 150, 171, 0.2)'
                                : 'rgba(184, 197, 214, 0.3)',
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
