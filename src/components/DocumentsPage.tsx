import { useState, useRef } from 'react';
import { motion, AnimatePresence, PanInfo } from 'motion/react';
import { FileText, Mail, Award, Video, File, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

import cvPdf from '../assets/MonCV.pdf';
import videoCv from '../assets/1video.mp4';
import motivationPdf from '../assets/motivation.pdf';
import certif1 from '../assets/certif1.pdf';
import certif2 from '../assets/certif2.pdf';
import certif3 from '../assets/certif3.pdf';
import certif4 from '../assets/certif4.pdf';
import certif5 from '../assets/certif5.pdf';
import certif6 from '../assets/certif6.pdf';
import certif7 from '../assets/certif7.jfif';
import certifImg1 from '../assets/certif1-img.png';
import certifImg2 from '../assets/certif2-img.png';
import certifImg3 from '../assets/certif3-img.png';
import certifImg4 from '../assets/certif4-img.png';
import certifImg5 from '../assets/certif5-img.png';
import certifImg6 from '../assets/certif6-img.png';
import certifImg7 from '../assets/certif7-img.png';

type DocumentTab = 'cv' | 'motivation' | 'certifications';
type CVType = 'video' | 'paper';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  points?: string[];
  image: string;
  file?: string;
}

const certifications: Certification[] = [
  {
    id: '1',
    title: 'Certification 1',
    issuer: 'Unknown Issuer',
    date: '2024',
    description: 'Professional certification document.',
    image: certifImg1,
    file: certif1,
  },
  {
    id: '2',
    title: 'Certification 2',
    issuer: 'Unknown Issuer',
    date: '2024',
    description: 'Professional certification document.',
    image: certifImg2,
    file: certif2,
  },
  {
    id: '3',
    title: 'Certification 3',
    issuer: 'Unknown Issuer',
    date: '2023',
    description: 'Professional certification document.',
    image: certifImg3,
    file: certif3,
  },
  {
    id: '4',
    title: 'Certification 4',
    issuer: 'Unknown Issuer',
    date: '2023',
    description: 'Professional certification document.',
    image: certifImg4,
    file: certif4,
  },
  {
    id: '5',
    title: 'Certification 5',
    issuer: 'Unknown Issuer',
    date: '2023',
    description: 'Professional certification document.',
    image: certifImg5,
    file: certif5,
  },
  {
    id: '6',
    title: 'Certification 6',
    issuer: 'Unknown Issuer',
    date: '2023',
    description: 'Professional certification document.',
    image: certifImg6,
    file: certif6,
  },
  {
    id: '7',
    title: 'Certification 7',
    issuer: 'Unknown Issuer',
    date: '2023',
    description: 'Professional certification document.',
    image: certifImg7,
    file: certif7,
  },
];

