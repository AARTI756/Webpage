export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  duration?: string;
  highlightBadge?: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialNote?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const PERSONAL_INFO = {
  name: 'Aarti Sakpal',
  shortLogo: 'AS',
  title: 'Computer Engineering Student | Full-Stack Developer | Python & AI/ML Enthusiast',
  location: 'Dombivli, Maharashtra, India',
  email: 'asakpal756@gmail.com',
  phone: '+91 7900198711',
  linkedin: 'https://www.linkedin.com/in/aarti-sakpal-3690482b3/',
  github: 'https://github.com/AARTI756',
  availability: 'Open to Opportunities',
  resumePath: '/resume/Aarti_Sakpal_Resume.pdf',
  heroHeading: "Hi, I'm Aarti Sakpal.",
  heroSubheading: 'Building intelligent applications and meaningful digital experiences.',
  heroSupporting:
    'Computer Engineering student passionate about full-stack development, Python and AI-powered solutions.',
};

export const ABOUT_PARAGRAPHS = [
  'I am a Computer Engineering student at Vidyalankar Institute of Technology, Mumbai (CGPA 9.5), with hands-on experience in full-stack development, Python, AI/ML and database-driven applications.',
  'I enjoy transforming ideas into practical software solutions, building intuitive user interfaces, integrating REST APIs and developing applications that solve real-world problems.',
  'Through internships at UptoSkills and Infosys Springboard as well as independent projects, I have gained experience working with modern frontend frameworks, backend technologies, databases, cloud platforms and AI-powered integrations.',
  'I am detail-oriented, analytical and enthusiastic about learning new technologies. I believe in delivering quality work, collaborating effectively and continuously improving my technical skills.',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infosys-springboard',
    role: 'AI Intern',
    company: 'Infosys Springboard Virtual Internship 7.0',
    period: 'July 2026 – August 2026',
    duration: '8 Weeks',
    highlightBadge: 'Final Panel Presenter — Batch Representative',
    summary:
      'Developed the Wildlife Population Intelligence System (WPIS), an AI-powered platform for wildlife monitoring and biodiversity conservation, and presented the project on behalf of my batch during the final demonstration.',
    responsibilities: [
      'Developed the Wildlife Population Intelligence System (WPIS), an AI-powered platform for wildlife monitoring and biodiversity conservation.',
      'Worked on the full-stack application using React, Python, FastAPI and PostgreSQL.',
      'Integrated computer vision and audio-analysis technologies for wildlife image and bird-audio analysis.',
      'Presented my project on behalf of my batch during the final demonstration to the Infosys Springboard panel.',
    ],
    technologies: [
      'React.js',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'JWT',
      'YOLOv11',
      'OpenCV',
      'BirdNET',
      'Librosa',
      'Docker',
      'Azure',
    ],
  },
  {
    id: 'uptoskills',
    role: 'AI/ML Intern',
    company: 'UptoSkills',
    period: 'March 2026 – June 2026',
    highlightBadge: 'Intern of the Month — April 2026',
    summary:
      'Contributed to the Offer Letter Management System (OLMS) across research, role-based UI workflows, security features, and email functionality, and was recognized as Intern of the Month for April 2026.',
    responsibilities: [
      'Performed research and analysis of offer letter structures, formats and industry-specific requirements.',
      'Explored different offer letter features and workflows based on user roles and organizational requirements.',
      'Contributed to the development of different offer letter templates for various roles and requirements.',
      'Worked on role-specific UI functionality and frontend workflows for the Offer Letter Management System.',
      'Contributed to security-related functionality, including password security and password reset/forgot-password workflows.',
      'Worked on SMTP-based email functionality for sending emails through the application.',
      'Participated in UI/UX prototyping using Figma and full-stack feature development.',
      'Collaborated through Git/GitHub and Agile development practices.',
    ],
    technologies: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Tailwind CSS',
      'Git',
      'GitHub',
      'Figma',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'vit',
    degree: 'B.Tech in Computer Engineering',
    institution: 'Vidyalankar Institute of Technology, Mumbai',
    period: '2023 – 2027',
    score: 'CGPA: 9.5',
    details:
      'Coursework and hands-on engineering across Data Structures, Algorithms, DBMS, Computer Networks, Operating Systems, Web Application Security, Machine Learning, and Soft Computing.',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Pragati College of Arts & Commerce',
    period: '2023',
    score: '72%',
    details: 'Completed Higher Secondary education with a focus on Science and Mathematics.',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Chandresh Lodha Memorial School',
    period: '2021',
    score: '93.60%',
    details: 'Strong academic foundation with distinction across core subjects.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cisco-cyber',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    year: '2026',
    credentialNote: 'Network defense, threat landscape & security fundamentals',
  },
  {
    id: 'simplilearn-ml',
    title: 'Getting Started with Machine Learning Algorithms',
    issuer: 'Simplilearn SkillUp',
    year: '2026',
    credentialNote: 'Supervised & unsupervised learning foundations',
  },
  {
    id: 'lt-ml-python',
    title: 'Machine Learning with Python',
    issuer: 'L&T Skill Trainers Academy',
    year: '2025',
    credentialNote: '60-hour intensive hands-on program',
  },
  {
    id: 'infosys-se',
    title: 'Software Engineering',
    issuer: 'Infosys Springboard',
    year: '2025',
    credentialNote: 'SDLC, agile engineering & software design principles',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages for systems, web apps, and data workflows.',
    skills: ['Python', 'SQL', 'TypeScript', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Responsive, accessible, and component-driven interfaces.',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'REST APIs, authentication, and server-side business logic.',
    skills: ['FastAPI', 'Flask', 'Express.js', 'Node.js'],
  },
  {
    id: 'databases-cloud',
    title: 'Databases & Cloud',
    description: 'Relational, NoSQL, BaaS, and cloud container deployments.',
    skills: [
      'PostgreSQL',
      'SQLite',
      'Firebase Firestore',
      'Firebase Auth',
      'Firebase Storage',
      'Vercel',
      'Microsoft Azure',
    ],
  },
  {
    id: 'aiml',
    title: 'AI / ML & Computer Vision',
    description: 'Applied vision, audio intelligence, LLM APIs, and data science.',
    skills: [
      'OpenCV',
      'Google Gemini API',
      'Exploratory Data Analysis',
      'Feature Engineering',
      'YOLOv11',
      'BirdNET',
      'Librosa',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    description: 'Version control, prototyping, containerization, and notebooks.',
    skills: ['Git', 'GitHub', 'Streamlit', 'Jupyter Notebook', 'Figma', 'Docker'],
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'intern-of-month',
    title: 'Intern of the Month — April 2026',
    organization: 'UptoSkills',
    description:
      'Recognized for contributions to offer letter templates, role-based UI workflows, password security, and SMTP email functionality on the Offer Letter Management System (OLMS).',
  },
  {
    id: 'infosys-panel',
    title: 'Final Panel Demonstration — Batch Representative',
    organization: 'Infosys Springboard Virtual Internship 7.0',
    description:
      'Selected to present the Wildlife Population Intelligence System (WPIS) on behalf of my batch during the final demonstration to the Infosys Springboard panel.',
  },
];
