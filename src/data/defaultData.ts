import { PortfolioData } from '../types';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: {
    name: "Alex Brutal",
    headline: "Creative Full-Stack Developer crafting high-impact Neo-Brutalist digital experiences",
    profilePicture: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400",
    about: "Hey! I'm Alex. I specialize in building web applications that break the mold of typical boring corporate interfaces. I combine standard web engineering with bold typography, heavy offset shadows, and playful micro-animations. When I'm not coding, I'm probably experimenting with experimental layout systems, sketching brutalist vector art, or brewing extremely strong coffee.",
    email: "alex.brutal@dev.io",
    phone: "+1 (555) 019-2834",
    location: "San Francisco, CA",
    resumeLink: "https://example.com/alex-brutal-resume.pdf",
    github: "https://github.com/alexbrutal",
    linkedin: "https://linkedin.com/in/alexbrutal",
    website: "https://alexbrutal.dev"
  },
  skills: [
    { id: "s1", name: "React 19 & Next.js", category: "frontend", level: 95 },
    { id: "s2", name: "Tailwind CSS", category: "frontend", level: 98 },
    { id: "s3", name: "Framer Motion", category: "frontend", level: 90 },
    { id: "s4", name: "TypeScript", category: "languages", level: 88 },
    { id: "s5", name: "Node.js & Express", category: "backend", level: 85 },
    { id: "s6", name: "PostgreSQL", category: "backend", level: 80 },
    { id: "s7", name: "Gemini AI Integration", category: "aiml", level: 75 },
    { id: "s8", name: "Docker", category: "tools", level: 70 },
    { id: "s9", name: "Figma (Brutalist Protyping)", category: "tools", level: 92 },
    { id: "s10", name: "English (Native)", category: "languages", level: 100 }
  ],
  projects: [
    {
      id: "p1",
      title: "PortfolioForge CMS",
      description: "A gorgeous, high-impact, completely local Neo-Brutalist portfolio builder. Featuring real-time responsive previews, modular CRUD interfaces, theme customizations, and quick-keys. Developed as a tribute to raw structural web aesthetics.",
      technologies: ["React", "Tailwind CSS", "React Router", "Framer Motion", "localStorage"],
      githubUrl: "https://github.com/alexbrutal/portfolioforge",
      liveUrl: "https://portfolioforge.dev",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600&h=400",
      status: "Completed",
      featured: true,
      order: 1
    },
    {
      id: "p2",
      title: "BrutalCalc Skeuomorphic",
      description: "A skeuomorphic canvas-based mathematical layout calculator designed with high tactile physical-like clicking feedback, audio synthesis, and raw high-contrast color theory. Built to challenge typical sleek iOS calculator layouts.",
      technologies: ["React", "CSS Variables", "Web Audio API"],
      githubUrl: "https://github.com/alexbrutal/brutalcalc",
      liveUrl: "https://brutalcalc.io",
      imageUrl: "https://images.unsplash.com/photo-1587141744103-b2940a401315?auto=format&fit=crop&q=80&w=600&h=400",
      status: "Completed",
      featured: true,
      order: 2
    },
    {
      id: "p3",
      title: "NeoBoard Real-time Canvas",
      description: "A collaborative drawing whiteboard that utilizes server-authoritative coordinate states and local caches to enable smooth real-time sketching with extremely low delay. Features brutalist UI frames, bold markers, and vector layers.",
      technologies: ["HTML5 Canvas", "WebSockets", "Node.js", "Redis"],
      githubUrl: "https://github.com/alexbrutal/neoboard",
      liveUrl: "https://neoboard.co",
      imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600&h=400",
      status: "In Progress",
      featured: false,
      order: 3
    }
  ],
  experience: [
    {
      id: "exp1",
      company: "Brutal Studio Inc.",
      role: "Lead Creative Developer",
      dates: "Jan 2024 - Present",
      description: "Architecting interactive digital products, promotional microsites, and customized CRM frontends utilizing non-traditional layouts and bold design systems. Directed a small cross-functional agile squad of 4 developers.",
      skillsUsed: ["React", "Framer Motion", "Tailwind CSS", "Interaction Design"]
    },
    {
      id: "exp2",
      company: "WebCraft Solutions",
      role: "Junior Frontend Developer",
      dates: "Jun 2022 - Dec 2023",
      description: "Collaborated on moving legacy multi-page architectures into modular React single-page frameworks. Enhanced responsive visual rendering speeds by 30% through optimization of image payloads and client caching.",
      skillsUsed: ["JavaScript", "React", "CSS", "Vite", "Git"]
    }
  ],
  education: [
    {
      id: "edu1",
      college: "Brutal Arts University",
      degree: "Bachelor of Creative Computing",
      cgpa: "9.8 / 10.0",
      dates: "2018 - 2022",
      description: "Focused on human-computer interaction, visual arts, and structural database designs. Graduated with Honors."
    }
  ],
  certificates: [
    {
      id: "c1",
      title: "Advanced Interaction Design Certification",
      issuer: "Brutal Academy",
      date: "August 2023",
      credentialLink: "https://example.com/credentials/c1",
      imageUrl: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&q=80&w=400&h=300"
    }
  ],
  achievements: [
    {
      id: "a1",
      title: "Won #1 Brutalism UI/UX Web Design Award 2025",
      date: "Nov 2025",
      description: "Awarded by the Creative Web Society for designing the most outstanding raw layout design interface."
    },
    {
      id: "a2",
      title: "Built 'raw-brutal.css' with 10k+ stars on GitHub",
      date: "Feb 2024",
      description: "Created a pure utilities stylesheet for compiling solid black outline structures quickly, heavily adopted by the web community."
    }
  ],
  themeSettings: {
    accentColor: "#FFD93D", // Yellow
    fontSize: "base",
    cardRadius: "xl", // 20px
    animationSpeed: "normal",
    isDarkMode: false,
    templateId: "default"
  }
};
