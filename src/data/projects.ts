export type ProjectCategory =
  | 'All'
  | 'Full-Stack'
  | 'AI/ML'
  | 'Python & Backend'
  | 'Cybersecurity'
  | 'Other';

export type LiveDemoStatus = 'live' | 'none';

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  shortTagline: string;
  description: string;
  problemSolved: string;
  myRole?: string;
  category: Exclude<ProjectCategory, 'All'>;
  secondaryCategories?: Exclude<ProjectCategory, 'All'>[];
  featured: boolean;
  featuredRank?: number;
  flagshipBadge?: string;
  technologies: string[];
  features: string[];
  screenshots: ProjectScreenshot[];
  githubUrl: string;
  liveUrl?: string;
  liveStatus: LiveDemoStatus;
  statusNote?: string;
  previewType:
    | 'wpis'
    | 'bookcore'
    | 'artdocai'
    | 'exportpilot'
    | 'smartqr'
    | 'authlab'
    | 'olms'
    | 'securehire'
    | 'default';
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'AI/ML',
  'Python & Backend',
  'Cybersecurity',
  'Other',
];

export const PROJECTS: ProjectItem[] = [
  // ==========================================
  // FEATURED FLAGSHIP PROJECTS (Top 4)
  // ==========================================
  {
    id: 'wpis',
    name: 'Wildlife Population Intelligence System (WPIS)',
    shortTagline: 'AI-Powered Wildlife Monitoring & Biodiversity Conservation Platform',
    description:
      'An AI-powered platform for wildlife monitoring and biodiversity conservation developed during the Infosys Springboard Virtual Internship 7.0. Combines computer vision and audio-analysis technologies for wildlife image and bird-audio analysis, and was presented on behalf of my batch during the final demonstration.',
    problemSolved:
      'Enables conservation teams to automate wildlife species identification from camera-trap imagery and field audio recordings instead of manual inspection.',
    myRole:
      'AI Intern — Built full-stack React, FastAPI, and PostgreSQL modules, integrated YOLOv11/OpenCV image detection and BirdNET/Librosa audio analysis, and presented the project on behalf of my batch to the Infosys Springboard panel.',
    category: 'AI/ML',
    secondaryCategories: ['Full-Stack', 'Python & Backend'],
    featured: true,
    featuredRank: 1,
    flagshipBadge: 'Final Panel Demo — Infosys Springboard 7.0',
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
    features: [
      'Wildlife image and video detection using YOLOv11 and OpenCV',
      'Bird-audio analysis and species classification via BirdNET and Librosa',
      'Full-stack React, FastAPI, and PostgreSQL architecture with JWT authentication',
      'Containerized deployment with Docker and Microsoft Azure Container Apps',
    ],
    screenshots: [
      {
        src: '/screenshots/wpis/wpis_analysis.jpg',
        caption: 'WPIS Wildlife Image Analysis & Ingestion Interface',
      },
    ],
    githubUrl: 'https://github.com/AARTI756/Wildlife-population-intelligence-system',
    liveUrl: 'https://wpis-frontend.redcliff-0f9ed6b0.malaysiawest.azurecontainerapps.io/',
    liveStatus: 'live',
    previewType: 'wpis',
  },
  {
    id: 'bookcore',
    name: 'BookCore – Cloud-Based Library Management System',
    shortTagline: 'Full-Stack Cloud Library & Inventory Platform',
    description:
      'A full-stack cloud library management platform enabling users to search, borrow, and return books seamlessly while administrators manage inventory, track borrowing analytics, and monitor user activity in real time.',
    problemSolved:
      'Replaces manual library registers with a real-time cloud catalog, automated borrowing/return tracking, and visual inventory analytics.',
    myRole: 'Full-Stack Developer — Designed and built React UI, Firebase Firestore/Auth/Storage integration, and Chart.js analytics.',
    category: 'Full-Stack',
    featured: true,
    featuredRank: 2,
    flagshipBadge: 'Live on Vercel',
    technologies: [
      'React',
      'Tailwind CSS',
      'Firebase Firestore',
      'Firebase Authentication',
      'Firebase Storage',
      'Chart.js',
      'Vercel',
    ],
    features: [
      'Real-time book catalog search, borrowing, and return workflows',
      'Role-based admin dashboard for inventory & user activity management',
      'Interactive monthly borrowing analytics powered by Chart.js',
      'Google OAuth & Firebase Authentication with cloud storage integration',
    ],
    screenshots: [
      { src: '/screenshots/bookcore/live_home.png', caption: 'BookCore Live Home & Staff Pick Showcase' },
      { src: '/screenshots/bookcore/repo_1.png', caption: 'BookCore Catalog & Recommendations View' },
      { src: '/screenshots/bookcore/repo_2.png', caption: 'Borrowing & User Interface Screen' },
      { src: '/screenshots/bookcore/repo_3.png', caption: 'Admin Inventory & Activity View' },
      { src: '/screenshots/bookcore/repo_4.png', caption: 'Library Analytics & Reporting' },
    ],
    githubUrl: 'https://github.com/AARTI756/bookcore',
    liveUrl: 'https://bookcore.vercel.app/',
    liveStatus: 'live',
    previewType: 'bookcore',
  },
  {
    id: 'artdocai',
    name: 'ArtDocAI – Intelligent Document Suite',
    shortTagline: 'AI-Powered Document Analysis & Insight Extraction',
    description:
      'An intelligent document processing suite built with React, TypeScript, and Vite that leverages the Google Gemini API to analyze documents, generate concise summaries, and extract structured insights.',
    problemSolved:
      'Helps students and professionals quickly extract insights, translate, interpret diagrams, and chat with dense documents in one unified workspace.',
    myRole: 'Creator & Frontend Engineer — Built the React + TypeScript SPA and integrated the Google Gemini API across 5 AI modules.',
    category: 'AI/ML',
    secondaryCategories: ['Full-Stack'],
    featured: true,
    featuredRank: 3,
    flagshipBadge: 'Live on Vercel',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Google Gemini API'],
    features: [
      '5 AI modules: Chat with PDF, AI Calculator, Diagram Interpreter, Translator & Code Interpreter',
      'AI-powered summarization, key insight extraction, and content generation',
      'Google Gemini API integration with structured prompt pipelines',
      'Responsive TypeScript frontend deployed on Vercel',
    ],
    screenshots: [
      { src: '/screenshots/artdocai/live_home.png', caption: 'ArtDocAI Landing & 5-Tool AI Suite' },
      { src: '/screenshots/artdocai/live_chat.png', caption: 'Chat with PDF / Document Workspace' },
      { src: '/screenshots/artdocai/live_calc.png', caption: 'AI Calculator Module Interface' },
    ],
    githubUrl: 'https://github.com/AARTI756/artdocai',
    liveUrl: 'https://artdocai.vercel.app/',
    liveStatus: 'live',
    previewType: 'artdocai',
  },
  {
    id: 'exportpilot',
    name: 'ExportPilot – International Buyer Intelligence & Export CRM',
    shortTagline: 'Potential Overseas Prospect Discovery & Export Outreach CRM',
    description:
      'A full-stack international buyer intelligence and export CRM platform designed to discover, enrich, classify and organize potential overseas buyers, with prospect management and email outreach capabilities.',
    problemSolved:
      'Streamlines fragmented B2B export lead research by unifying multi-provider prospect discovery, deduplication, and SMTP outreach in one workspace.',
    myRole: 'Full-Stack Developer — Built React 19 + TypeScript frontend, Express API, multi-provider discovery adapters, and SMTP outreach workflows.',
    category: 'Full-Stack',
    secondaryCategories: ['AI/ML'],
    featured: true,
    featuredRank: 4,
    flagshipBadge: 'Live on Vercel',
    technologies: [
      'React 19',
      'TypeScript',
      'Node.js',
      'Express.js',
      'PostgreSQL / SQLite',
      'Tailwind CSS',
      'Recharts',
      'Nodemailer',
      'PapaParse',
    ],
    features: [
      'Multi-provider prospect discovery integrating SerpApi, Apify, and Google Places/Maps-related adapters where implemented',
      'Potential prospect enrichment, classification, duplicate detection, search history & database management',
      'SMTP-based email outreach with configurable sender settings, bulk email workflows & attachments where implemented',
      'CSV export via PapaParse and interactive dashboard analytics with Recharts',
    ],
    screenshots: [
      { src: '/screenshots/exportpilot/live_home.png', caption: 'ExportPilot Workspace Authentication & Entry View' },
    ],
    githubUrl: 'https://github.com/AARTI756/ExportPilot',
    liveUrl: 'https://export-pilot.vercel.app/',
    liveStatus: 'live',
    previewType: 'exportpilot',
  },

  // ==========================================
  // COMPLETE PROJECT COLLECTION (16 Total)
  // ==========================================
  {
    id: 'smart-qr',
    name: 'Smart QR Intelligence – Secure QR Generator & Scanner',
    shortTagline: 'Machine-Vision QR Security, Phishing Detection & Analytics',
    description:
      'A machine-vision-based QR web application featuring secure QR generation, real-time scanning, OpenCV preprocessing, YOLOv8 detection, and intelligent phishing URL classification.',
    problemSolved:
      'Protects users from malicious QR redirects by combining phishing URL detection with password-protected, expiring, and one-time QR codes.',
    category: 'Cybersecurity',
    secondaryCategories: ['AI/ML', 'Python & Backend'],
    featured: false,
    technologies: ['Python', 'Flask', 'OpenCV', 'YOLOv8', 'SQLite', 'HTML5', 'CSS3', 'Bootstrap'],
    features: [
      'Token-based authentication and password-protected QR codes',
      'Configurable expiry timestamps and one-time QR access controls',
      'Phishing URL detection and intelligent QR content classification',
      'OpenCV image preprocessing, real-time decoding, and scan analytics',
    ],
    screenshots: [
      { src: '/screenshots/smart-qr/repo_1.png', caption: 'Smart QR Intelligence Generated Output & Vision Preview' },
    ],
    githubUrl: 'https://github.com/AARTI756/qr_onlinehosted',
    liveUrl: 'https://qr-onlinehosted.onrender.com',
    liveStatus: 'live',
    statusNote: 'Live on Render',
    previewType: 'smartqr',
  },
  {
    id: 'authlab',
    name: 'AuthLab – Smart Authentication Testing & Security Platform',
    shortTagline: 'Authentication Vulnerability & Compliance Assessment Tool',
    description:
      'A web security assessment SPA built for the "El Banco Bank" Web Application Security PBL problem statement. Evaluates authentication weaknesses, brute-force resilience, MFA/OTP handling, and regulatory policy compliance.',
    problemSolved:
      'Provides an interactive security lab to test password policies, simulate brute-force/dictionary attacks, and benchmark against NIST, PCI DSS, and CIS standards.',
    category: 'Cybersecurity',
    secondaryCategories: ['Python & Backend'],
    featured: false,
    technologies: ['Python', 'Flask', 'JavaScript', 'HTML5', 'CSS3', 'SQLite', 'Pytest'],
    features: [
      'Password strength analyser, brute-force & dictionary attack simulator',
      '3-step MFA/OTP verification flow, account lockout & retry handling',
      'Compliance assessment against NIST SP 800-63B, PCI DSS v4.0, CIS v8, AD & AWS IAM',
      'Persistent SQLite security audit trail, web security checks & report export',
    ],
    screenshots: [
      {
        src: '/screenshots/authlab/authlab_mfa.png',
        caption: 'AuthLab Multi-Factor Authentication (MFA) 3-Step Demo',
      },
    ],
    githubUrl: 'https://github.com/AARTI756/AuthLab',
    liveUrl: 'https://authlab-ssfj.onrender.com',
    liveStatus: 'live',
    statusNote: 'Live on Render',
    previewType: 'authlab',
  },
  {
    id: 'full-olms',
    name: 'Offer Letter Management System (Full-Stack OLMS)',
    shortTagline: 'HR Workflow Automation & Offer Generation Platform',
    description:
      'Full-stack HR workflow automation platform contributed to during the UptoSkills AI/ML Internship for candidate tracking, role-based approvals, template-based offer letter generation, password security/reset flows, and SMTP email delivery.',
    problemSolved:
      'Automates multi-stage HR offer creation, approval routing, and secure candidate communication.',
    myRole:
      'AI/ML Intern — Contributed offer letter research/templates, role-specific UI workflows, password security & reset/forgot-password flows, and SMTP email integration.',
    category: 'Full-Stack',
    featured: false,
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'Tailwind CSS',
      'Docker',
    ],
    features: [
      'Role-based access across Recruiter, HR Manager, Finance, Admin, and Candidate',
      'Industry-specific offer letter templates, validity management, and approval workflows',
      'Password security, forgot-password/reset workflows, and SMTP email delivery',
      'Containerized deployment setup with Docker and Prisma ORM',
    ],
    screenshots: [
      {
        src: '/screenshots/full-olms/olms_template.jpg',
        caption: 'OLMS Offer & Appointment Letter Template Editor',
      },
    ],
    githubUrl: 'https://github.com/AARTI756/full_OLMS',
    liveStatus: 'none',
    previewType: 'olms',
  },
  {
    id: 'figma-olms',
    name: 'OLMS Role-Based UI/UX Prototype',
    shortTagline: 'Multi-Stakeholder Hiring & Offer Workflow Interface',
    description:
      'Interactive React + TypeScript frontend prototype translating Figma designs into dedicated dashboards for Recruiters, HR Managers, Finance, Administrators, and Candidates.',
    problemSolved:
      'Visualizes end-to-end hiring and offer approval workflows across five organizational roles before full backend integration.',
    myRole: 'UI/UX & Frontend Contributor — Designed Figma prototypes and implemented role-based React + Tailwind dashboards.',
    category: 'Full-Stack',
    featured: false,
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Figma'],
    features: [
      'Five distinct role-specific dashboards with interactive role switching',
      'Hiring pipeline visualization, compensation review, and approval flows',
      'Candidate offer acceptance/rejection and document submission screens',
    ],
    screenshots: [
      { src: '/screenshots/figma-olms/repo_1.png', caption: 'OLMS Role-Based Dashboard Prototype' },
      { src: '/screenshots/figma-olms/repo_2.png', caption: 'Recruiter & Candidate Pipeline View' },
      { src: '/screenshots/figma-olms/repo_3.png', caption: 'Offer Letter Template & Workflow Screen' },
      { src: '/screenshots/figma-olms/repo_4.png', caption: 'HR & Finance Approval Interface' },
      { src: '/screenshots/figma-olms/repo_5.png', caption: 'Candidate Offer Acceptance View' },
      { src: '/screenshots/figma-olms/repo_6.png', caption: 'Administrator System Overview' },
    ],
    githubUrl: 'https://github.com/AARTI756/figma_UI-UX_OLMS',
    liveStatus: 'none',
    statusNote: 'UI/UX Frontend Prototype',
    previewType: 'default',
  },
  {
    id: 'securehire',
    name: 'SecureHire – OWASP-Hardened Recruitment Portal',
    shortTagline: 'Secure Job Recruitment Platform with RBAC & JWT',
    description:
      'A web application security engineering project implementing OWASP security best practices for a job recruitment portal, including server-side JWT verification, RBAC, and documented security testing.',
    problemSolved:
      'Demonstrates practical defenses against broken access control, weak authentication, and injection vulnerabilities in recruitment portals.',
    category: 'Cybersecurity',
    secondaryCategories: ['Full-Stack'],
    featured: false,
    technologies: ['JavaScript', 'React', 'Node.js', 'Express.js', 'JWT', 'CSS3'],
    features: [
      'JWT authentication with strict server-side token verification',
      'Role-Based Access Control (RBAC) separating candidates and recruiters',
      'Input sanitization, secure headers, and OWASP security test documentation',
    ],
    screenshots: [
      { src: '/screenshots/securehire/live_home.png', caption: 'SecureHire Live Recruitment Portal Interface' },
    ],
    githubUrl: 'https://github.com/AARTI756/securehire-web-security',
    liveUrl: 'https://securehire-web-security.vercel.app',
    liveStatus: 'live',
    statusNote: 'Live on Vercel',
    previewType: 'securehire',
  },
  {
    id: 'blockchain-doc-integrity',
    name: 'Blockchain Document Integrity & Tampering Detection',
    shortTagline: 'Decentralized SHA-256 Hash Registry on Ethereum',
    description:
      'An immutable, privacy-preserving document verification system that computes SHA-256 hashes client-side via Web Crypto API and registers only the 32-byte hash on an Ethereum smart contract.',
    problemSolved:
      'Detects even single-byte tampering in academic certificates or legal documents without exposing private document contents on-chain.',
    category: 'Cybersecurity',
    secondaryCategories: ['Full-Stack'],
    featured: false,
    technologies: ['Solidity', 'Hardhat', 'React', 'JavaScript', 'Web Crypto API', 'CSS3'],
    features: [
      'Browser-side SHA-256 hashing so original documents never leave the device',
      'Solidity (^0.8.20) smart contract registry for tamper-evident verification',
      'Zero-gas public document integrity verification against on-chain hashes',
    ],
    screenshots: [],
    githubUrl: 'https://github.com/AARTI756/Blockchain-Document-Integrity',
    liveStatus: 'none',
    previewType: 'default',
  },
  {
    id: 'agribot',
    name: 'AgriBot – Smart AI Agriculture Assistant',
    shortTagline: 'Context-Aware Farming Guidance with Gemini & Weather Data',
    description:
      'An AI agriculture assistant combining Google Gemini with live weather data and image analysis to deliver crop-specific guidance and multi-chat conversation management for farmers.',
    problemSolved:
      'Delivers accessible, weather-aware crop advisory and plant issue analysis in a multi-session conversational interface.',
    category: 'AI/ML',
    secondaryCategories: ['Full-Stack'],
    featured: false,
    technologies: ['React 19', 'TypeScript', 'Node.js', 'Express.js', 'Google Gemini API', 'Tailwind CSS'],
    features: [
      'Multi-chat system with persistent browser localStorage history',
      'Crop-specific advisory powered by Google Gemini and image analysis',
      'Live weather integration for context-aware agricultural recommendations',
    ],
    screenshots: [
      { src: '/screenshots/agribot/repo_1.png', caption: 'AgriBot AI Chat & Crop Advisory Interface' },
      { src: '/screenshots/agribot/repo_2.png', caption: 'AgriBot Weather & Image Analysis Workflow' },
    ],
    githubUrl: 'https://github.com/AARTI756/AgriBot',
    liveStatus: 'none',
    previewType: 'default',
  },
  {
    id: 'load-balancer',
    name: 'Predictive Server Load Balancer (ML + Fuzzy Logic)',
    shortTagline: 'Hybrid Soft Computing & Real-Time Flask Dashboard',
    description:
      'A 3rd-year Computer Engineering hybrid load balancing system combining Random Forest load prediction and Fuzzy Logic scaling decisions with a real-time Flask + Chart.js monitoring dashboard.',
    problemSolved:
      'Replaces reactive threshold-based server scaling with proactive ML load forecasting and fuzzy-logic decisioning.',
    category: 'AI/ML',
    secondaryCategories: ['Python & Backend'],
    featured: false,
    technologies: ['Python', 'Scikit-learn', 'Fuzzy Logic', 'Flask', 'Chart.js', 'psutil'],
    features: [
      'Random Forest & Logistic Regression load prediction (LOW / MEDIUM / HIGH)',
      'Fuzzy Logic inference engine for proactive scaling decisions',
      'Live CPU, memory, and load-average monitoring via psutil and Chart.js',
    ],
    screenshots: [
      { src: '/screenshots/load-balancer/repo_1.png', caption: 'Actual vs Predicted Server Load Chart' },
      { src: '/screenshots/load-balancer/repo_3.png', caption: 'Real-Time CPU Trend & Load Monitoring' },
      { src: '/screenshots/load-balancer/repo_5.png', caption: 'Fuzzy Logic Output & Scaling Trend' },
      { src: '/screenshots/load-balancer/repo_6.png', caption: 'Integrated CPU & Scaling Decisions' },
    ],
    githubUrl: 'https://github.com/AARTI756/load-balancer',
    liveStatus: 'none',
    previewType: 'default',
  },
  {
    id: 'distributed-bank',
    name: 'Smart Distributed Banking System (2PC)',
    shortTagline: 'Multi-Branch Replication & Two-Phase Commit Protocol',
    description:
      'A distributed computing banking system demonstrating database replication, fault tolerance, atomic transactions, and the Two-Phase Commit (2PC) protocol across independent branch nodes.',
    problemSolved:
      'Prevents inconsistent account balances across distributed bank branches using atomic Two-Phase Commit coordination.',
    category: 'Python & Backend',
    featured: false,
    technologies: ['Python', 'Flask', 'Streamlit', 'SQLite', 'Pandas', 'Docker'],
    features: [
      'Independent branch database nodes (Mumbai, Delhi, Replica) with local state',
      'Two-Phase Commit (2PC) coordinator ensuring atomic cross-branch transfers',
      'Flask REST bridge paired with an interactive Streamlit operations dashboard',
    ],
    screenshots: [
      { src: '/screenshots/distributed-bank/repo_1.png', caption: 'Distributed Banking System Streamlit Dashboard' },
      { src: '/screenshots/distributed-bank/repo_2.png', caption: 'Multi-Branch Transaction & Replication View' },
      { src: '/screenshots/distributed-bank/repo_3.png', caption: 'Two-Phase Commit Operations Log' },
    ],
    githubUrl: 'https://github.com/AARTI756/bank',
    liveStatus: 'none',
    previewType: 'default',
  },
  {
    id: 'campus-placement-portal',
    name: 'DevOps-Enabled Campus Placement Tracking Portal',
    shortTagline: 'Spring Boot Placement MVP with Docker & CI/CD',
    description:
      'An MVP campus placement tracking portal built for a college DevOps project, demonstrating containerization, Maven builds, and database-backed placement drive management.',
    problemSolved:
      'Centralizes student placement drives, company records, and containerized CI/CD workflows.',
    category: 'Full-Stack',
    secondaryCategories: ['Other'],
    featured: false,
    technologies: ['Java 17', 'Spring Boot', 'Spring Data JPA', 'Thymeleaf', 'PostgreSQL', 'Docker', 'Maven'],
    features: [
      'Dashboard tracking total students, recruiting companies, and active drives',
      'Server-rendered Thymeleaf + Bootstrap UI backed by PostgreSQL',
      'Containerized workflow with Docker Compose and GitHub Actions CI',
    ],
    screenshots: [
      {
        src: '/screenshots/campus-placement-portal/jenkins_pipeline.png',
        caption: 'CampusPlacementPortal Jenkins CI/CD Pipeline & Selenium UI Tests',
      },
    ],
    githubUrl: 'https://github.com/AARTI756/CampusPlacementPortal',
    liveStatus: 'none',
    previewType: 'default',
  },
  {
    id: 'company-network',
    name: 'Enterprise Company Network Design & Simulation',
    shortTagline: 'Multi-Floor VLANs, Firewalls, DMZ & Remote Access',
    description:
      'Computer Networks mini-project designing and simulating an enterprise-grade multi-department network topology in Cisco Packet Tracer with segmented VLANs, firewalls, DMZ servers, and remote access.',
    problemSolved:
      'Isolates department traffic and public-facing services using VLAN segmentation, perimeter firewalls, and a DMZ.',
    category: 'Cybersecurity',
    secondaryCategories: ['Other'],
    featured: false,
    technologies: ['Cisco Packet Tracer', 'VLANs', 'Firewalls', 'DMZ', 'Networking'],
    features: [
      'Department-segmented VLAN architecture across multiple floors',
      'Perimeter firewall rules, DMZ server isolation, and remote access routing',
      'Full technical project report and interactive .pkt simulation topology',
    ],
    screenshots: [
      { src: '/screenshots/company-network/repo_1.png', caption: 'Cisco Packet Tracer Enterprise Topology' },
      { src: '/screenshots/company-network/repo_2.png', caption: 'Department VLAN & Firewall Segmentation' },
      { src: '/screenshots/company-network/repo_3.png', caption: 'DMZ & Remote Access Verification' },
    ],
    githubUrl: 'https://github.com/AARTI756/company-network',
    liveStatus: 'none',
    previewType: 'default',
  },
  {
    id: 'password-manager',
    name: 'CLI Password Manager (Bash + GPG)',
    shortTagline: 'Encrypted Command-Line Credential Vault',
    description:
      'A lightweight command-line password manager written in Bash using GPG encryption and master-password protection to store, search, and generate strong passwords.',
    problemSolved:
      'Provides a zero-dependency local CLI vault for encrypting and managing credentials with GPG.',
    category: 'Cybersecurity',
    secondaryCategories: ['Other'],
    featured: false,
    technologies: ['Bash', 'Shell', 'GPG Encryption', 'Linux CLI'],
    features: [
      'GPG-encrypted credential storage protected by a master password',
      'Add, view, search, and delete stored credentials from the terminal',
      'Built-in random password generator',
    ],
    screenshots: [
      {
        src: '/screenshots/password-manager/cli_vault.jpg',
        caption: 'CLI Password Manager Terminal Vault & Stored Credentials View',
      },
    ],
    githubUrl: 'https://github.com/AARTI756/password-manager',
    liveStatus: 'none',
    previewType: 'default',
  },
  {
    id: 'taskflow-pro',
    name: 'TaskFlow Pro – Smart Task Manager',
    shortTagline: 'Animated React & TypeScript Task & Priority Organizer',
    description:
      'An advanced task management application built with React, TypeScript, Tailwind CSS, and Framer Motion offering categorization, priority levels, due dates, real-time search/filtering, progress tracking, and local persistence.',
    problemSolved:
      'Helps users organize daily work, personal, and study tasks with visual deadline tracking and completion progress.',
    category: 'Full-Stack',
    featured: false,
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lucide React', 'Vite'],
    features: [
      'Add, edit, and delete tasks across Work, Personal, Study, and Other categories',
      'High, Medium, and Low priority levels with due-date deadline tracking',
      'Real-time search, category/priority/status filtering, and completion progress bar',
      'Light/dark theme toggle and automatic localStorage persistence',
    ],
    screenshots: [
      { src: '/screenshots/taskflow-pro/repo_1.png', caption: 'TaskFlow Pro Main Dashboard' },
      { src: '/screenshots/taskflow-pro/repo_2.png', caption: 'Task Creation & Priority Controls' },
      { src: '/screenshots/taskflow-pro/repo_3.png', caption: 'Filtering & Progress Tracking View' },
      { src: '/screenshots/taskflow-pro/repo_4.png', caption: 'Responsive Task Management Interface' },
    ],
    githubUrl: 'https://github.com/AARTI756/to-do-tasks',
    liveStatus: 'none',
    previewType: 'default',
  },
];
