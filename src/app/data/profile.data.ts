import { ProfileData } from '../models/profile.model';

export const PROFILE: ProfileData = {
  name: 'Sagar Avhad',
  title: 'Software Developer',
  shortIntro:
    'Passionate web developer skilled in Angular and front-end technologies, with experience on job portal and education LMS projects.',
  about:
    'I am a passionate web developer skilled in Angular and front-end technologies. I have worked on projects related to job portals and education LMS. I like to build teams, collaborate effectively, and manage them to deliver successful projects. I aim to grow as a developer while building applications that make systems more efficient.',
  strength:
    'I have strong knowledge of front-end development and a continuous eagerness to learn new technologies.',
  profileImage: 'images/profile.jpg',
  cvPath: 'resume/Sagar-Avhad-Resume.pdf',
  cvFileName: 'Sagar-Avhad-Resume.pdf',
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
    { name: 'Angular', icon: 'pi pi-desktop' },
    { name: 'JavaScript', icon: 'pi pi-code' },
    { name: 'React.js', icon: 'pi pi-sync' },
    { name: 'HTML5', icon: 'pi pi-file' },
    { name: 'CSS3', icon: 'pi pi-palette' },
    { name: 'Bootstrap', icon: 'pi pi-th-large' },
    { name: 'PrimeNG', icon: 'pi pi-star' },
    { name: 'SQL', icon: 'pi pi-database', note: 'Basic' },
    { name: 'Next.js', icon: 'pi pi-globe', note: 'Basic' },
    { name: 'GitHub', icon: 'pi pi-github' },
    { name: 'GitLab', icon: 'pi pi-server' },
    { name: 'Bitbucket', icon: 'pi pi-cloud' },
  ],
  experience: [
    {
      company: 'International-SimplifyVMS (Vendor Management System)',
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
      company: 'External — International LMS (Learning Management System)',
      position: 'Software Developer',
      startDate: '',
      endDate: '',
      technologies: [],
      responsibilities: [
        'Worked on an international Learning Management System (LMS) project, contributing to both backend and frontend development.',
      ],
    },
  ],
  projects: [
    {
      name: 'Simplify VMS — Custom Field Module',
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
      description:
        'International Learning Management System project with contributions across backend and frontend development.',
      technologies: [],
      contributions: [
        'Contributed to both backend and frontend development for an international LMS.',
      ],
      icon: 'pi pi-book',
    },
  ],
  education: [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      period: 'Jan 2023 – Aug 2025',
    },
  ],
};
