import { ProfileData } from '../models/profile.model';

export const PROFILE: ProfileData = {
  name: 'Sagar Avhad',
  title: 'Software Developer | Prompt Engineer',
  roles: [
    'Software Developer',
    'Prompt Engineer',
    'Angular & React Developer',
    'Full-Stack Web Developer',
  ],
  availability: 'Open to Opportunities',
  shortIntro:
    'Passionate software developer and prompt engineer skilled in Angular, React.js, Next.js, and Node.js, with experience on job portal, education LMS, and enterprise management projects.',
  about:
    'I am a passionate web developer skilled in Angular and front-end technologies. I have worked on projects related to job portals and education LMS. I like to build teams, collaborate effectively, and manage them to deliver successful projects. I aim to grow as a developer while building applications that make systems more efficient.',
  strength:
    'I have strong knowledge of front-end development and a continuous eagerness to learn new technologies.',
  profileImage: 'images/image%20my.jpg',
  cvPath: 'resume/Sagar%20Avhad%20Resume%20(2).pdf',
  cvFileName: 'Sagar Avhad Resume (2).pdf',
  stats: [
    { value: '5+', label: 'Key Projects' },
    { value: '20+', label: 'Skills & Tools' },
    { value: '3+', label: 'Core Frameworks' },
    { value: '2026', label: 'BCA Graduate' },
  ],
  contact: {
    email: 'avhadsagar341@gmail.com',
    phone: '+91 93227 33639',
    phoneHref: 'tel:+919322733639',
    location: 'Sinnar, 422606, Nashik',
    linkedinUrl: 'https://www.linkedin.com/in/sagar-avhad-b933ba2a4',
  },
  languages: ['English', 'Hindi', 'Marathi'],
  additionalSkills: ['Team Leader', 'Time Management', 'Self Motivated'],
  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
  socialLinks: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/sagar-avhad-b933ba2a4',
      icon: 'pi pi-linkedin',
      external: true,
    },
    {
      label: 'Email',
      href: 'mailto:avhadsagar341@gmail.com',
      icon: 'pi pi-envelope',
    },
    {
      label: 'Call',
      href: 'tel:+919322733639',
      icon: 'pi pi-phone',
    },
  ],
  skills: [
    { name: 'Angular', icon: 'pi pi-desktop', category: 'Frontend' },
    { name: 'JavaScript', icon: 'pi pi-code', category: 'Frontend' },
    { name: 'TypeScript', icon: 'pi pi-file-edit', category: 'Frontend' },
    { name: 'React.js', icon: 'pi pi-sync', category: 'Frontend' },
    { name: 'Next.js', icon: 'pi pi-globe', category: 'Frontend' },
    { name: 'HTML5', icon: 'pi pi-file', category: 'Frontend' },
    { name: 'CSS3', icon: 'pi pi-palette', category: 'Frontend' },
    { name: 'Bootstrap', icon: 'pi pi-th-large', category: 'Frontend' },
    { name: 'PrimeNG', icon: 'pi pi-star', category: 'Frontend' },
    { name: 'UI Design', icon: 'pi pi-window-maximize', category: 'Frontend' },
    { name: 'Node.js', icon: 'pi pi-bolt', category: 'Backend & DB' },
    { name: 'REST APIs', icon: 'pi pi-share-alt', category: 'Backend & DB' },
    { name: 'SQL', icon: 'pi pi-database', category: 'Backend & DB' },
    { name: 'PostgreSQL', icon: 'pi pi-table', category: 'Backend & DB' },
    { name: 'Prompt Engineering', icon: 'pi pi-sparkles', category: 'AI & Prompt' },
    { name: 'LLM Workflows', icon: 'pi pi-microchip-ai', category: 'AI & Prompt' },
    { name: 'AI-Assisted Dev', icon: 'pi pi-bolt', category: 'AI & Prompt' },
    { name: 'GitHub', icon: 'pi pi-github', category: 'Tools & Git' },
    { name: 'GitLab', icon: 'pi pi-server', category: 'Tools & Git' },
    { name: 'Bitbucket', icon: 'pi pi-cloud', category: 'Tools & Git' },
  ],
  experience: [
    {
      company: 'International — Simplify VMS (Vendor Management System)',
      position: 'Software Developer',
      startDate: 'Jun 2025',
      endDate: 'Present',
      technologies: ['Angular'],
      responsibilities: [
        'Contributed to the Custom Field Module, which allows organizations to collect additional job-related information.',
        'Worked on a platform that enables organizations, institutes, and companies to create job programs and manage the hiring process involving Super Admin, MSP, Client, Vendor, and Candidates.',
      ],
    },
    {
      company: 'External 1 — International LMS (Learning Management System)',
      position: 'Software Developer',
      startDate: '',
      endDate: '',
      technologies: [],
      responsibilities: [
        'Involved in an international Learning Management System (LMS) project, contributing to both backend and frontend development.',
      ],
    },
    {
      company: 'External 2 — Activity Management Portal',
      position: 'Software Developer',
      startDate: '',
      endDate: '',
      technologies: ['Angular', 'TypeScript', 'Node.js', 'HTML', 'CSS', 'REST API'],
      responsibilities: [
        'Worked on an educational web application designed for students from Grade 1 to Grade 10.',
        'Contributed to frontend development using Angular, TypeScript, HTML, and CSS.',
        'Developed backend functionality using Node.js.',
        'Worked on REST API integration, feature development, and bug fixing to improve application functionality.',
      ],
    },
    {
      company: 'External 3 — BoardView (Enterprise Management Platform)',
      position: 'Software Developer',
      startDate: '',
      endDate: '',
      technologies: ['React.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'REST API'],
      responsibilities: [
        'Contributed to frontend development using React.js, JavaScript, TypeScript, HTML, and CSS.',
        'Worked on multiple modules, including HRMS, School Management, Exam Management, KRA Management, and Storage Management.',
        'Developed and enhanced user interfaces, integrated REST APIs, and implemented role-based permissions, pagination, filters, and tab-based navigation.',
        'Worked on exam evaluation, result management, data export functionality, UI improvements, and resolving functional bugs to enhance application performance and user experience.',
      ],
    },
    {
      company: 'External 4 — Website Development',
      position: 'Software Developer',
      startDate: '',
      endDate: '',
      technologies: ['Next.js'],
      responsibilities: [
        'Worked on website development using Next.js, contributing to both frontend and backend development.',
        'Designed and developed responsive user interfaces, implemented website functionality, and worked on backend logic and API integration.',
        'Focused on improving UI/UX, application performance, and overall website functionality.',
      ],
    },
  ],
  projects: [
    {
      name: 'Simplify VMS — Custom Field Module',
      category: 'Angular',
      featured: true,
      description:
        'Vendor Management System work focused on collecting extra job-related information and supporting a multi-role hiring workflow.',
      technologies: ['Angular'],
      contributions: [
        'Contributed to the Custom Field Module for additional job-related data collection.',
        'Supported hiring-process flows across Super Admin, MSP, Client, Vendor, and Candidates.',
      ],
      icon: 'pi pi-briefcase',
    },
    {
      name: 'International LMS',
      category: 'Full-Stack',
      description:
        'International Learning Management System project with contributions across backend and frontend development.',
      technologies: ['Frontend', 'Backend'],
      contributions: [
        'Contributed to both backend and frontend development for an international LMS.',
      ],
      icon: 'pi pi-book',
    },
    {
      name: 'Activity Management Portal',
      category: 'Full-Stack',
      description:
        'Educational web application designed for students from Grade 1 to Grade 10.',
      technologies: ['Angular', 'TypeScript', 'Node.js', 'HTML', 'CSS', 'REST API'],
      contributions: [
        'Built frontend features using Angular, TypeScript, HTML, and CSS.',
        'Developed backend functionality with Node.js, integrated REST APIs, and resolved bugs.',
      ],
      icon: 'pi pi-graduation-cap',
    },
    {
      name: 'BoardView',
      category: 'React / Next.js',
      description:
        'Enterprise management platform spanning HRMS, School, Exam, KRA, and Storage Management modules.',
      technologies: ['React.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'REST API'],
      contributions: [
        'Implemented role-based permissions, pagination, filters, and tab-based navigation.',
        'Worked on exam evaluation, result management, data export, UI improvements, and bug fixes.',
      ],
      icon: 'pi pi-sitemap',
    },
    {
      name: 'Website Development (Next.js)',
      category: 'React / Next.js',
      description:
        'Full-stack website development with responsive user interfaces, backend logic, and API integration.',
      technologies: ['Next.js'],
      contributions: [
        'Contributed to both frontend and backend development.',
        'Focused on UI/UX, application performance, and overall website functionality.',
      ],
      icon: 'pi pi-globe',
    },
  ],
  education: [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      period: 'Jan 2023 – Aug 2026',
    },
  ],
};
