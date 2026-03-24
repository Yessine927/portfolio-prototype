import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { BottomNavbar } from './components/BottomNavbar';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { SkillsPage } from './components/SkillsPage';
import { InterestsPage } from './components/InterestsPage';
import { ProjectsPage } from './components/ProjectsPage';
import { ExperiencePage } from './components/ExperiencePage';
import { DocumentsPage } from './components/DocumentsPage';
import { ContactPage } from './components/ContactPage';
import { ChatbotPage } from './components/ChatbotPage';
import { WebGLBackground } from './components/WebGLBackground';

export type PageType = 'home' | 'about' | 'skills' | 'interests' | 'projects' | 'experience' | 'documents' | 'contact' | 'chatbot';

function AppContent() {
  const [activePage, setActivePage] = useState<PageType>('home');

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage key="home" />;
      case 'about':
        return <AboutPage key="about" />;
      case 'skills':
        return <SkillsPage key="skills" />;
      case 'interests':
        return <InterestsPage key="interests" />;
      case 'projects':
        return <ProjectsPage key="projects" />;
      case 'experience':
        return <ExperiencePage key="experience" />;
      case 'documents':
        return <DocumentsPage key="documents" />;
      case 'contact':
        return <ContactPage key="contact" />;
      case 'chatbot':
        return <ChatbotPage key="chatbot" />;
      default:
        return <HomePage key="home" />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <WebGLBackground />

      <div className="pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </div>

      <BottomNavbar activePage={activePage} onPageChange={setActivePage} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
