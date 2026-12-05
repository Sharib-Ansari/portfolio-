import ansaarFeastShot from '../assets/projects/ansaar-feast.png';
import botxShot from '../assets/projects/botx.png';
import roadRescueShot from '../assets/projects/roadrescue.png';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface FocusHighlight {
  id: string;
  title: string;
  subtitle: string;
  icon: 'graduation' | 'server' | 'users';
}

export type SkillCategory =
  | 'Programming Languages'
  | 'Backend Development'
  | 'Frontend Development'
  | 'Design & HCI';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  accentColor: string;
  iconKey:
    | 'python'
    | 'javascript'
    | 'java'
    | 'cpp'
    | 'django'
    | 'html'
    | 'css'
    | 'design';
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl: string;
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: string;
  summary: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin';
  label: string;
  url?: string;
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
  };
  navigation: NavItem[];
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
    resumeUrl?: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    stat: {
      value: string;
      label: string;
    };
    focusCardTitle: string;
    focusHighlights: FocusHighlight[];
  };
  skills: {
    heading: string;
    items: SkillItem[];
  };
  projects: {
    heading: string;
    items: ProjectItem[];
  };
  education: EducationItem[];
  contact: ContactInfo;
  socials: SocialLink[];
}

export const portfolioData: PortfolioData = {
  meta: {
    title: 'Sharib Ansari | Developer Portfolio',
    description:
      'Portfolio of Sharib Ansari — MCA Candidate at COER University, Full-Stack Developer, and HCI Enthusiast building modern web applications.',
    author: 'Sharib Ansari',
  },
  brand: {
    initials: 'SA',
    name: 'Sharib Ansari',
  },
  navigation: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  hero: {
    availabilityLabel: 'MCA Candidate · Open to Opportunities',
    greeting: "Hi, I'm",
    name: 'Sharib Ansari',
    headlinePrimary: 'Turning Ideas Into',
    headlineAccent: 'Digital Experiences.',
    roles: ['MCA Candidate', 'Full-Stack Developer', 'HCI Enthusiast'],
    tagline:
      'I build modern web applications, explore emerging technologies, and create digital experiences with a focus on functionality, performance and thoughtful design.',
    primaryCta: {
      label: 'View Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Contact Me',
      href: '#contact',
    },
    resumeUrl: undefined,
  },
  about: {
    heading: 'About Me',
    paragraphs: [
      'I am an MCA student at COER with a strong foundation in backend programming and web development. My journey in tech is driven by a deep curiosity for how systems work under the hood and how they interact with users.',
      'Specializing in Python and Django, I build scalable architectures while maintaining a strong passion for Human-Computer Interaction (HCI). I believe that great software is not just about writing efficient code, but about creating inclusive and seamless experiences for everyone.',
    ],
    stat: {
      value: '3',
      label: 'Featured Projects',
    },
    focusCardTitle: 'Education & Focus',
    focusHighlights: [
      {
        id: 'edu-mca',
        title: 'MCA Candidate',
        subtitle: 'COER University',
        icon: 'graduation',
      },
      {
        id: 'focus-backend',
        title: 'Backend Engineering',
        subtitle: 'Python, Django, REST APIs',
        icon: 'server',
      },
      {
        id: 'focus-hci',
        title: 'HCI Enthusiast',
        subtitle: 'Human-Computer Interaction & UX',
        icon: 'users',
      },
    ],
  },
  skills: {
    heading: 'Technical Skills',
    items: [
      {
        id: 'python',
        name: 'Python',
        category: 'Programming Languages',
        accentColor: '#38BDF8',
        iconKey: 'python',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        category: 'Programming Languages',
        accentColor: '#FACC15',
        iconKey: 'javascript',
      },
      {
        id: 'java',
        name: 'Java',
        category: 'Programming Languages',
        accentColor: '#F87171',
        iconKey: 'java',
      },
      {
        id: 'cpp',
        name: 'C++',
        category: 'Programming Languages',
        accentColor: '#60A5FA',
        iconKey: 'cpp',
      },
      {
        id: 'django',
        name: 'Django',
        category: 'Backend Development',
        accentColor: '#4ADE80',
        iconKey: 'django',
      },
      {
        id: 'html',
        name: 'HTML',
        category: 'Frontend Development',
        accentColor: '#FB923C',
        iconKey: 'html',
      },
      {
        id: 'css',
        name: 'CSS',
        category: 'Frontend Development',
        accentColor: '#38BDF8',
        iconKey: 'css',
      },
      {
        id: 'ui-ux',
        name: 'UI/UX Design',
        category: 'Design & HCI',
        accentColor: '#F472B6',
        iconKey: 'design',
      },
    ],
  },
  projects: {
    heading: 'Featured Projects',
    items: [
      {
        id: 'roadrescue',
        category: 'Full-Stack Web Application',
        title: 'RoadRescue',
        description:
          'Smart emergency roadside assistance platform built to connect stranded motorists with nearby mechanics and spare parts shops. Features dedicated customer, mechanic, and shop dashboards, vehicle management, emergency request workflows, live Leaflet map tracking, and Socket.IO telemetry backed by Node.js, MongoDB Atlas, and JWT authentication.',
        techStack: [
          'React',
          'Node.js',
          'MongoDB Atlas',
          'Socket.IO',
          'Leaflet',
          'JWT',
        ],
        imageUrl: roadRescueShot,
        imageAlt:
          'RoadRescue — Smart Emergency Roadside Assistance web application interface',
        githubUrl: 'https://github.com/Sharib-Ansari/RoadRescue',
        liveUrl: 'https://road-rescue-omega.vercel.app',
        featured: true,
      },
      {
        id: 'ansaar-feast',
        category: 'Full-Stack Food Ordering Platform',
        title: 'Ansaar Feast',
        description:
          'Dark-themed online food ordering web application offering categorized dishes across nine cuisines, real-time dish search, customizable portion sizes and quantities, shopping cart state, user authentication, and order history backed by an Express REST API.',
        techStack: ['React', 'Bootstrap Dark', 'Material UI', 'Express.js'],
        imageUrl: ansaarFeastShot,
        imageAlt:
          'Ansaar Feast — Online food ordering web application hero and menu interface',
        githubUrl: undefined,
        liveUrl: 'https://ansaar-feast.vercel.app',
        featured: false,
      },
      {
        id: 'botx',
        category: 'Interactive Web Chatbot',
        title: 'BotX',
        description:
          'Playful, dark-themed conversational web assistant featuring an animated welcome screen, distinct user and bot message threads, async loading states, keyboard shortcuts, and client-side string-similarity intent matching for quick queries and utilities.',
        techStack: ['React 19', 'Vite', 'JavaScript', 'CSS'],
        imageUrl: botxShot,
        imageAlt:
          'BotX — Dark-themed interactive conversational assistant interface',
        githubUrl: undefined,
        liveUrl: 'https://botx-seven.vercel.app/',
        featured: false,
      },
    ],
  },
  education: [
    {
      id: 'coer-mca',
      degree: 'Master of Computer Applications (MCA)',
      institution: 'COER University',
      status: 'MCA Candidate',
      summary:
        'Focused on backend programming, Python and Django web architectures, REST APIs, and Human-Computer Interaction (HCI).',
    },
  ],
  contact: {
    heading: 'Get In Touch',
    description:
      "I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!",
    email: 'ansarisharib8445@gmail.com',
    phoneDisplay: '+91 8445538672',
    phoneHref: 'tel:+918445538672',
    location: 'India',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/Sharib-Ansari',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/sharib-ansari-ab0018324/',
    },
  ],
};
