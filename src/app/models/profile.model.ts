export type SkillCategory = 'Frontend' | 'Backend & DB' | 'AI & Prompt' | 'Tools & Git';

export type ProjectCategory = 'Angular' | 'React / Next.js' | 'Full-Stack';

export interface NavItem {
  id: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
  external?: boolean;
}

export interface SkillItem {
  name: string;
  icon: string;
  category: SkillCategory;
  note?: string;
}

export interface ExperienceItem {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  technologies: string[];
  responsibilities: string[];
}

export interface ProjectItem {
  name: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  contributions: string[];
  icon: string;
  featured?: boolean;
  githubUrl?: string;
  demoUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution?: string;
  period: string;
  status?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  linkedinUrl?: string;
  githubUrl?: string;
}

export interface ProfileData {
  name: string;
  title: string;
  roles: string[];
  availability?: string;
  shortIntro: string;
  about: string;
  strength: string;
  profileImage: string;
  cvPath: string;
  cvFileName: string;
  stats: StatItem[];
  contact: ContactInfo;
  languages: string[];
  additionalSkills: string[];
  navItems: NavItem[];
  socialLinks: SocialLink[];
  skills: SkillItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
}
