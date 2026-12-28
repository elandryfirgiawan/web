import { asset } from '@/lib/utils';

const projects = [
  {
    slug: 'qmb-talent-assessment',
    featured: true,
    caseStudy: {
      summary: 'An online psychological testing platform that takes candidates from registration to scored results.',
      client: 'PT QMB New Energy Materials',
      period: '2026',
      role: 'Co-developer on a collaborative project, working across architecture, frontend, backend, and deployment',
      problem: 'QMB needed one place to assess candidates for recruitment and employee development, covering registration, testing, and results.',
      solution: [
        'Built a candidate site where people register or enter a test with an exam token.',
        'Developed Laravel REST APIs for authentication, user management, test execution, and result processing.',
        'Created an admin panel for positions, test types, question banks, and the candidate database.',
        'Configured an Ubuntu 24.04 VPS with CyberPanel and SSL, and deployed the frontend on Vercel.'
      ],
      outcome: 'Candidates register and take tests online, and staff manage candidates, questions, and results from a single dashboard.',
      gallery: [{ src: asset('project/panel-admin-qmb.webp'), alt: 'Admin dashboard with candidate totals and applicants per position' }]
    },
    title: 'QMB Talent Assessment',
    description: 'Designed and developed a full-stack talent assessment platform to streamline recruitment and employee evaluation processes. Implemented secure authentication, role-based access control, RESTful APIs, database management, and production deployment on Ubuntu Linux VPS using CyberPanel.',
    image: asset('project/qmb-talent-assesment.webp'),
    tags: ['React', 'JavaScript', 'Laravel API', 'Vercel'],
    category: ['Frontend', 'Full Stack'],
    demo: 'https://www.qmbtalentassesment.com'
  },
  {
    title: 'QMB Talent Assessment Admin Panel',
    description: 'The admin side of the talent assessment platform, built with Laravel and Filament. Staff manage positions, test types, question banks, candidates, and results from one dashboard.',
    image: asset('project/panel-admin-qmb.webp'),
    tags: ['Laravel', 'Filament', 'MySQL', 'REST API'],
    category: ['Backend', 'Full Stack'],
    demo: 'https://www.qmbtalentassesment.com'
  },
  {
    title: 'VPS Management Server',
    description: 'Managed self-hosted Ubuntu Linux VPS servers using CyberPanel, handling application deployment, SSL setup, database administration, server monitoring, troubleshooting, and system maintenance to ensure reliable production environments.',
    image: asset('project/cyberpanel.webp'),
    tags: ['Ubuntu Linux','Hostinger VPS','CyberPanel'],
    category: ['IT Support'],
  },
  {
    slug: 'latihan-mandarin',
    caseStudy: {
      summary: 'A free, open source course that takes Indonesian speakers from their first Mandarin tones to HSK 7–9.',
      client: 'Personal open source project',
      period: '2026',
      role: 'Creator and developer',
      problem: 'Many Mandarin learning resources assume that the learner reads English. This project explains everything in Indonesian, for free and without an account.',
      solution: [
        'Built lessons for pinyin, the four tones, and stroke order as a starting point for beginners.',
        'Organized 10,896 words into 427 lessons, each with example sentences, grammar, flashcards, and a quiz.',
        'Added handwriting, listening, and sentence-building exercises.',
        'Created a review schedule that repeats cards after 1, 3, 7, 14, and 30 days.',
        'Stored lessons as JSON files with automated checks, so contributors can correct or add material.'
      ],
      outcome: 'The full course from HSK 1 to HSK 7–9 is available online, with the source code on GitHub. The meanings, examples, and grammar notes were written with AI assistance and have not yet been reviewed by a native speaker, so corrections are welcome.',
      gallery: []
    },
    title: 'Latihan Mandarin',
    description: 'A free, open source website for learning Mandarin from zero in Indonesian. It covers pinyin, tones, and stroke order, then 10,896 words from HSK 1 to HSK 7–9 in 427 lessons with flashcards, handwriting, listening practice, and quizzes. Progress stays in the browser, with no account needed.',
    image: asset('project/latihan-mandarin.webp'),
    tags: ['Next.js', 'React', 'TypeScript', 'Open Source'],
    category: ['Frontend'],
    github: 'https://github.com/elandryfirgiawan/latihan-mandarin',
    demo: 'https://mandarin.elandryfirgiawan.my.id'
  },
  {
    slug: 'typeflow',
    caseStudy: {
      summary: 'A typing trainer that lets people practice with text they care about, without an account or a server.',
      client: 'Personal project',
      period: '2026',
      role: 'Creator and developer',
      problem: 'Typing practice often relies on random words. TypeFlow lets people use their own lyrics, articles, or notes instead.',
      solution: [
        'Built text import from pasted text and from TXT, Markdown, LRC, SRT, and VTT files, with timestamps removed automatically.',
        'Displayed speed, accuracy, and time live, with timed sessions or practice until the text ends.',
        'Added an on-screen QWERTY keyboard that shows the next key and which finger to use.',
        'Turned missed words into a follow-up exercise.',
        'Kept the typing engine separate from the interface and covered it with automated tests.'
      ],
      outcome: 'TypeFlow runs as a static website, and texts and history are saved only in the browser.',
      gallery: []
    },
    title: 'TypeFlow',
    description: 'A typing practice website where people train with their own text, such as song lyrics, articles, or subtitle files. It shows speed and accuracy live, guides each finger with an on-screen keyboard, and turns missed words into a new exercise. Texts and history stay in the browser, with no account needed.',
    image: asset('project/typeflow.webp'),
    tags: ['Next.js', 'React', 'TypeScript', 'Vercel'],
    category: ['Frontend'],
    github: 'https://github.com/elandryfirgiawan/TYPEFLOW',
    demo: 'https://typeflow.elandryfirgiawan.my.id'
  },
  {
    slug: 'codebyai',
    caseStudy: {
      summary: 'A desktop code editor that brings files, code, and terminals together in one window. It is still in development.',
      client: 'Personal project',
      period: '2026, in development',
      role: 'Creator and developer',
      problem: 'The goal is one desktop workspace for editing code, running terminals, and later managing Docker containers and working with an AI assistant.',
      solution: [
        'Built the desktop backend in Rust with Tauri 2, and the interface in TypeScript.',
        'Combined a file tree, a tabbed Monaco editor, and built-in terminals.',
        'Restricted file access to the project folder that the user opens.',
        'Wrote Rust tests for file handling and an end-to-end test for the Linux app.'
      ],
      outcome: 'Version 0.1.0 runs on Linux, and the Windows build is still to be verified. Docker support and the AI assistant are planned and not yet available.',
      gallery: []
    },
    title: 'CodeByAi',
    status: 'In development',
    description: 'A desktop code editor built with Rust and Tauri. The first version opens a project folder and combines a file tree, a tabbed Monaco editor, and built-in terminals in one window. It runs on Linux, and the Windows build is still to be verified. Docker containers and an AI assistant are planned next.',
    image: asset('project/codebyai.webp'),
    tags: ['Rust', 'Tauri', 'TypeScript', 'Monaco Editor'],
    category: ['Desktop'],
  },
  {
    title: 'Portfolio Website',
    description: 'Developed a personal portfolio website to showcase professional experience, projects, technical skills, and achievements in web development. Built using React, Tailwind CSS, and Framer Motion with a modern responsive design and smooth animations, then deployed on Vercel for fast and reliable public access.',
    image: asset('project/portofolio.webp'),
    tags: ['React', 'TailwindCSS', 'Framer Motion', 'Vercel'],
    category: ['Frontend'],
    github: 'https://github.com/elandryfirgiawan/web',
    demo: 'https://elandryfirgiawan-web.vercel.app/'
  },
  {
    slug: 'huabao-internship-portal',
    featured: true,
    caseStudy: {
      summary: 'A portal that moves internship onboarding and monitoring into one system, separate from employee data.',
      client: 'PT Baoshuo Taman Industri Investment Group (Huabao Indonesia)',
      period: 'Nov 2025 – May 2026',
      role: 'Backend developer, responsible for the database, APIs, and admin panel',
      problem: 'Intern records needed their own system, separate from employee data, so that onboarding and progress could be managed in one place.',
      solution: [
        'Designed the relational database schema for internship management.',
        'Built Laravel REST APIs and worked with frontend developers to integrate them with Vue.js.',
        'Created a Filament admin panel for managing users, internship data, announcements, and testimonials.',
        'Added data export and dashboard statistics for administrators.'
      ],
      outcome: 'Interns complete their own data online, while administrators follow registrations and progress from a central dashboard.',
      gallery: [
        { src: asset('project/frontend-portal-magang.webp'), alt: 'Internship portal landing page' },
        { src: asset('project/dashboard-user-magang.webp'), alt: 'Personal data form for interns' },
        { src: asset('project/dashboard-admin-magang.webp'), alt: 'Admin dashboard with registration statistics' }
      ]
    },
    title: 'Huabao Internship Portal',
    description: 'Developed a web-based Internship Admin Panel to manage internship participants, progress monitoring, onboarding, data export, and centralized dashboard statistics efficiently.',
    image: asset('project/portal-magang-admin.webp'),
    tags: ['Laravel', 'Filament', 'MySQL', 'REST API'],
    category: ['Backend', 'Frontend', 'Full Stack'],
    demo: 'https://services-magang.huabao-indonesia.com/'
  },
  {
    slug: 'breast-cancer-classification',
    featured: true,
    caseStudy: {
      summary: 'A thesis project that turns a machine learning model for DNA sequences into a usable web application.',
      client: 'Thesis project, Tadulako University',
      period: '2025',
      role: 'Researcher and developer',
      problem: 'DNA sequences are long strings of text that a classifier cannot use directly. The goal was to classify breast cancer as invasive or non-invasive from a FASTA file.',
      solution: [
        'Converted DNA sequences into numerical features with Markov Chain feature extraction.',
        'Reduced the number of dimensions with Principal Component Analysis (PCA).',
        'Trained a Support Vector Machine (SVM) to separate invasive from non-invasive samples.',
        'Wrapped the model in a Django application where users upload a FASTA file and get a classification.'
      ],
      outcome: 'A web application that classifies an uploaded FASTA file, with the source code available on GitHub. It is a research project, not a diagnostic tool.',
      gallery: []
    },
    title: 'Breast Cancer Classification from DNA',
    description: 'A web-based application for classifying breast cancer (Invasive vs Non-Invasive) using DNA sequence data (FASTA format). This system applies Markov Chain feature extraction, PCA for dimensionality reduction, and SVM for classification.',
    image: asset('project/klasifikasi-kanker.webp'),
    tags: ['Python', 'Machine Learning', 'Django'],
    category: ['Full Stack', 'Backend'],
    github: 'https://github.com/elandryfirgiawan/Klasifikasi_Kanker_Payudara'
  },
  {
    title: 'Huabao Mobile Recruitment API',
    description: 'Built a RESTful API for a recruitment platform using Laravel, featuring secure authentication, email-based password reset, token validation, and structured JSON responses to support integration with mobile applications such as Flutter.',
    image: asset('project/api-huabao-recruitment.webp'),
    tags: ['MySQL', 'Laravel', 'RESTful API'],
    category: ['Backend'],
    github: 'https://github.com/elandryfirgiawan/recruitment-app'
  }
];

export default projects;
