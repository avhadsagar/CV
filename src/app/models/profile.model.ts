export interface NavItem {
  id: string;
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
  description: string;
  technologies: string[];
  contributions: string[];
  icon: string;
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
  shortIntro: string;
  about: string;
  strength: string;
  profileImage: string;
  cvPath: string;
  cvFileName: string;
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
