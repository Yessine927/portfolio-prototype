import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

type ExperienceTab = 'professional' | 'personal';

interface Experience {
    id: string;
    title: string;
    organization: string;
    location: string;
    date: string;
    description: string;
    skills: string[];
    type: ExperienceTab;
}

const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.3,
            staggerChildren: 0.1,
            ease: "easeOut"
        }
    },
    exit: {
        opacity: 0,
        y: -20,
        transition: {
            duration: 0.2,
            ease: "easeIn"
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
    }
};

export function ExperiencePage() {
    const [activeTab, setActiveTab] = useState<ExperienceTab>('professional');
    const { isDark } = useTheme();
    const { t } = useLanguage();

    const experiences: Experience[] = t.data.experience.map((exp: any) => ({
        id: exp.id,
        title: exp.title,
        organization: exp.organization,
        location: exp.location,
        date: exp.date,
        description: exp.description,
        skills: exp.skills,
        type: exp.type as ExperienceTab,
    }));

    const filteredExperiences = experiences.filter((exp) => exp.type === activeTab);

    return (
        <div className="min-h-screen px-6 py-20 relative overflow-hidden">
            {/* Background Elements - Matching ProjectsPage */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                    className="absolute top-20 left-20 w-[350px] h-[350px] rounded-full blur-3xl"
                    style={{
                        background: 'radial-gradient(circle, #d4a5b4 0%, transparent 70%)',
                        opacity: isDark ? 0.1 : 0.15,
                    }}
                />
                <div
                    className="absolute bottom-20 right-20 w-[400px] h-[400px] rounded-full blur-3xl"
                    style={{
                        background: 'radial-gradient(circle, #7b9eb8 0%, transparent 70%)',
                        opacity: isDark ? 0.1 : 0.15,
                    }}
                />
            </div>

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Title - Matching ProjectsPage */}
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
                    {t.experience.title}
                </motion.h2>

                {/* Tabs - Matching ProjectsPage */}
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
                            { id: 'professional' as ExperienceTab, label: t.experience.professional },
                            { id: 'personal' as ExperienceTab, label: t.experience.personal },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`relative px-8 py-3 rounded-xl transition-all ${activeTab === tab.id
                                    ? 'text-white'
                                    : isDark
                                        ? 'text-white/60 hover:text-white/80'
                                        : 'text-[#5a3a4d]/70 hover:text-[#5a3a4d]'
                                    }`}
                            >
                                {activeTab === tab.id && (
                                    <motion.div
                                        layoutId="experienceTab"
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

                {/* Experience List - Optimized Animation */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="space-y-6"
                    >
                        {filteredExperiences.map((exp) => (
                            <ExperienceCard key={exp.id} experience={exp} isDark={isDark} />
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}

function ExperienceCard({
    experience,
    isDark,
}: {
    experience: Experience;
    isDark: boolean;
}) {
    return (
        <motion.div
            variants={itemVariants}
            whileHover={{ y: -2 }}
            className="rounded-2xl p-6 md:p-8 backdrop-blur-md"
            style={{
                background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.5)',
                boxShadow: isDark
                    ? '0 4px 15px rgba(0, 0, 0, 0.2)'
                    : '0 4px 15px rgba(224, 120, 86, 0.1)',
                border: isDark ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid rgba(255, 255, 255, 0.4)',
            }}
        >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div>
                    <h3
                        className="text-xl font-bold mb-1"
                        style={{ color: isDark ? '#FFFFFF' : '#5a3a4d' }}
                    >
                        {experience.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                        <div className="flex items-center gap-1.5">
                            <Briefcase size={14} style={{ color: isDark ? '#8896AB' : '#a78295' }} />
                            <span style={{ color: isDark ? '#A0AEC0' : '#a78295' }}>
                                {experience.organization}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <MapPin size={14} style={{ color: isDark ? '#8896AB' : '#a78295' }} />
                            <span style={{ color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(90, 58, 77, 0.7)' }}>
                                {experience.location}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 self-start md:self-auto bg-white/5 px-3 py-1.5 rounded-lg">
                    <Calendar size={14} style={{ color: isDark ? '#A0AEC0' : '#e07856' }} />
                    <span
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{ color: isDark ? '#A0AEC0' : '#e07856' }}
                    >
                        {experience.date}
                    </span>
                </div>
            </div>

            <p
                className="text-sm leading-relaxed mb-6"
                style={{
                    color: isDark ? 'rgba(255, 255, 255, 0.75)' : 'rgba(90, 58, 77, 0.85)',
                    lineHeight: '1.7',
                }}
            >
                {experience.description}
            </p>

            <div className="flex flex-wrap gap-2">
                {experience.skills.map((skill) => (
                    <span
                        key={skill}
                        className="px-3 py-1 rounded-full text-xs font-medium text-white"
                        style={{
                            background: isDark
                                ? 'linear-gradient(135deg, rgba(136,150,171,0.14), rgba(107,122,144,0.14))'
                                : 'linear-gradient(135deg, #e07856, #a78295)',
                            border: isDark ? '1px solid rgba(255,255,255,0.05)' : 'none',
                        }}
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </motion.div>
    );
}
