export type SkillCategory = 'frontend' | 'backend' | 'aiml' | 'tools' | 'languages';

export interface Profile {
  name: string;
  headline: string;
  profilePicture: string;
  about: string;
  email: string;
  phone: string;
  location: string;
  resumeLink: string;
  github: string;
  linkedin: string;
  website: string;
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
  status: 'In Progress' | 'Completed' | 'Maintenance';
  featured: boolean;
  order: number;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  dates: string;
  description: string;
  skillsUsed: string[];
}

export interface Education {
  id: string;
  college: string;
  degree: string;
  cgpa: string;
  dates: string;
  description: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialLink: string;
  imageUrl: string;
}

export interface Achievement {
  id: string;
  title: string;
  date: string;
  description: string;
}

export interface ThemeSettings {
  accentColor: string; // e.g. '#FFD93D' or '#FF6B9E'
  fontSize: 'sm' | 'base' | 'lg';
  cardRadius: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  animationSpeed: 'slow' | 'normal' | 'fast';
  isDarkMode: boolean;
  templateId?: 'default' | 'retro-terminal' | 'bold-minimalist' | 'comic-pop';
}

export interface PortfolioData {
  profile: Profile;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  certificates: Certificate[];
  achievements: Achievement[];
  themeSettings: ThemeSettings;
}
