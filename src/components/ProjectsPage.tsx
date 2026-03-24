import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, ArrowLeft, Heart } from 'lucide-react';
import { soundManager } from '../utils/sounds';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import travelImg1 from '../assets/Capture d\'écran 2025-05-28 131721.png';
import travelImg2 from '../assets/Capture d\'écran 2025-05-28 131737.png';
import travelImg3 from '../assets/Capture d\'écran 2025-05-28 131751.png';
import travelImg4 from '../assets/Capture d\'écran 2025-05-28 131817.png';
import leafSenseImg from '../assets/hacaton.jpg';
import codingMoonImg from '../assets/hackaton2.jpg';
import b1 from '../assets/b1.png';
import b2 from '../assets/b2.png';
import b3 from '../assets/b3.png';
import b4 from '../assets/b4.png';
import b5 from '../assets/b5.png';
import tpe1 from '../assets/tpe1.png';
import tpe2 from '../assets/tpe2.png';
import tpe3 from '../assets/tpe3.png';
import tpe4 from '../assets/tpe4.png';
import tpe5 from '../assets/tpe5.png';

type ProjectTab = 'academic' | 'personal';

interface Project {
  id: string;
  name: string;
  image: string;
  images: string[];
  type: 'academic' | 'personal';
  problem: string;
  solution: string;
  objective: string;
  skills: string[];
  githubUrl: string;
  initialLikes: number;
}

