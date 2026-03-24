import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'fr';

const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      interests: 'Interests',
      projects: 'Projects',
      experience: 'Experience',
      documents: 'Documents',
      contact: 'Contact',
      chatbot: 'AI Chat',
    },
    home: {
      title: 'Welcome to My E-Portfolio',
      subtitle: 'Discover my journey, skills, and passions. I invite you to explore my professional world and get to know the person behind the work.',
      navbarHint: 'Tip: Click the active page button to hide the navigation bar. Click the bottom area to bring it back.',
    },
    about: {
      title: 'About Me',
      intro: "A 3rd-year computer science student at ISITCom in Sousse, I am passionate about the infinite possibilities that arise from the intersection of web development and applied artificial intelligence.",
      journey: "My journey is built on a foundation of academic rigor and practical experience. Through university projects, personal initiatives, and a professional internship at DigiCoser, I have designed concrete solutions — ranging from intelligent web applications to Android systems. I specialize in using AI to tackle real-world challenges in areas such as recruitment, agriculture, and education, always placing the end user at the heart of my approach.",
      beyond: "Beyond the screen, I cultivate my creativity and team spirit through video editing, sports, and camping. These passions, far from being just a break, nourish my thinking, refine my approach to problems, and remind me that the best solutions, like the best teams, are born from a blend of passion, curiosity, and openness.",
    },
    skills: {
      title: 'My Skills',
      subtitle: 'A comprehensive overview of my technical and professional abilities.',
      technical: 'Technical Skills',
      soft: 'Soft Skills',
      linguistic: 'Linguistic Skills',
    },
    interests: {
      title: 'My Interests',
      subtitle: 'The passions and hobbies that inspire and drive me.',
      hobbies: 'Hobbies',
      passions: 'Leisure',
      activities: 'Associative Life',
    },
    projects: {
      title: 'My Projects',
      subtitle: 'A showcase of my work and accomplishments.',
      viewProject: 'View Project',
      technologies: 'Technologies',
      academic: 'Academic Projects',
      personal: 'Personal Projects',
      problem: 'Problem',
      solution: 'Solution',
      objective: 'Objective',
      learnedSkills: 'Learned Skills',
      inProgress: 'In Progress',
    },
    experience: {
      title: 'My Experience',
      subtitle: 'Professional journey and key achievements',
      present: 'Present',
      professional: 'Professional',
      personal: 'Personal',
    },
    documents: {
      title: 'Documents',
      subtitle: 'Download my professional documents',
      cv: 'Curriculum Vitae',
      cvDesc: 'Download my detailed CV',
      coverLetter: 'Cover Letter',
      coverLetterDesc: 'View my motivation letter',
      certifications: 'Certifications',
      download: 'Download PDF',
      view: 'View Document',
      hints: {
        cv: 'Swipe vertically to switch between Paper & Video CV',
        motivation: 'Double-click to download',
        certifications: 'Swipe horizontally to browse • Double-click to download',
      },
    },
    contact: {
      title: 'Contact Me',
      subtitle: "I'd love to hear from you. Fill out the form below to get in touch.",
      sendMessage: 'Send a Message',
      getInTouch: 'Get In Touch',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      message: 'Message',
      send: 'Send Message',
      newsletter: {
        title: 'Stay Updated',
        description: 'Subscribe to receive updates about my latest projects and achievements.',
        placeholder: 'your.email@example.com',
        subscribe: 'Subscribe',
        subscribed: '✓ Subscribed!',
        tryAsking: 'Try asking:',
      },
      info: {
        title: 'Contact Information',
        phone: 'Phone',
        emailLabel: 'Email',
        address: 'Address',
        connect: 'Connect With Me',
        success: 'Message sent successfully!',
        subscribeSuccess: "Thank you! You'll receive updates about my latest work.",
      },
      placeholders: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        message: 'Your message here...',
      },
    },
    chatbot: {
      title: 'Ask Me Anything',
      subtitle: "I'm your friendly assistant! Ask me about skills, experience, interests, or projects.",
      placeholder: 'Ask me anything...',
      tryAsking: 'Try asking:',
      quickQuestions: [
        'What are your skills?',
        'Tell me about your experience',
        'What are your interests?',
        'Show me your projects',
      ],
      responses: {
        greeting: "👋 Hi there! I'm here to help you learn more about me! Ask me anything about my skills, experience, interests, or projects. What would you like to know?",
        skills: "🚀 I have a diverse skill set! My technical skills include programming languages like Python, JavaScript, and Java. I'm also experienced with frameworks like React, Node.js, and various databases. I love learning new technologies and staying up-to-date with industry trends! Would you like to know more about a specific area?",
        experience: "💼 I have both professional and personal experience! My journey includes working on exciting projects, collaborating with teams, and continuously improving my craft. I've tackled challenges in software development, problem-solving, and creating innovative solutions. Want to hear about a specific project or role?",
        interests: "✨ I'm passionate about technology, innovation, and continuous learning! I love exploring new programming concepts, contributing to open-source projects, and staying curious about emerging technologies. Outside of coding, I enjoy [your hobbies here]. What interests you?",
        projects: "🎨 I've worked on some exciting projects! From web applications to innovative solutions, each project has taught me something valuable. I focus on creating user-friendly, efficient, and visually appealing applications. Check out my Projects page to see my work in detail! Is there a specific project you'd like to know about?",
        contact: "📧 I'd love to connect! You can reach me through the Contact page where you'll find my email, social media links, and a contact form. I'm always open to new opportunities, collaborations, and interesting conversations. Let's build something amazing together!",
        education: "🎓 My educational background has provided me with a strong foundation in computer science and software engineering. I believe in continuous learning, so I'm always taking courses, attending workshops, and exploring new technologies to expand my knowledge!",
        hello: "👋 Hello! It's great to chat with you! I'm here to answer any questions about my background, skills, or projects. What would you like to know?",
        thanks: "😊 You're very welcome! I'm happy to help. Feel free to ask me anything else!",
        default: [
          "That's an interesting question! 🤔 I'd be happy to tell you more about my skills, experience, interests, or projects. Which area interests you most?",
          "Great question! I specialize in answering questions about my technical skills, work experience, personal interests, and projects. What would you like to explore?",
          "I'm here to help! Ask me about my programming skills, professional experience, hobbies, or the projects I've built. What catches your attention?",
        ],
      },
    },
    data: {
      projects: [
        {
          id: '1',
          name: 'Smart Recruitment Web App (SBERT)',
          problem: 'Recruitment process is slow and subjective, especially manual analysis and classification of CV relevance to job offers.',
          solution: 'Developed a recruitment management app integrating an AI module based on SBERT to automatically analyze CVs, rank them, and recommend the most suitable offers.',
          objective: 'Optimize the recruitment process by making CV analysis and matching with offers fast and objective.',
          technologies: ['Spring Boot', 'Angular', 'SBERT', 'AI'],
          category: 'academic',
        },
        {
          id: '2',
          name: 'Baladia+',
          problem: 'Inefficient access to municipal services and citizen information for residents.',
          solution: 'Created a municipal website to facilitate access to services and citizen information.',
          objective: 'Facilitate citizen access to municipal services and public information.',
          technologies: ['HTML', 'CSS', 'JS', 'PHP', 'MySQL'],
          category: 'academic',
        },
        {
          id: '3',
          name: 'TravelAgencyDashboard',
          problem: 'Need for an internal tool to efficiently manage reservations and data administration for a travel agency.',
          solution: 'Developed a Travel Agency Dashboard with reservation management features and an admin panel.',
          objective: 'Provide a desktop interface for managing travel agency activities (reservations and administration).',
          technologies: ['Java Swing', 'MySQL'],
          category: 'academic',
        },
        {
          id: '4',
          name: 'Resilient Mechanism Dev (DigiCoser)',
          problem: 'Payment transactions on Android POS can fail; need to ensure reliability and fault tolerance in communication with the banking platform (gateway).',
          solution: 'Developed a resilient communication mechanism between an Android POS and a payment gateway to ensure integrity and success of operations.',
          objective: 'Ensure reliability and integrity of transactions by developing a robust communication mechanism.',
          technologies: ['Java', 'Android SDK', 'SQLite/Room', 'REST API', 'ISO8583'],
          category: 'personal',
        },
        {
          id: '5',
          name: 'Green Health Challenging (LeafSense)',
          problem: 'Diagnosis and management of olive tree diseases are difficult and manual for farmers, leading to crop losses.',
          solution: 'Created an AI solution (LeafSense) for automatic disease detection and an AI assistant providing recommendations to farmers.',
          objective: 'Enable early detection of olive tree diseases and offer support (predictive analysis and recommendations) to farmers.',
          technologies: ['AI System (LeafSense)', 'Machine Learning', 'Predictive Risk Analysis'],
          category: 'personal',
        },
        {
          id: '6',
          name: 'Coding Moon Challenge v3',
          problem: 'Making mathematics learning more interactive and engaging for students.',
          solution: 'Developed an interactive AI-based website for teaching mathematics, using a Pokémon dataset for gamification.',
          objective: 'Create a playful educational tool to improve engagement and learning of mathematics.',
          technologies: ['Web Development', 'AI'],
          category: 'personal',
        },
      ],
      experience: [
        {
          id: '1',
          title: 'Summer Intern',
          organization: 'DigiCoser',
          location: 'Sousse, Tunisia',
          description: 'Developed a resilient communication mechanism between an Android POS terminal and a payment gateway. Implemented secure data transmission and error handling protocols.',
          date: 'July 14, 2025 - Sept 12, 2025',
          skills: ['Java', 'Android SDK', 'SQLite/Room', 'REST API', 'ISO8583'],
          type: 'professional',
        },
        {
          id: '2',
          title: 'LeafSense - AI Solution for Agriculture',
          organization: 'Hackathon Project',
          location: 'Sousse, Tunisia',
          description: 'Developed an AI-powered solution for detecting olive tree diseases and created a virtual assistant to help farmers diagnose and treat crop issues.',
          date: '2025',
          skills: ['Python', 'TensorFlow', 'Computer Vision', 'Flutter', 'FastAPI'],
          type: 'personal',
        },
        {
          id: '3',
          title: 'Coding Moon Challenge v3',
          organization: 'Hackathon Participant',
          location: 'Sousse, Tunisia',
          description: 'Created an interactive educational website using AI to teach mathematics through a Pokémon-themed interface. Integrated gamification elements to enhance learning engagement.',
          date: 'Feb 22, 2025 - Feb 23, 2025',
          skills: ['React', 'OpenAI API', 'Node.js', 'Tailwind CSS', 'Gamification'],
          type: 'personal',
        },
      ],
      skills: {
        technical: ['Java', 'Python', 'C', 'PHP', 'JavaScript', 'HTML', 'CSS', 'Angular', 'Bootstrap', 'Spring Boot', 'MySQL', 'SQLite', 'MongoDB', 'Room', 'Machine Learning', 'Statistical Modeling', 'Data Processing & Analysis', 'SBERT', 'Adobe Photoshop', 'Adobe Illustrator', 'Blender', 'Adobe Premiere Pro', 'CapCut'],
        soft: ['Public Speaking', 'Adaptability', 'Problem Solving', 'Teamwork'],
        linguistic: ['English', 'French', 'Arabic'],
      },
      interests: {
        hobbies: ['Video Editing', 'Graphic Design', 'Cooking & Baking', 'Sports'],
        passions: ['Listening to Music', 'Travel & Exploration', 'Camping'],
        activities: ['ISITCom Google Club (Member)', 'SecurNets (Member)'],
      },
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      skills: 'Compétences',
      interests: "Centres d'intérêt",
      projects: 'Projets',
      experience: 'Expérience',
      documents: 'Documents',
      contact: 'Contact',
      chatbot: 'Chat IA',
    },
    home: {
      title: 'Bienvenue sur Mon E-Portfolio',
      subtitle: 'Découvrez mon parcours, mes compétences et mes passions. Je vous invite à explorer mon univers professionnel et à faire connaissance avec la personne derrière le travail.',
      navbarHint: 'Astuce : Cliquez sur le bouton de la page active pour masquer la barre de navigation. Cliquez en bas pour la faire réapparaître.',
    },
    about: {
      title: 'À Propos de Moi',
      intro: "Étudiante en 3ᵉ année de licence en informatique à l'ISITCom de Sousse, je suis passionnée par les possibilités infinies qu'offre la rencontre entre le développement web et l'intelligence artificielle appliquée.",
      journey: "Mon parcours se construit sur une base de rigueur académique et d'expérience pratique. À travers des projets universitaires, des initiatives personnelles et un stage professionnel chez DigiCoser, j'ai conçu des solutions concrètes — allant d'applications web intelligentes à des systèmes Android. Je me spécialise dans l'utilisation de l'IA pour relever des défis réels dans des domaines tels que le recrutement, l'agriculture et l'éducation, en plaçant toujours l'utilisateur final au cœur de la réflexion.",
      beyond: "Au-delà de l'écran, je cultive ma créativité et mon esprit d'équipe à travers le montage vidéo, le sport et le camping. Ces passions, loin d'être une simple parenthèse, nourrissent ma pensée, affinent mon approche des problèmes et me rappellent que les meilleures solutions, comme les meilleures équipes, naissent d'un mélange de passion, de curiosité et d'ouverture.",
    },
    skills: {
      title: 'Mes Compétences',
      subtitle: 'Un aperçu complet de mes capacités techniques et professionnelles.',
      technical: 'Compétences Techniques',
      soft: 'Compétences Interpersonnelles',
      linguistic: 'Compétences Linguistiques',
    },
    interests: {
      title: "Mes Centres d'Intérêt",
      subtitle: "Les passions et loisirs qui m'inspirent et me motivent.",
      hobbies: 'Hobbies',
      passions: 'Loisirs',
      activities: 'Vie Associative',
    },
    projects: {
      title: 'Mes Projets',
      subtitle: 'Une vitrine de mon travail et de mes réalisations.',
      viewProject: 'Voir le Projet',
      technologies: 'Technologies',
      academic: 'Projets Académiques',
      personal: 'Projets Personnels',
      problem: 'Problème',
      solution: 'Solution',
      objective: 'Objectif',
      learnedSkills: 'Compétences Acquises',
      inProgress: 'En Cours',
    },
    experience: {
      title: 'Mon Expérience',
      subtitle: 'Parcours professionnel et réalisations clés',
      present: 'Présent',
      professional: 'Professionnel',
      personal: 'Personnel',
    },
    documents: {
      title: 'Documents',
      subtitle: 'Téléchargez mes documents professionnels',
      cv: 'Curriculum Vitae',
      cvDesc: 'Téléchargez mon CV détaillé',
      coverLetter: 'Lettre de Motivation',
      coverLetterDesc: 'Consultez ma lettre de motivation',
      certifications: 'Certifications',
      download: 'Télécharger le PDF',
      view: 'Voir le Document',
      hints: {
        cv: 'Glissez verticalement pour basculer entre CV Papier et Vidéo',
        motivation: 'Double-cliquez pour télécharger',
        certifications: 'Glissez horizontalement pour parcourir • Double-cliquez pour télécharger',
      },
    },
    contact: {
      title: 'Me Contacter',
      subtitle: "J'aimerais beaucoup avoir de vos nouvelles. Remplissez le formulaire ci-dessous pour me contacter.",
      sendMessage: 'Envoyer un Message',
      getInTouch: 'Entrer en Contact',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'Email',
      message: 'Message',
      send: 'Envoyer le Message',
      newsletter: {
        title: 'Restez Informé',
        description: 'Abonnez-vous pour recevoir des mises à jour sur mes derniers projets et réalisations.',
        placeholder: 'votre.email@exemple.fr',
        subscribe: "S'abonner",
        subscribed: '✓ Abonné !',
        tryAsking: 'Essayez de demander :',
      },
      info: {
        title: 'Coordonnées',
        phone: 'Téléphone',
        emailLabel: 'Email',
        address: 'Adresse',
        connect: 'Connectez-vous avec moi',
        success: 'Message envoyé avec succès !',
        subscribeSuccess: "Merci ! Vous recevrez des mises à jour sur mes derniers travaux.",
      },
      placeholders: {
        firstName: 'Jean',
        lastName: 'Dupont',
        email: 'jean.dupont@exemple.fr',
        message: 'Votre message ici...',
      },
    },
    chatbot: {
      title: 'Posez-moi une Question',
      subtitle: "Je suis votre assistant amical ! Demandez-moi à propos de mes compétences, mon expérience, mes intérêts ou mes projets.",
      placeholder: 'Posez-moi une question...',
      tryAsking: 'Essayez de demander :',
      quickQuestions: [
        'Quelles sont vos compétences ?',
        'Parlez-moi de votre expérience',
        "Quels sont vos centres d'intérêt ?",
        'Montrez-moi vos projets',
      ],
      responses: {
        greeting: "👋 Bonjour ! Je suis là pour vous aider à en savoir plus sur moi ! Posez-moi des questions sur mes compétences, mon expérience, mes intérêts ou mes projets. Que souhaitez-vous savoir ?",
        skills: "🚀 J'ai un ensemble de compétences diversifié ! Mes compétences techniques incluent des langages de programmation comme Python, JavaScript et Java. Je maîtrise également des frameworks comme React, Node.js et diverses bases de données. J'adore apprendre de nouvelles technologies et rester à jour avec les tendances de l'industrie ! Souhaitez-vous en savoir plus sur un domaine spécifique ?",
        experience: "💼 J'ai une expérience professionnelle et personnelle ! Mon parcours comprend le travail sur des projets passionnants, la collaboration avec des équipes et l'amélioration continue de mon savoir-faire. J'ai relevé des défis en développement logiciel, résolution de problèmes et création de solutions innovantes. Voulez-vous en savoir plus sur un projet ou un rôle spécifique ?",
        interests: "✨ Je suis passionné par la technologie, l'innovation et l'apprentissage continu ! J'adore explorer de nouveaux concepts de programmation, contribuer à des projets open-source et rester curieux des technologies émergentes. En dehors du codage, j'apprécie [vos hobbies ici]. Qu'est-ce qui vous intéresse ?",
        projects: "🎨 J'ai travaillé sur des projets passionnants ! Des applications web aux solutions innovantes, chaque projet m'a appris quelque chose de précieux. Je me concentre sur la création d'applications conviviales, efficaces et visuellement attrayantes. Consultez ma page Projets pour voir mon travail en détail ! Y a-t-il un projet spécifique sur lequel vous aimeriez en savoir plus ?",
        contact: "📧 J'aimerais beaucoup échanger ! Vous pouvez me joindre via la page Contact où vous trouverez mon email, mes liens de réseaux sociaux et un formulaire de contact. Je suis toujours ouvert aux nouvelles opportunités, collaborations et conversations intéressantes. Construisons quelque chose d'incroyable ensemble !",
        education: "🎓 Mon parcours éducatif m'a fourni une solide base en informatique et en génie logiciel. Je crois en l'apprentissage continu, je suis donc toujours en train de suivre des cours, d'assister à des ateliers et d'explorer de nouvelles technologies pour élargir mes connaissances !",
        hello: "👋 Bonjour ! C'est génial de discuter avec vous ! Je suis là pour répondre à toutes vos questions sur mon parcours, mes compétences ou mes projets. Que souhaitez-vous savoir ?",
        thanks: "😊 De rien ! Je suis ravi d'aider. N'hésitez pas à me poser d'autres questions !",
        default: [
          "C'est une question intéressante ! 🤔 Je serais ravi de vous en dire plus sur mes compétences, mon expérience, mes intérêts ou mes projets. Quel domaine vous intéresse le plus ?",
          "Excellente question ! Je me spécialise dans les réponses sur mes compétences techniques, mon expérience professionnelle, mes intérêts personnels et mes projets. Que souhaitez-vous explorer ?",
          "Je suis là pour aider ! Demandez-moi à propos de mes compétences en programmation, mon expérience professionnelle, mes loisirs ou les projets que j'ai construits. Qu'est-ce qui attire votre attention ?",
        ],
      },
    },
    data: {
      projects: [
        {
          id: '1',
          name: 'Application Web de Recrutement Intelligent (SBERT)',
          problem: 'Le processus de recrutement est lent et subjectif, notamment l\'analyse et la classification manuelles de la pertinence des CV par rapport aux offres d\'emploi.',
          solution: 'Développement d\'une application de gestion du recrutement intégrant un module IA basé sur SBERT pour analyser automatiquement les CV, les classer et recommander les offres les plus adaptées.',
          objective: 'Optimiser le processus de recrutement en rendant l\'analyse des CV et le matching avec les offres rapides et objectifs.',
          technologies: ['Spring Boot', 'Angular', 'SBERT', 'IA'],
          category: 'academic',
        },
        {
          id: '2',
          name: 'Baladia+',
          problem: 'Accès inefficace aux services municipaux et aux informations citoyennes pour les résidents.',
          solution: 'Création d\'un site web municipal pour faciliter l\'accès aux services et l\'information citoyenne.',
          objective: 'Faciliter l\'accès des citoyens aux services municipaux et à l\'information publique.',
          technologies: ['HTML', 'CSS', 'JS', 'PHP', 'MySQL'],
          category: 'academic',
        },
        {
          id: '3',
          name: 'TravelAgencyDashboard',
          problem: 'Nécessité d\'un outil interne pour gérer efficacement les réservations et l\'administration des données d\'une agence de voyage.',
          solution: 'Développement d\'un Dashboard d\'agence de voyage avec des fonctionnalités de gestion des réservations et un panel admin.',
          objective: 'Fournir une interface de bureau pour la gestion des activités d\'une agence de voyage (réservations et administration).',
          technologies: ['Java Swing', 'MySQL'],
          category: 'academic',
        },
        {
          id: '4',
          name: 'Développement d\'un mécanisme résilient (DigiCoser)',
          problem: 'Les transactions de paiement sur TPE Android peuvent échouer; il faut assurer la fiabilité et la tolérance aux pannes de communication avec la plateforme bancaire (gateway).',
          solution: 'Développement d\'un mécanisme résilient de communication entre un TPE Android et une gateway de paiement pour garantir l\'intégrité et la réussite des opérations.',
          objective: 'Assurer la fiabilité et l\'intégrité des transactions en développant un mécanisme de communication robuste.',
          technologies: ['Java', 'Android SDK', 'SQLite/Room', 'API REST', 'ISO8583'],
          category: 'personal',
        },
        {
          id: '5',
          name: 'Green Health Challenging (LeafSense)',
          problem: 'Le diagnostic et la gestion des maladies des oliviers sont difficiles et manuels pour les agriculteurs, entraînant des pertes de récoltes.',
          solution: 'Création d\'une solution IA (LeafSense) pour la détection automatique des maladies et l\'établissement d\'un assistant IA fournissant des recommandations aux agriculteurs.',
          objective: 'Permettre la détection précoce des maladies des oliviers et offrir un soutien (analyse prédictive et recommandations) aux agriculteurs.',
          technologies: ['Système d\'IA (LeafSense)', 'Machine Learning', 'Analyse prédictive des risques'],
          category: 'personal',
        },
        {
          id: '6',
          name: 'Coding Moon Challenge v3',
          problem: 'Rendre l\'apprentissage des mathématiques plus interactif et engageant pour les élèves.',
          solution: 'Développement d\'un site web interactif basé sur l\'IA pour l\'enseignement des mathématiques, en utilisant un dataset Pokémon pour la ludification.',
          objective: 'Créer un outil éducatif ludique pour améliorer l\'engagement et l\'apprentissage des mathématiques.',
          technologies: ['Développement Web', 'IA'],
          category: 'personal',
        },
      ],
      experience: [
        {
          id: '1',
          title: 'Stagiaire d\'été',
          organization: 'DigiCoser',
          location: 'Sousse, Tunisie',
          description: 'Développement d\'un mécanisme de communication résilient entre un terminal de paiement Android (TPE) et une passerelle de paiement. Mise en œuvre de protocoles de transmission sécurisée et de gestion des erreurs.',
          date: '14 Juil 2025 - 12 Sept 2025',
          skills: ['Java', 'Android SDK', 'SQLite/Room', 'API REST', 'ISO8583'],
          type: 'professional',
        },
        {
          id: '2',
          title: 'LeafSense - Solution IA pour l\'Agriculture',
          organization: 'Projet Hackathon',
          location: 'Sousse, Tunisie',
          description: 'Développement d\'une solution basée sur l\'IA pour la détection des maladies des oliviers et création d\'un assistant virtuel pour aider les agriculteurs à diagnostiquer et traiter les problèmes de culture.',
          date: '2025',
          skills: ['Python', 'TensorFlow', 'Vision par Ordinateur', 'Flutter', 'FastAPI'],
          type: 'personal',
        },
        {
          id: '3',
          title: 'Coding Moon Challenge v3',
          organization: 'Participant Hackathon',
          location: 'Sousse, Tunisie',
          description: 'Création d\'un site web éducatif interactif utilisant l\'IA pour enseigner les mathématiques à travers une interface sur le thème Pokémon. Intégration d\'éléments de gamification pour améliorer l\'engagement d\'apprentissage.',
          date: '22 Fév 2025 - 23 Fév 2025',
          skills: ['React', 'OpenAI API', 'Node.js', 'Tailwind CSS', 'Gamification'],
          type: 'personal',
        },
      ],
      skills: {
        technical: ['Java', 'Python', 'C', 'PHP', 'JavaScript', 'HTML', 'CSS', 'Angular', 'Bootstrap', 'Spring Boot', 'MySQL', 'SQLite', 'MongoDB', 'Room', 'Machine Learning', 'Modélisation statistique', 'Traitement et analyse de données', 'SBERT', 'Adobe Photoshop', 'Adobe Illustrator', 'Blender', 'Adobe Premiere Pro', 'CapCut'],
        soft: ['Prise de parole en public', 'Adaptabilité', 'Résolution de problèmes', 'Travail en équipe'],
        linguistic: ['Anglais', 'Français', 'Arabe'],
      },
      interests: {
        hobbies: ['Montage Vidéo', 'Design Graphique', 'Cuisine et Pâtisserie', 'Sports'],
        passions: ['Écouter de la Musique', 'Voyage et Exploration', 'Camping'],
        activities: ['ISITCom Google Club (Membre)', 'SecurNets (Membre)'],
      },
    },
  },
};

type Translations = typeof translations.en;

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('language') as Language;
      if (saved) return saved;
    }
    return 'en';
  });

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'fr' : 'en';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
