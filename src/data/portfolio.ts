import ansaarFeastShot from '../assets/projects/ansaar-feast.png';
import botxShot from '../assets/projects/botx.png';
import roadRescueShot from '../assets/projects/roadrescue.png';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface DevelopmentInterest {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'layers' | 'server' | 'cpu';
}

export type SkillCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'tools'
  | 'core-cs'
  | 'additional';

export interface SkillEntry {
  id: string;
  name: string;
  learningStatus?: 'Currently Learning' | 'Learning & Building';
}

export interface SkillCategoryGroup {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  accent: 'purple' | 'blue' | 'cyan';
  items: SkillEntry[];
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  description: string;
  implementationNote?: string;
  highlights: string[];
  techStack: string[];
  imageUrl: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl: string;
  featured: boolean;
}

export interface InternshipItem {
  id: string;
  organization: string;
  location: string;
  role: string;
  typeLabel: string;
  duration: string;
  summary: string;
  activities: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  affiliationOrLocation: string;
  duration: string;
  status: 'Pursuing' | 'Completed';
}

export interface CertificationAchievementItem {
  id: string;
  type: 'Competition Win' | 'Certification' | 'Boot Camp';
  title: string;
  organization: string;
  date?: string;
  highlightBadge?: string;
  projectTitle?: string;
  description: string;
  featured?: boolean;
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: 'Native' | 'Conversational';
}

export interface SocialLink {
  id: 'github' | 'linkedin';
  label: string;
  handle: string;
  url: string;
}

export interface ContactInfo {
  heading: string;
  description: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  location: string;
}

export interface PortfolioData {
  meta: {
    title: string;
    description: string;
    author: string;
  };
  brand: {
    initials: string;
    name: string;
    headline: string;
  };
  navigation: NavItem[];
  footerNavigation: NavItem[];
  hero: {
    availabilityLabel: string;
    greeting: string;
    name: string;
    headlinePrimary: string;
    headlineAccent: string;
    roles: string[];
    tagline: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    focusPillars: {
      primaryTitle: string;
      primarySub: string;
      stackTitle: string;
      stackSub: string;
      projectsTitle: string;
      projectsSub: string;
    };
    portraitCaption: string;
    portraitLocation: string;
  };
  about: {
    eyebrow: string;
    paragraphs: string[];
    careerObjective: string;
    academicStatus: string;
    featuredProjectCount: {
      value: string;
      label: string;
    };
    interests: DevelopmentInterest[];
  };
  skills: {
    eyebrow: string;
    subtitle: string;
    categories: SkillCategoryGroup[];
  };
  projects: {
    eyebrow: string;
    subtitle: string;
    items: ProjectItem[];
  };
  internship: InternshipItem;
  education: EducationItem[];
  certificationsAndAchievements: CertificationAchievementItem[];
  languages: LanguageItem[];
  contact: ContactInfo;
  socials: SocialLink[];
}