export function DocumentsPage() {
  const [activeTab, setActiveTab] = useState<DocumentTab>('cv');
  const { isDark } = useTheme();
  const { t } = useLanguage();

  const tabs = [
    { id: 'cv' as DocumentTab, icon: FileText, label: t.documents.cv },
    { id: 'motivation' as DocumentTab, icon: Mail, label: t.documents.coverLetter },
    { id: 'certifications' as DocumentTab, icon: Award, label: t.documents.certifications },
  ];

  const getSwipeHint = () => {
    switch (activeTab) {
      case 'cv':
        return t.documents.hints.cv;
      case 'motivation':
        return t.documents.hints.motivation;
      case 'certifications':
        return t.documents.hints.certifications;
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 left-20 w-[350px] h-[350px] rounded-full blur-3xl"
          style={{
            background: isDark
              ? 'radial-gradient(circle, #6B7C93 0%, transparent 70%)'
              : 'radial-gradient(circle, #d4a5b4 0%, transparent 70%)',
            opacity: isDark ? 0.1 : 0.15,
          }}
        />
        <div
          className="absolute bottom-20 right-20 w-[400px] h-[400px] rounded-full blur-3xl"
          style={{
            background: isDark
              ? 'radial-gradient(circle, #8896AB 0%, transparent 70%)'
              : 'radial-gradient(circle, #7b9eb8 0%, transparent 70%)',
            opacity: isDark ? 0.1 : 0.15,
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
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
          {t.documents.title}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-8"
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
            {tabs.map((tab) => (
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
                    layoutId="documentTab"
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

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center mb-8"
        >
          <motion.div
            animate={{
              y: [0, -3, 0],
              boxShadow: [
                isDark ? '0 0 15px rgba(136, 150, 171, 0.2)' : '0 0 15px rgba(224, 120, 86, 0.2)',
                isDark ? '0 0 25px rgba(136, 150, 171, 0.4)' : '0 0 25px rgba(224, 120, 86, 0.4)',
                isDark ? '0 0 15px rgba(136, 150, 171, 0.2)' : '0 0 15px rgba(224, 120, 86, 0.2)',
              ]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="px-5 py-2.5 rounded-full backdrop-blur-md"
            style={{
              background: isDark
                ? 'linear-gradient(135deg, rgba(136, 150, 171, 0.15), rgba(107, 124, 147, 0.1))'
                : 'linear-gradient(135deg, rgba(224, 120, 86, 0.12), rgba(167, 130, 149, 0.08))',
              border: isDark
                ? '1px solid rgba(136, 150, 171, 0.25)'
                : '1px solid rgba(224, 120, 86, 0.2)',
            }}
          >
            <span
              className="text-sm font-medium"
              style={{
                background: isDark
                  ? 'linear-gradient(135deg, #A0AEC0 0%, #8896AB 100%)'
                  : 'linear-gradient(135deg, #e07856 0%, #a78295 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {getSwipeHint()}
            </span>
          </motion.div>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === 'cv' && <CVSection key="cv" isDark={isDark} />}
          {activeTab === 'motivation' && <MotivationSection key="motivation" isDark={isDark} />}
          {activeTab === 'certifications' && <CertificationsSection key="certifications" isDark={isDark} />}
        </AnimatePresence>
      </div>
    </div>
  );
}



function CVSection({ isDark }: { isDark: boolean }) {
  const [cvType, setCvType] = useState<CVType>('paper');

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.y) > 80) {
      if (info.offset.y > 0 && cvType === 'video') {
        setCvType('paper');
      } else if (info.offset.y < 0 && cvType === 'paper') {
        setCvType('video');
      }
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = cvPdf;
    link.download = 'Ahmed_Zardi_CV.pdf';
    link.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="overflow-hidden">
        <motion.div
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.15}
          onDragEnd={handleDragEnd}
          className="cursor-grab active:cursor-grabbing"
        >
          <AnimatePresence mode="wait">
            {cvType === 'paper' ? (
              <motion.div
                key="paper"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -60 }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl overflow-hidden"
                style={{
                  boxShadow: isDark
                    ? '0 8px 40px rgba(0, 0, 0, 0.3)'
                    : '0 8px 40px rgba(224, 120, 86, 0.15)',
                }}
              >
                <div
                  className="w-full h-[500px] md:h-[600px] lg:h-[700px] relative flex flex-col items-center justify-center cursor-pointer group"
                  style={{
                    background: isDark
                      ? 'linear-gradient(180deg, rgba(45, 48, 71, 0.9) 0%, rgba(30, 32, 48, 0.95) 100%)'
                      : 'linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 237, 235, 0.95) 100%)',
                  }}
                  onDoubleClick={handleDownload}
                >
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-24 h-24 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300"
                    style={{
                      background: isDark
                        ? 'linear-gradient(135deg, rgba(107, 124, 147, 0.25), rgba(136, 150, 171, 0.25))'
                        : 'linear-gradient(135deg, rgba(224, 120, 86, 0.12), rgba(167, 130, 149, 0.12))',
                    }}
                  >
                    <FileText size={48} style={{ color: isDark ? '#8896AB' : '#e07856' }} />
                  </motion.div>

                  <h3 className={`text-2xl font-semibold mb-3 ${isDark ? 'text-white/90' : 'text-[#5a3a4d]'}`}>
                    Paper CV
                  </h3>

                  <p className={`text-sm ${isDark ? 'text-white/70' : 'text-[#5a3a4d]/70'}`}>
                    Double-click to download
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="video"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -60 }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl overflow-hidden"
                style={{
                  boxShadow: isDark
                    ? '0 8px 40px rgba(0, 0, 0, 0.3)'
                    : '0 8px 40px rgba(224, 120, 86, 0.15)',
                }}
              >
                <div
                  className="w-full h-[500px] md:h-[600px] lg:h-[700px] relative flex flex-col items-center justify-center bg-black"
                >
                  <video
                    src={videoCv}
                    controls
                    className="w-full h-full object-contain"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}

function MotivationSection({ isDark }: { isDark: boolean }) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = motivationPdf;
    link.download = 'Lettre_de_Motivation.pdf';
    link.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      onDoubleClick={handleDownload}
      className="rounded-3xl overflow-hidden cursor-pointer"
      style={{
        boxShadow: isDark
          ? '0 8px 40px rgba(0, 0, 0, 0.3)'
          : '0 8px 40px rgba(224, 120, 86, 0.15)',
      }}
    >
      <div
        className="w-full h-[500px] md:h-[600px] lg:h-[700px] relative flex flex-col items-center justify-center"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(45, 48, 71, 0.9) 0%, rgba(30, 32, 48, 0.95) 100%)'
            : 'linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 237, 235, 0.95) 100%)',
        }}
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-24 h-24 rounded-2xl flex items-center justify-center mb-8"
          style={{
            background: isDark
              ? 'linear-gradient(135deg, rgba(107, 124, 147, 0.25), rgba(136, 150, 171, 0.25))'
              : 'linear-gradient(135deg, rgba(167, 130, 149, 0.12), rgba(123, 158, 184, 0.12))',
          }}
        >
          <Mail size={48} style={{ color: isDark ? '#8896AB' : '#a78295' }} />
        </motion.div>

        <h3 className={`text-2xl font-semibold mb-3 ${isDark ? 'text-white/90' : 'text-[#5a3a4d]'}`}>
          Motivation Letter
        </h3>

        <p className={`text-sm ${isDark ? 'text-white/70' : 'text-[#5a3a4d]/70'}`}>
          Double-click to download
        </p>
      </div>
    </motion.div>
  );
}

function CertificationsSection({ isDark }: { isDark: boolean }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 80) {
      if (info.offset.x < 0 && currentIndex < certifications.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else if (info.offset.x > 0 && currentIndex > 0) {
        setCurrentIndex(prev => prev - 1);
      }
    }
  };

  const handleDownload = (cert: Certification) => {
    if (cert.file) {
      const link = document.createElement('a');
      link.href = cert.file;
      link.download = `Certification_${cert.id}.pdf`;
      link.click();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="overflow-hidden">
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={handleDragEnd}
          className="cursor-grab active:cursor-grabbing"
        >
          <motion.div
            animate={{ x: -currentIndex * 100 + '%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="flex"
          >
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="w-full flex-shrink-0"
              >
                <motion.div
                  onDoubleClick={() => handleDownload(cert)}
                  className="rounded-3xl overflow-hidden cursor-pointer"
                  style={{
                    boxShadow: isDark
                      ? '0 8px 40px rgba(0, 0, 0, 0.3)'
                      : '0 8px 40px rgba(224, 120, 86, 0.15)',
                  }}
                >
                  <div className="w-full h-[500px] md:h-[600px] lg:h-[700px] relative">
                    <ImageWithFallback
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)',
                      }}
                    />
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="flex justify-center gap-3 mt-8">
        {certifications.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className="w-3 h-3 rounded-full transition-all duration-300"
            style={{
              transform: currentIndex === index ? 'scale(1.5)' : 'scale(1)',
              background: currentIndex === index
                ? isDark ? '#8896AB' : '#e07856'
                : isDark ? 'rgba(136, 150, 171, 0.25)' : 'rgba(224, 120, 86, 0.25)',
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
