import { useState } from 'react';
import { motion } from 'motion/react';
import { Home, User, Code, Briefcase, Sparkles, FolderOpen, FileText, Mail, Bot } from 'lucide-react';
import { soundManager } from '../utils/sounds';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

export type PageType = 'home' | 'about' | 'skills' | 'interests' | 'projects' | 'experience' | 'documents' | 'contact' | 'chatbot';

interface BottomNavbarProps {
    activePage: PageType;
    onPageChange: (page: PageType) => void;
}

export function BottomNavbar({ activePage, onPageChange }: BottomNavbarProps) {
    const { isDark } = useTheme();
    const { t } = useLanguage();
    const [isVisible, setIsVisible] = useState(true);

    const handlePageClick = (pageId: PageType) => {
        soundManager.playClick();

        // If clicking the currently active page, toggle navbar visibility
        if (pageId === activePage) {
            setIsVisible(!isVisible);
        } else {
            // If clicking a different page, navigate and ensure navbar is visible
            onPageChange(pageId);
            setIsVisible(true);
        }
    };

    const navItems = [
        { id: 'home' as PageType, icon: Home, label: t.nav.home },
        { id: 'about' as PageType, icon: User, label: t.nav.about },
        { id: 'skills' as PageType, icon: Code, label: t.nav.skills },
        { id: 'experience' as PageType, icon: Briefcase, label: 'Experience' },
        { id: 'interests' as PageType, icon: Sparkles, label: t.nav.interests },
        { id: 'projects' as PageType, icon: FolderOpen, label: t.nav.projects },
        { id: 'documents' as PageType, icon: FileText, label: 'Documents' },
        { id: 'contact' as PageType, icon: Mail, label: t.nav.contact },
        { id: 'chatbot' as PageType, icon: Bot, label: 'AI Chat', special: true },
    ];

    const activeColor = isDark ? '#8896AB' : '#e07856';
    const inactiveColor = isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(90, 58, 77, 0.7)';

    return (
        <>
            {/* Hidden clickable area to show navbar when hidden */}
            {!isVisible && (
                <div
                    className="fixed bottom-0 left-0 right-0 h-24 z-40 cursor-pointer"
                    onClick={() => {
                        soundManager.playClick();
                        setIsVisible(true);
                    }}
                    title="Click to show navigation"
                />
            )}

            <motion.nav
                className="fixed bottom-6 left-6 right-6 z-50"
                initial={{ y: 100, opacity: 0 }}
                animate={{
                    y: isVisible ? 0 : 150,
                    opacity: isVisible ? 1 : 0,
                }}
                transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 30,
                    opacity: { duration: 0.2 },
                }}
            >
                <div className="relative w-full">
                    <div
                        className="relative p-[1px] rounded-2xl"
                        style={{
                            background: isDark
                                ? 'linear-gradient(135deg, rgba(107, 124, 147, 0.4), rgba(136, 150, 171, 0.4), rgba(160, 174, 192, 0.4))'
                                : 'linear-gradient(135deg, rgba(224, 120, 86, 0.3), rgba(167, 130, 149, 0.3), rgba(123, 158, 184, 0.3))',
                        }}
                    >
                        <div
                            className="rounded-2xl px-6 py-4"
                            style={{
                                background: isDark ? 'rgba(45, 48, 71, 0.85)' : 'rgba(255, 255, 255, 0.25)',
                                backdropFilter: 'blur(20px)',
                                WebkitBackdropFilter: 'blur(20px)',
                                boxShadow: isDark
                                    ? '0 -8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1) inset'
                                    : '0 -8px 32px rgba(224, 120, 86, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.18) inset',
                            }}
                        >
                            <div className="flex items-center justify-between gap-2 w-full">
                                {navItems.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = activePage === item.id;
                                    const isChatbot = item.id === 'chatbot';

                                    // Chatbot gets contrasting colors to stand out
                                    const buttonColor = isChatbot
                                        ? (isDark ? '#e07856' : '#8896AB')  // Light color in dark mode, dark color in light mode
                                        : (isActive ? activeColor : inactiveColor);

                                    return (
                                        <button
                                            key={item.id}
                                            onClick={() => handlePageClick(item.id)}
                                            onMouseEnter={() => soundManager.playHover()}
                                            className={`relative flex flex-col items-center gap-1 flex-1 py-2 rounded-xl transition-all ${isDark ? 'hover:bg-white/10' : 'hover:bg-white/20'
                                                }`}
                                        >
                                            {isActive && (
                                                <motion.div
                                                    layoutId="activeTab"
                                                    className="absolute inset-0 rounded-xl"
                                                    style={{
                                                        background: isChatbot
                                                            ? (isDark
                                                                ? 'linear-gradient(135deg, rgba(224, 120, 86, 0.2), rgba(167, 130, 149, 0.15))'
                                                                : 'linear-gradient(135deg, rgba(136, 150, 171, 0.2), rgba(107, 124, 147, 0.15))')
                                                            : (isDark
                                                                ? 'linear-gradient(135deg, rgba(136, 150, 171, 0.2), rgba(107, 124, 147, 0.15))'
                                                                : 'linear-gradient(135deg, rgba(224, 120, 86, 0.15), rgba(167, 130, 149, 0.1))'),
                                                    }}
                                                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                                />
                                            )}
                                            <Icon
                                                size={20}
                                                style={{ color: buttonColor }}
                                                className="relative z-10"
                                            />
                                            <span
                                                className="text-xs relative z-10"
                                                style={{ color: buttonColor }}
                                            >
                                                {item.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.nav>
        </>
    );
}