export const portfolioData: PortfolioData = {
  meta: {
    title: 'Sharib Ansari | Software Developer Portfolio',
    description:
      'Portfolio of Sharib Ansari — Software Developer | Java | JavaScript | MERN Stack. Pursuing MCA at COER University, seeking entry-level Software Developer opportunities.',
    author: 'Sharib Ansari',
  },
  brand: {
    initials: 'SA',
    name: 'Sharib Ansari',
    headline: 'Software Developer | Java | JavaScript | MERN Stack',
  },
  navigation: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  footerNavigation: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'experience', label: 'Internship', href: '#experience' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'achievements', label: 'Achievements', href: '#achievements' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  hero: {
    availabilityLabel: 'Pursuing MCA @ COER · Entry-Level Software Developer',
    greeting: "Hi, I'm",
    name: 'Sharib Ansari',
    headlinePrimary: 'Turning Ideas Into',
    headlineAccent: 'Digital Experiences.',
    roles: [
      'Software Developer',
      'Java & JavaScript Developer',
      'MERN Stack Learner',
      'MCA Candidate',
    ],
    tagline:
      'Seeking an entry-level Software Developer opportunity to apply technical knowledge, contribute to real-world web applications, and grow across full-stack and backend systems.',
    primaryCta: {
      label: 'View Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Contact Me',
      href: '#contact',
    },
    focusPillars: {
      primaryTitle: 'COER University',
      primarySub: 'MCA (2025 – Present)',
      stackTitle: 'Java & JS',
      stackSub: 'MERN Stack Learner',
      projectsTitle: '3 Featured',
      projectsSub: 'Live Web Projects',
    },
    portraitCaption: 'Software Developer · MERN Stack',
    portraitLocation: 'Haridwar, India',
  },
  about: {
    eyebrow: 'About Me',
    paragraphs: [
      "I am Sharib Ansari, currently pursuing my Master of Computer Applications (MCA) at COER University after completing a B.Sc. in Computer Science from Chinmaya Degree College (Hemvati Nandan Bahuguna University). My academic journey has given me a solid foundation in Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Computer Networks.",
      'I enjoy turning practical problems into working web applications using Java, JavaScript, Python, and PHP, while steadily building hands-on full-stack capabilities across React.js, Node.js, Express.js, MongoDB, and MySQL alongside Git, Linux, AWS, and Docker fundamentals.',
    ],
    careerObjective:
      'Seeking an entry-level Software Developer opportunity to apply technical knowledge, contribute to real-world software projects, and grow as a developer.',
    academicStatus: 'Master of Computer Applications (MCA), COER University — Pursuing',
    featuredProjectCount: {
      value: '3',
      label: 'Featured Projects',
    },
    interests: [
      {
        id: 'interest-web',
        title: 'Full-Stack Web Applications',
        description:
          'Building end-to-end interfaces and workflows with React.js, REST APIs, and structured data models.',
        icon: 'layers',
      },
      {
        id: 'interest-backend',
        title: 'Backend Development Journey',
        description:
          'Actively learning Node.js and Express.js alongside MongoDB and MySQL to power reliable server-side logic.',
        icon: 'server',
      },
      {
        id: 'interest-dsa',
        title: 'Programming & Problem Solving',
        description:
          'Strengthening foundations in Java, JavaScript, Python, OOP principles, and Data Structures & Algorithms.',
        icon: 'code',
      },
      {
        id: 'interest-infra',
        title: 'Tools, Cloud & DevOps Basics',
        description:
          'Working comfortably with Git, GitHub, VS Code, and Linux while learning AWS, Docker, and DevOps fundamentals.',
        icon: 'cpu',
      },
    ],
  },
  skills: {
    eyebrow: 'Technical Inventory',
    subtitle:
      'Verified languages, frameworks, core computer science foundations, and tools I use and actively learn — presented honestly without inflated proficiency scores.',
    categories: [
      {
        id: 'languages',
        title: 'Programming Languages',
        subtitle: 'Core languages for problem-solving and application logic',
        accent: 'purple',
        items: [
          { id: 'java', name: 'Java' },
          { id: 'javascript', name: 'JavaScript' },
          { id: 'python', name: 'Python' },
          { id: 'php', name: 'PHP' },
        ],
      },
      {
        id: 'frontend',
        title: 'Frontend Development',
        subtitle: 'Responsive layouts and component-based web UIs',
        accent: 'blue',
        items: [
          { id: 'html', name: 'HTML' },
          { id: 'css', name: 'CSS' },
          { id: 'bootstrap', name: 'Bootstrap' },
          {
            id: 'react',
            name: 'React.js',
            learningStatus: 'Learning & Building',
          },
        ],
      },
      {
        id: 'backend',
        title: 'Backend Development',
        subtitle: 'Server-side JavaScript & REST APIs (active learning track)',
        accent: 'cyan',
        items: [
          {
            id: 'nodejs',
            name: 'Node.js',
            learningStatus: 'Currently Learning',
          },
          {
            id: 'expressjs',
            name: 'Express.js',
            learningStatus: 'Currently Learning',
          },
        ],
      },
      {
        id: 'databases',
        title: 'Databases',
        subtitle: 'NoSQL document stores and relational SQL databases',
        accent: 'purple',
        items: [
          { id: 'mongodb', name: 'MongoDB' },
          { id: 'mysql', name: 'MySQL' },
        ],
      },
      {
        id: 'tools',
        title: 'Tools & Platforms',
        subtitle: 'Version control, environments, and cloud tooling',
        accent: 'blue',
        items: [
          { id: 'git', name: 'Git' },
          { id: 'github', name: 'GitHub' },
          { id: 'vscode', name: 'Visual Studio Code' },
          { id: 'linux', name: 'Linux' },
          { id: 'aws', name: 'AWS' },
          { id: 'docker', name: 'Docker' },
        ],
      },
      {
        id: 'core-cs',
        title: 'Core Computer Science Concepts',
        subtitle: 'Academic foundations supporting software architecture',
        accent: 'cyan',
        items: [
          { id: 'dsa', name: 'Data Structures and Algorithms' },
          { id: 'oop', name: 'Object-Oriented Programming' },
          { id: 'dbms', name: 'Database Management Systems' },
          { id: 'os', name: 'Operating Systems' },
          { id: 'cn', name: 'Computer Networks' },
        ],
      },
      {
        id: 'additional',
        title: 'Additional Knowledge',
        subtitle: 'Foundational infrastructure and deployment concepts',
        accent: 'purple',
        items: [
          { id: 'devops-fundamentals', name: 'DevOps Fundamentals' },
          { id: 'cloud-fundamentals', name: 'Cloud Computing Fundamentals' },
        ],
      },
    ],
  },
  projects: {
    eyebrow: 'Selected Work',
    subtitle:
      'Three real web applications built and deployed online — showcasing full-stack architecture, interactive interfaces, and practical problem-solving.',
    items: [
      {
        id: 'roadrescue',
        category: 'Full-Stack Emergency Roadside Assistance Platform',
        title: 'RoadRescue',
        description:
          'Emergency roadside assistance platform designed to help motorists whose bikes or cars break down while travelling. Connects stranded drivers with nearby mechanics and spare-parts shops through role-specific workflows, request lifecycle tracking, and map-driven discovery.',
        implementationNote:
          'Multi-role React client integrated with an Express/Node.js REST API, MongoDB Atlas, JWT authentication, Leaflet map discovery, and Socket.IO telemetry.',
        highlights: [
          'Customer, mechanic, and spare-parts shop dashboards',
          'Location & Leaflet map-based nearby mechanic discovery',
          'Emergency requests with accept/reject & mechanic reassignment',
          'Real-time GPS tracking & Socket.IO telemetry',
          'Vehicle management, spare-parts discovery & checkout',
          'Role-based JWT authentication',
        ],
        techStack: [
          'React',
          'Node.js',
          'Express.js',
          'MongoDB Atlas',
          'JWT',
          'Socket.IO',
          'Leaflet',
        ],
        imageUrl: roadRescueShot,
        imageAlt:
          'RoadRescue — Full-Stack Emergency Roadside Assistance Platform live web screenshot',
        githubUrl: 'https://github.com/Sharib-Ansari/RoadRescue',
        liveUrl: 'https://road-rescue-omega.vercel.app',
        featured: true,
      },
      {
        id: 'ansaar-feast',
        category: 'Full-Stack Food Delivery Application',
        title: 'AnsaarFeast',
        description:
          'Full-stack food delivery web application enabling users to browse categorized dishes, filter menus with real-time search, customize portion sizes, manage their cart, authenticate securely, place orders, and review past order history.',
        highlights: [
          'Categorized menu browsing & real-time dish search',
          'Portion customization & interactive cart management',
          'JWT authentication, order placement & order history',
          'Express.js REST API with MongoDB data persistence',
        ],
        techStack: [
          'MongoDB',
          'Express.js',
          'React.js',
          'Node.js',
          'JavaScript',
          'JWT',
          'REST API',
          'Bootstrap',
        ],
        imageUrl: ansaarFeastShot,
        imageAlt:
          'AnsaarFeast — Full-Stack Food Delivery Application live web screenshot',
        githubUrl: undefined,
        liveUrl: 'https://ansaar-feast.vercel.app',
        featured: false,
      },
      {
        id: 'botx',
        category: 'Interactive Web Chatbot',
        title: 'BotX',
        description:
          'Web-based interactive chatbot offering a clean conversational UI for sending and receiving messages with asynchronous loading feedback, keyboard shortcuts, and client-side intent matching powered by the Supersimpledev chatbot library.',
        highlights: [
          'Interactive conversational message thread UI',
          'Client-side conversation state & async response flow',
          'Loading-state feedback & keyboard shortcuts (Enter/Escape)',
          'Supersimpledev chatbot library with client-side matching',
        ],
        techStack: ['React.js', 'JavaScript', 'HTML', 'CSS'],
        imageUrl: botxShot,
        imageAlt:
          'BotX — Interactive Web Chatbot live web screenshot',
        githubUrl: undefined,
        liveUrl: 'https://botx-seven.vercel.app/',
        featured: false,
      },
    ],
  },
  internship: {
    id: 'coer-summer-internship',
    organization: 'COER University',
    location: 'Roorkee, Uttarakhand',
    role: 'Internship Trainee (Summer Internship)',
    typeLabel: 'Academic Summer Internship',
    duration: 'June 2026 – July 2026',
    summary:
      'Completed structured technical training exercises covering algorithmic problem solving, core web scripting, introductory machine learning, DevOps concepts, and quantitative aptitude.',
    activities: [
      'Practised Data Structures and Algorithms',
      'JavaScript',
      'DevOps',
      'Machine Learning',
      'Quantitative Aptitude',
    ],
  },
  education: [
    {
      id: 'coer-mca',
      institution: 'COER University',
      qualification: 'Master of Computer Applications (MCA)',
      affiliationOrLocation: 'Roorkee, Uttarakhand',
      duration: '2025 – Present',
      status: 'Pursuing',
    },
    {
      id: 'chinmaya-bsc',
      institution: 'Chinmaya Degree College',
      qualification: 'B.Sc. Computer Science',
      affiliationOrLocation: 'Hemvati Nandan Bahuguna University',
      duration: '2022 – 2025',
      status: 'Completed',
    },
    {
      id: 'balmandir-12',
      institution: 'Balmandir Senior Secondary School',
      qualification: 'Class XII (PCM)',
      affiliationOrLocation: 'CBSE',
      duration: '2021 – 2022',
      status: 'Completed',
    },
    {
      id: 'udaishwar-10',
      institution: 'Udaishwar Public School',
      qualification: 'Class X',
      affiliationOrLocation: 'CBSE',
      duration: '2019 – 2020',
      status: 'Completed',
    },
  ],
  certificationsAndAchievements: [
    {
      id: 'lyria-ai-winner',
      type: 'Competition Win',
      title: 'Lyria AI Music Competition Winner',
      organization: 'COER University',
      highlightBadge: '1st Place · Out of 100 Students',
      projectTitle: 'UNMUTED VOICES',
      description:
        'Secured first place among 100 participating students by creating an AI-powered Hindi/Hinglish rap project using Google Gemini and Lyria.',
      featured: true,
    },
    {
      id: 'infosys-java',
      type: 'Certification',
      title: 'Programming using Java',
      organization: 'Infosys Springboard',
      date: 'May 2026',
      description:
        'Completed an online course covering Java programming fundamentals.',
      featured: false,
    },
    {
      id: 'iit-madras-esp32',
      type: 'Boot Camp',
      title: 'Boot Camp: Reverse Engineering and Automation with ESP32',
      organization: 'COER University in collaboration with IIT Madras',
      date: 'May 2026',
      description:
        'Attended a boot camp covering reverse engineering and ESP32-based automation.',
      featured: false,
    },
  ],
  languages: [
    { id: 'hindi', name: 'Hindi', proficiency: 'Native' },
    { id: 'english', name: 'English', proficiency: 'Conversational' },
    { id: 'urdu', name: 'Urdu', proficiency: 'Conversational' },
  ],
  contact: {
    heading: 'Get In Touch',
    description:
      'Actively seeking entry-level Software Developer opportunities and internships. Feel free to reach out directly via email, phone, or LinkedIn.',
    email: 'ansarisharib8445@gmail.com',
    phoneDisplay: '+91 8445538672',
    phoneHref: 'tel:+918445538672',
    location: 'Haridwar, Uttarakhand, India',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/Sharib-Ansari',
      url: 'https://github.com/Sharib-Ansari',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/sharib-ansari-ab0018324',
      url: 'https://www.linkedin.com/in/sharib-ansari-ab0018324/',
    },
  ],
};
