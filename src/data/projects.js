import { asset } from '@/lib/utils';

const projects = [
  {
    title: 'QMB Talent Assesment',
    description: 'Designed and developed a full-stack talent assessment platform to streamline recruitment and employee evaluation processes. Implemented secure authentication, role-based access control, RESTful APIs, database management, and production deployment on Ubuntu Linux VPS using CyberPanel. ',
    image: asset('project/qmb-talent-assesment.png'),
    tags: ['Varcel','React.js','Javascript'],
    category: ['Frontend', 'Full Stack'],
    demo: 'https://www.qmbtalentassesment.com'
  },
  {
    title: 'Panel Admin QMB Talent Assesment',
    description: 'Designed and developed a full-stack talent assessment platform to streamline recruitment and employee evaluation processes. Implemented secure authentication, role-based access control, RESTful APIs, database management, and production deployment on Ubuntu Linux VPS using CyberPanel. ',
    image: asset('project/panel-admin-qmb.png'),
    tags: ['Laravel','ResFull API','Mysql, Filament'],
    category: ['Backend', 'Full Stack'],
    demo: 'https://www.qmbtalentassesment.com'
  },
  {
    title: 'VPS Management Server',
    description: 'Managed self-hosted Ubuntu Linux VPS servers using CyberPanel, handling application deployment, SSL setup, database administration, server monitoring, troubleshooting, and system maintenance to ensure reliable production environments.',
    image: asset('project/cyberpanel.png'),
    tags: ['Ubuntu Linux','Hostinger VPS','CyberPanel'],
    category: ['IT Support'],
  },
  {
    title: 'Portfolio Website Builder',
    description: 'Developed a personal portfolio website to showcase professional experience, projects, technical skills, and achievements in web development. Built using React, Tailwind CSS, and Framer Motion with a modern responsive design and smooth animations, then deployed on Vercel for fast and reliable public access.',
    image: asset('project/portofolio.png'),
    tags: ['React', 'TailwindCSS', 'Framer Motion', 'Vercel'],
    category: ['Frontend'],
    github: 'https://github.com/elandryfirgiawan/web',
    demo: 'https://elandryfirgiawan-web.vercel.app/'
  },
  {
    title: 'Dashboard Admin Portal Magang',
    description: 'Developed a web-based Internship Admin Panel to manage internship participants, progress monitoring, onboarding, data export, and centralized dashboard statistics efficiently.',
    image: asset('project/portal-magang-admin.png'),
    tags: ['Laravel', 'Filament', 'MySQL', 'REST API'],
    category: ['Backend', 'Frontend', 'Full Stack'],
    demo: 'https://services-magang.huabao-indonesia.com/'
  },
  {
    title: 'A web-based application for classifying breast cancer',
    description: 'A web-based application for classifying breast cancer (Invasive vs Non-Invasive) using DNA sequence data (FASTA format). This system applies Markov Chain feature extraction, PCA for dimensionality reduction, and SVM for classification.',
    image: asset('project/klasifikasi-kanker.jpeg'),
    tags: ['Python', 'Machine Learning', 'Django'],
    category: ['Full Stack', 'Backend'],
    github: 'https://github.com/elandryfirgiawan/Klasifikasi_Kanker_Payudara'
  },
  {
    title: 'RESTfull API Huabao Recruitment app mobile',
    description: 'Built a RESTful API for a recruitment platform using Laravel, featuring secure authentication, email-based password reset, token validation, and structured JSON responses to support integration with mobile applications such as Flutter.',
    image: asset('project/api-huabao-recruitment.png'),
    tags: ['MySql', 'Laravel', 'RESTful API'],
    category: ['Backend'],
    github: 'https://github.com/elandryfirgiawan/recruitment-app'
  }
];

export default projects;