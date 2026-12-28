import { asset } from '@/lib/utils';

export const projectGroups = [
  { id: 'work', title: 'Professional work', description: 'Systems built for companies and educational institutions.' },
  { id: 'personal', title: 'Personal products', description: 'Products I design, build, and maintain myself.' },
  { id: 'research', title: 'Research and infrastructure', description: 'Machine learning research and server administration.' }
];

const projects = [
  {
    slug: 'pmb-politeknik-bosowa',
    featured: true,
    caseStudy: {
      summary: 'An online admissions site where applicants register, upload documents, take the entrance test, and follow their status.',
      client: 'Politeknik Bosowa, a unit under Bosowa Education',
      period: '2026',
      role: 'Web developer and software engineer at Bosowa Education, working on the Vue.js frontend and the Laravel API',
      problem: 'Applicants need to complete every admission step without visiting the campus, and to see where their application stands at any time.',
      solution: [
        'A Laravel API that serves the Vue.js frontend.',
        'A public site in Indonesian and English that presents study programs, admission paths, fees, and common questions.',
        'Applicant accounts with a three-step form that can be saved and continued later.',
        'Document and payment uploads that the admissions committee reviews.',
        'Entrance test scheduling, an online test, and re-registration for accepted applicants.'
      ],
      outcome: 'The site is live and accepting applicants for the 2027/2028 academic year, with every step handled online.',
      gallery: [{ src: asset('project/pmb-cara-mendaftar.webp'), alt: 'The six admission steps, from creating an account to re-registration' }]
    },
    title: 'PMB Politeknik Bosowa',
    group: 'work',
    org: 'Politeknik Bosowa',
    year: '2026',
    image: asset('project/pmb-politeknik-bosowa.webp'),
    tags: ['Vue.js', 'Vuetify', 'Laravel', 'REST API'],
    demo: 'https://pmb.politeknikbosowa.ac.id/'
  },
  {
    slug: 'sismik-politeknik-bosowa',
    caseStudy: {
      summary: 'An academic information system for course registration, grades, schedules, and tuition payments, connected to the national PDDIKTI database.',
      client: 'Politeknik Bosowa, a unit under Bosowa Education',
      period: '2026',
      role: 'Web developer and software engineer at Bosowa Education, working on the Vue.js frontend and the Laravel API',
      problem: 'Course registration, grades, schedules, and tuition payments all belong to the same student record, and academic data must also reach PDDIKTI, the national higher education database. SISMIK handles this in one system.',
      solution: [
        'Course registration (KRS), grades, and class schedules.',
        'Tuition (SPP) payments.',
        'Data integration with PDDIKTI directly from SISMIK.',
        'A Laravel API for the backend, with a separate Vue.js interface built with Vuetify components.'
      ],
      outcome: 'SISMIK is online for campus account holders. Its content is private, so this page shows only the sign-in screen.',
      gallery: []
    },
    title: 'SISMIK Politeknik Bosowa',
    group: 'work',
    org: 'Politeknik Bosowa',
    year: '2026',
    image: asset('project/sismik-politeknik-bosowa.webp'),
    tags: ['Vue.js', 'Vuetify', 'Laravel', 'REST API'],
    demo: 'https://sismik.politeknikbosowa.ac.id/login'
  },
  {
    slug: 'lms-politeknik-bosowa',
    caseStudy: {
      summary: 'A learning management system for course materials, assignments, quizzes, and class attendance.',
      client: 'Politeknik Bosowa, a unit under Bosowa Education',
      period: '2026, in beta',
      role: 'Web developer and software engineer at Bosowa Education, working on the Vue.js frontend and the Laravel API',
      problem: 'Course materials, assignments, quizzes, and attendance are part of every class. The LMS brings them together in one place.',
      solution: [
        'A Laravel API that handles the backend and serves data to the interface.',
        'A Vue.js interface built with Vuetify components, kept separate from the backend.',
        'Class features for materials, assignments, quizzes, and attendance.',
        'Sign-in with a student number or email, protected by a Cloudflare Turnstile check against bots.'
      ],
      outcome: 'The beta version is online for campus account holders. Its content is private, so this page shows only the sign-in screen.',
      gallery: []
    },
    title: 'LMS Politeknik Bosowa',
    group: 'work',
    org: 'Politeknik Bosowa',
    year: '2026',
    status: 'Beta',
    image: asset('project/lms-politeknik-bosowa.webp'),
    tags: ['Vue.js', 'Vuetify', 'Laravel', 'REST API'],
    demo: 'https://beta-lms.politeknikbosowa.ac.id/login'
  },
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
    group: 'work',
    org: 'PT QMB New Energy Materials',
    year: '2026',
    image: asset('project/qmb-talent-assesment.webp'),
    tags: ['React', 'Laravel', 'Filament', 'MySQL'],
    demo: 'https://www.qmbtalentassesment.com'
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
    group: 'work',
    org: 'Huabao Indonesia',
    year: '2025 – 2026',
    image: asset('project/portal-magang-admin.webp'),
    tags: ['Laravel', 'Filament', 'MySQL', 'REST API'],
    demo: 'https://services-magang.huabao-indonesia.com/'
  },
  {
    title: 'Huabao Mobile Recruitment API',
    group: 'work',
    org: 'Huabao Indonesia',
    year: '2025 – 2026',
    summary: 'A REST API for a mobile recruitment app, with secure sign-in, email password resets, token validation, and structured JSON responses.',
    image: asset('project/api-huabao-recruitment.webp'),
    tags: ['MySQL', 'Laravel', 'REST API'],
    github: 'https://github.com/elandryfirgiawan/recruitment-app'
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
    group: 'personal',
    org: 'Open source',
    year: '2026',
    image: asset('project/latihan-mandarin.webp'),
    tags: ['Next.js', 'React', 'TypeScript', 'Open Source'],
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
    group: 'personal',
    org: 'Personal project',
    year: '2026',
    image: asset('project/typeflow.webp'),
    tags: ['Next.js', 'React', 'TypeScript', 'Vercel'],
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
    group: 'personal',
    org: 'Personal project',
    year: '2026',
    status: 'In development',
    image: asset('project/codebyai.webp'),
    tags: ['Rust', 'Tauri', 'TypeScript', 'Monaco Editor']
  },
  {
    title: 'Portfolio Website',
    group: 'personal',
    org: 'Personal project',
    year: '2026',
    summary: 'This website, with case studies, a contact form that opens WhatsApp or email, and light and dark themes.',
    image: asset('project/portofolio.webp'),
    tags: ['React', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    github: 'https://github.com/elandryfirgiawan/web',
    demo: 'https://elandryfirgiawan.my.id'
  },
  {
    slug: 'breast-cancer-classification',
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
    group: 'research',
    org: 'Tadulako University',
    year: '2025',
    image: asset('project/klasifikasi-kanker.webp'),
    tags: ['Python', 'Machine Learning', 'Django'],
    github: 'https://github.com/elandryfirgiawan/Klasifikasi_Kanker_Payudara'
  },
  {
    title: 'VPS Management Server',
    group: 'research',
    org: 'Server administration',
    summary: 'Self-hosted Ubuntu servers managed with CyberPanel, covering deployment, SSL, databases, monitoring, and troubleshooting.',
    image: asset('project/cyberpanel.webp'),
    tags: ['Ubuntu Linux','Hostinger VPS','CyberPanel']
  }
];

export default projects;