export function ProjectsPage() {
  const [activeTab, setActiveTab] = useState<ProjectTab>('academic');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { isDark } = useTheme();
  const { t } = useLanguage();

  const getProjectImages = (index: number) => {
    const imageSets = [
      [ // Recruitment / AI
        'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=1080',
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1080',
        'https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=1080',
        'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1080',
      ],
      [ // Municipal / Web
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1080',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1080',
        'https://images.unsplash.com/photo-1557821552-17105176677c?w=1080',
        'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=1080',
      ],
      [ // Dashboard / Travel
        'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1080',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1080',
        'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=1080',
        'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1080',
      ],
      [ // Payment / Android
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1080',
        'https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?w=1080',
        'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1080',
        'https://images.unsplash.com/photo-1556742102-8033105c6cdd?w=1080',
      ],
      [ // Agriculture / AI
        'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1080',
        'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1080',
        'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1080',
        'https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?w=1080',
      ],
      [ // Education / Pokemon / Web
        'https://images.unsplash.com/photo-1605901309584-818e25960b8f?w=1080',
        'https://images.unsplash.com/photo-1542779283-429940ce8336?w=1080',
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1080',
        'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1080',
      ],
    ];
    return imageSets[index % imageSets.length];
  };

  const projects: Project[] = t.data.projects.map((p: any, index: number) => {
    let images = getProjectImages(index);
    let githubUrl = '';
    let mainImage = images[0];

    // Baladia+
    if (p.id === '2') {
      mainImage = b1;
      images = [b1, b2, b3, b4, b5];
    }

    // TravelAgencyDashboard
    if (p.id === '3') {
      githubUrl = 'https://github.com/samarguedri/TravelAgencyDashboard/tree/main';
      mainImage = travelImg1;
      images = [travelImg1, travelImg2, travelImg3, travelImg4];
    }

    // TPE / Resilient Mechanism Dev (DigiCoser)
    if (p.id === '4') {
      githubUrl = 'https://github.com/samarguedri/TPE';
      mainImage = tpe1;
      images = [tpe1, tpe2, tpe3, tpe4, tpe5];
    }

    // Green Health Challenging (LeafSense)
    if (p.id === '5') {
      mainImage = leafSenseImg;
      images = [leafSenseImg];
    }

    // Coding Moon Challenge v3
    if (p.id === '6') {
      mainImage = codingMoonImg;
      images = [codingMoonImg];
    }

    return {
      id: p.id,
      name: p.name,
      image: mainImage,
      images: images,
      type: p.category as ProjectTab,
      problem: p.problem,
      solution: p.solution,
      objective: p.objective,
      skills: p.technologies,
      githubUrl: githubUrl,
      initialLikes: 15 + index * 7,
    };
  });

  const [likes, setLikes] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('projectLikes');
    if (saved) return JSON.parse(saved);
    return projects.reduce((acc, p) => ({ ...acc, [p.id]: p.initialLikes }), {});
  });

  const [liked, setLiked] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('projectLiked');
    if (saved) return JSON.parse(saved);
    return {};
  });

  useEffect(() => {
    localStorage.setItem('projectLikes', JSON.stringify(likes));
    localStorage.setItem('projectLiked', JSON.stringify(liked));
  }, [likes, liked]);

  const toggleLike = (projectId: string) => {
    if (liked[projectId]) {
      setLikes((prev: Record<string, number>) => ({ ...prev, [projectId]: prev[projectId] - 1 }));
      setLiked((prev: Record<string, boolean>) => ({ ...prev, [projectId]: false }));
    } else {
      setLikes((prev: Record<string, number>) => ({ ...prev, [projectId]: prev[projectId] + 1 }));
      setLiked((prev: Record<string, boolean>) => ({ ...prev, [projectId]: true }));
    }
  };

  const filteredProjects = projects.filter((p) => p.type === activeTab);

  if (selectedProject) {
    return (
      <ProjectDetailView
        project={selectedProject}
        onBack={() => setSelectedProject(null)}
        isDark={isDark}
        likes={likes[selectedProject.id]}
        isLiked={liked[selectedProject.id] || false}
        onToggleLike={() => toggleLike(selectedProject.id)}
      />
    );
  }

  return (
    <div className="min-h-screen px-6 py-20 relative overflow-hidden">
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

      <div className="max-w-6xl mx-auto relative z-10">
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
          {t.projects.title}
        </motion.h2>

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
              { id: 'academic' as ProjectTab, label: t.projects.academic },
              { id: 'personal' as ProjectTab, label: t.projects.personal },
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
                    layoutId="projectTab"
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group cursor-pointer rounded-2xl overflow-hidden h-64"
              style={{
                boxShadow: isDark
                  ? '0 8px 25px rgba(0, 0, 0, 0.3)'
                  : '0 8px 25px rgba(224, 120, 86, 0.15)',
              }}
            >
              <div
                onClick={() => setSelectedProject(project)}
                className="absolute inset-0"
              >
                <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-110">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(58, 42, 61, 0.9), rgba(224, 120, 86, 0.2), transparent)',
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-lg font-medium">{project.name}</h3>
                </div>
              </div>

              <div className="absolute top-5 right-5 z-10">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    soundManager.playClick();
                    toggleLike(project.id);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md transition-all duration-300 border ${liked[project.id]
                    ? 'bg-[#e07856] border-[#e07856] text-white shadow-lg shadow-[#e07856]/30'
                    : 'bg-black/20 border-white/20 text-white hover:bg-black/30 hover:border-white/30'
                    }`}
                >
                  <Heart
                    size={15}
                    className={`transition-transform duration-300 ${liked[project.id] ? 'fill-current scale-110' : ''}`}
                    strokeWidth={2}
                  />
                  <span className="text-sm font-medium tracking-wide">{likes[project.id]}</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

interface ProjectDetailViewProps {
  project: Project;
  onBack: () => void;
  isDark: boolean;
  likes: number;
  isLiked: boolean;
  onToggleLike: () => void;
}

function ProjectDetailView({ project, onBack, isDark, likes, isLiked, onToggleLike }: ProjectDetailViewProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { t } = useLanguage();

  return (
    <div className="min-h-screen px-6 py-16 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 right-20 w-[500px] h-[500px] rounded-full blur-[100px]"
          style={{
            background: 'radial-gradient(circle, #e07856 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: isDark ? [0.1, 0.15, 0.1] : [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-[450px] h-[450px] rounded-full blur-[100px]"
          style={{
            background: 'radial-gradient(circle, #7b9eb8 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: isDark ? [0.08, 0.12, 0.08] : [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center justify-between mb-8">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            onClick={onBack}
            whileHover={{ x: -5 }}
            className="flex items-center gap-2 transition-colors"
            style={{
              color: isDark ? '#8896AB' : '#e07856',
            }}
          >
            <ArrowLeft size={20} />
            <span>Back to Projects</span>
          </motion.button>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <motion.a
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center w-10 h-10 rounded-md transition-all border ${isDark ? 'border-white/10 text-white/90 hover:bg-white/5' : 'border-black/10 text-[#5a3a4d] hover:bg-black/5'}`}
              >
                <Github size={20} />
              </motion.a>
            )}

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                soundManager.playClick();
                onToggleLike();
              }}
              className={`flex items-center gap-2 px-2 py-1 rounded-md transition-all border ${isLiked ? 'text-[#e07856]' : isDark ? 'border-white/10 text-white/90 hover:bg-white/5' : 'border-black/10 text-[#e07856] hover:bg-black/5'
                }`}
            >
              <Heart size={18} className={isLiked ? 'fill-[#e07856] text-[#e07856]' : 'stroke-current text-current'} strokeWidth={2} />

              <div className={`ml-2 w-8 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${isLiked ? 'bg-[#e07856] text-white' : isDark ? 'bg-black/50 text-white/90' : 'bg-white/95 text-[#5a3a4d]'}`}>
                {likes}
              </div>
            </motion.button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="flex gap-8"
        >
          <div className="w-3/4">
            <motion.div
              key={selectedImageIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="w-full h-[600px] rounded-3xl overflow-hidden mb-6 relative group"
              style={{
                boxShadow: isDark
                  ? '0 20px 60px rgba(0, 0, 0, 0.4)'
                  : '0 20px 60px rgba(224, 120, 86, 0.2)',
              }}
            >
              <ImageWithFallback
                src={project.images[selectedImageIndex]}
                alt={`${project.name} - View ${selectedImageIndex + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
            </motion.div>

            <div className="flex gap-4">
              {project.images.map((image, index) => (
                <motion.button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  whileHover={{ y: -5, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className={`w-32 h-28 rounded-2xl overflow-hidden relative flex-shrink-0 ${selectedImageIndex === index ? 'ring-4 ring-[#e07856]' : ''
                    }`}
                  style={{
                    boxShadow: selectedImageIndex === index
                      ? '0 8px 25px rgba(224, 120, 86, 0.4)'
                      : isDark
                        ? '0 4px 15px rgba(0, 0, 0, 0.3)'
                        : '0 4px 15px rgba(224, 120, 86, 0.15)',
                  }}
                >
                  <ImageWithFallback
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {selectedImageIndex !== index && (
                    <div className={`absolute inset-0 backdrop-blur-[1px] ${isDark ? 'bg-black/40' : 'bg-white/40'}`} />
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="w-1/4 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
              <SectionCompact title={t.projects.problem} content={project.problem} isDark={isDark} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
            >
              <SectionCompact title={t.projects.solution} content={project.solution} isDark={isDark} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
            >
              <SectionCompact title={t.projects.objective} content={project.objective} isDark={isDark} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="rounded-2xl p-5 backdrop-blur-md"
              style={{
                background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.5)',
                boxShadow: isDark
                  ? '0 4px 15px rgba(0, 0, 0, 0.2)'
                  : '0 4px 15px rgba(224, 120, 86, 0.1)',
              }}
            >
              <h3
                className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'}
                style={{ fontSize: '1rem', marginBottom: '0.75rem' }}
              >
                {t.projects.learnedSkills}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.05, duration: 0.3 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="px-3 py-1.5 rounded-full text-white text-sm"
                    style={{
                      background: isDark ? 'linear-gradient(135deg, rgba(136,150,171,0.14), rgba(107,122,144,0.14))' : 'linear-gradient(135deg, #e07856, #a78295)',
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>


            </motion.div>
          </div>
        </motion.div>
      </div >
    </div >
  );
}

function SectionCompact({ title, content, isDark }: { title: string; content: string; isDark: boolean }) {
  return (
    <div
      className="rounded-2xl p-5 backdrop-blur-md"
      style={{
        background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.5)',
        boxShadow: isDark
          ? '0 4px 15px rgba(0, 0, 0, 0.2)'
          : '0 4px 15px rgba(224, 120, 86, 0.1)',
      }}
    >
      <h3
        className={isDark ? 'text-white/90' : 'text-[#5a3a4d]'}
        style={{ fontSize: '1rem', marginBottom: '0.5rem' }}
      >
        {title}
      </h3>
      <p
        className={isDark ? 'text-white/70' : 'text-[#5a3a4d]/80'}
        style={{ fontSize: '0.875rem', lineHeight: '1.6' }}
      >
        {content}
      </p>
    </div>
  );
}
