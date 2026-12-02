export type DisciplineSlug = 'web-developer' | 'ai-engineer' | 'ui-ux' | 'cloud-apis';

export type ProjectCategory = 'AI & Automation' | 'Full-Stack Web' | 'Interactive & Event Tech';

export interface ProjectItem {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  category: ProjectCategory;
  disciplines: DisciplineSlug[];
  featured: boolean;
  sourceLabel: 'Resume + GitHub' | 'GitHub Repository';
  impactMetric: string;
  summary: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl: string;
  secondaryGithubUrl?: string;
  accent: 'emerald' | 'blue' | 'violet' | 'amber' | 'rose' | 'cyan';
  visualType:
    | 'agri'
    | 'adaptiq'
    | 'techmanthan'
    | 'youtube'
    | 'animatedcrew'
    | 'nss'
    | 'palm'
    | 'chess';
}

export interface CraftDoor {
  slug: DisciplineSlug;
  route: `/${DisciplineSlug}`;
  number: string;
  doorColor: string;
  doorTextAccent: string;
  navLabel: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  deliverables: string[];
  tools: string[];
  badgeText: string;
  processSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
}

export interface StoryChapter {
  id: string;
  year: string;
  dateSpan: string;
  type: 'experience' | 'award' | 'education';
  title: string;
  organization: string;
  location: string;
  summary: string;
  bullets: string[];
}

export const PROFILE = {
  name: "Rynal D'Souza",
  shortName: 'Rynal',
  headline: 'Full-Stack Developer & AI Architect',
  subheadline:
    'Building scalable, AI-integrated web applications, RESTful APIs, and automated workflows.',
  availability: 'Available for work',
  location: 'Kundapura, India · Remote-First',
  email: 'rynaldsouza02@gmail.com',
  phone: '+91 9353651015',
  github: 'https://github.com/rynaldsouza02-code',
  githubHandle: 'rynaldsouza02-code',
  linkedin: 'https://linkedin.com/in/rynal-d-souza-904aa6377',
  avatarUrl: '/rynal-cutout.png',
  degree: 'BCA in Cyber Security (Expected 2027)',
  college: 'Dr. B.B. Hegde First Grade College, Kundapura',
};

export const CALENDAR_ROLES = [
  { role: 'Full-Stack Developer', sub: 'React · Next.js · Node · Flask' },
  { role: 'AI Systems Architect', sub: 'Gemini · OpenAI · Workflows' },
  { role: 'UI/UX & 3D Builder', sub: 'Audits · Three.js · MediaPipe' },
  { role: 'Cloud & API Engineer', sub: 'MongoDB · Firestore · Vercel' },
];

export const ABILITY_CARD_STATS = [
  { label: 'Full-Stack Web', diamonds: 9.5, score: '95' },
  { label: 'AI & Automations', diamonds: 9.4, score: '94' },
  { label: 'UI/UX & Interactive', diamonds: 9.0, score: '90' },
  { label: 'Cloud & Security', diamonds: 9.1, score: '91' },
];

export const CRAFT_DOORS: CraftDoor[] = [
  {
    slug: 'web-developer',
    route: '/web-developer',
    number: '01',
    doorColor: '#22304A',
    doorTextAccent: '#93C5FD',
    navLabel: 'Web Development',
    title: 'Full-Stack Web Engineering',
    shortTitle: 'Web Developer',
    tagline: 'RESPONSIVE INTERFACES TO HIGH-UPTIME BACKENDS',
    description:
      'Production-ready web platforms engineered with React, Next.js, Node.js/Express, Flask, and FastAPI—built for sub-second speed and peak-load reliability.',
    deliverables: [
      'Multi-page Web Applications & Admin Dashboards',
      'RESTful APIs in Flask, FastAPI & Express.js',
      'Real-Time Event Registration (1,200+ users, 99.9% uptime)',
      'Automated PDF Passes & Transactional Email Flows',
      'Zero-Downtime Vercel, Railway & Render Deploys',
    ],
    tools: ['JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'Python', 'Flask', 'Node.js', 'Express'],
    badgeText: 'Frontend + Backend',
    processSteps: [
      {
        step: '01',
        title: 'Discovery & System Blueprint',
        detail:
          'Map user journeys, peak traffic expectations, database entities, and deployment constraints before writing code.',
      },
      {
        step: '02',
        title: 'Interface Architecture',
        detail:
          'Build clean, mobile-first layouts in HTML5, CSS3, Tailwind CSS, and React with crisp hierarchy.',
      },
      {
        step: '03',
        title: 'API & Database Sync',
        detail:
          'Implement structured REST endpoints backed by MongoDB Atlas, Firebase Firestore, or SQLite.',
      },
      {
        step: '04',
        title: 'Audit & Launch',
        detail:
          'Run cross-browser accessibility and bottleneck audits before continuous deployment.',
      },
    ],
  },
  {
    slug: 'ai-engineer',
    route: '/ai-engineer',
    number: '02',
    doorColor: '#4A3540',
    doorTextAccent: '#F9A8D4',
    navLabel: 'AI & Automation',
    title: 'AI & Automation Systems',
    shortTitle: 'AI Architect',
    tagline: 'GENAI ENDPOINTS & WORKFLOWS THAT SAVE REAL HOURS',
    description:
      'Structured Google Gemini and OpenAI pipelines for crop intelligence, adaptive learning engines, and YouTube Shorts content automation.',
    deliverables: [
      '1st Prize KAUSHAL 2026 AI in Agriculture Platform',
      'Gemini Adaptive Quiz Engine (45% faster curation)',
      'YouTube Data API v3 + LLM SEO Pipeline (-60% prep)',
      '6-Style Procedural Faceless Shorts Studio (FastAPI)',
      'Sub-Second Structured JSON LLM Endpoints',
    ],
    tools: ['Google Gemini API', 'OpenAI LLMs', 'Python', 'FastAPI', 'YouTube Data API v3', 'Antigravity'],
    badgeText: 'GenAI + Pipelines',
    processSteps: [
      {
        step: '01',
        title: 'Workflow Bottleneck Analysis',
        detail:
          'Identify repetitive curation, metadata prep, or decision tasks where structured AI saves 45–60% of effort.',
      },
      {
        step: '02',
        title: 'Structured Prompt Schemas',
        detail:
          'Design deterministic JSON-structured LLM pipelines and fallback guards for predictable web behavior.',
      },
      {
        step: '03',
        title: 'External API Coupling',
        detail:
          'Connect AI engines directly with YouTube Data API v3, agricultural telemetry, or student histories.',
      },
      {
        step: '04',
        title: 'Latency Optimization',
        detail:
          'Tune caching, cloud snapshot sync, and streaming endpoints for sub-second responses.',
      },
    ],
  },
  {
    slug: 'ui-ux',
    route: '/ui-ux',
    number: '03',
    doorColor: '#7A8670',
    doorTextAccent: '#D9F99D',
    navLabel: 'UI/UX & Interactive',
    title: 'UI/UX & Interactive Web',
    shortTitle: 'UI/UX Designer',
    tagline: 'UX AUDITS, ACCESSIBILITY & COMPUTER-VISION INTERACTION',
    description:
      'User-centric interfaces backed by real UX & performance audits (InAmigos Foundation), Three.js 3D scenes, and MediaPipe webcam experiences.',
    deliverables: [
      'Frontend Architecture & UX Performance Audits',
      'Cross-Browser & Mobile Accessibility Optimization',
      'MediaPipe Hands Live Biometric Inauguration HUD',
      'Three.js 3D Interactive Chessboard & WebGL',
      'Persistent Light/Dark Editorial Design Systems',
    ],
    tools: ['Tailwind CSS', 'Three.js', 'MediaPipe Hands', 'Recharts', 'Framer Motion', 'Web Audio API'],
    badgeText: 'UX + Motion',
    processSteps: [
      {
        step: '01',
        title: 'UX & Performance Audit',
        detail:
          'Evaluate user flows, DOM bottlenecks, contrast, and mobile ergonomics to resolve friction.',
      },
      {
        step: '02',
        title: 'Editorial Visual Tokens',
        detail:
          'Craft cohesive light/dark theme systems with expressive typography and scannable cards.',
      },
      {
        step: '03',
        title: 'Interactive 3D & CV Craft',
        detail:
          'Enhance flagship moments with Three.js WebGL, synthesized Web Audio, or MediaPipe gesture tracking.',
      },
      {
        step: '04',
        title: 'Cross-Device Polish',
        detail:
          'Verify keyboard navigation, touch gestures, and responsive stability across viewports.',
      },
    ],
  },
  {
    slug: 'cloud-apis',
    route: '/cloud-apis',
    number: '04',
    doorColor: '#A4552C',
    doorTextAccent: '#FDBA74',
    navLabel: 'Cloud & Security',
    title: 'Cloud, APIs & Cyber Security',
    shortTitle: 'Cloud Engineer',
    tagline: 'HARDENED ENDPOINTS, REALTIME SCHEMAS & CLOUD DEPLOYS',
    description:
      'Backed by a BCA in Cyber Security and cloud engineering certifications, building dependable data schemas, backups, and resilient hosting.',
    deliverables: [
      'MongoDB Atlas, Firebase Firestore & SQLite Schemas',
      '300+ Concurrent Adaptive Learning Sessions',
      'Automated Backup Services & Audit Logs',
      'Postman-Verified RESTful APIs & Validation',
      'Vercel, Railway & Render Production Pipelines',
    ],
    tools: ['MongoDB Atlas', 'Firebase Firestore', 'SQLite', 'SQL', 'Vercel', 'Railway', 'Render', 'Postman'],
    badgeText: 'Data + Security',
    processSteps: [
      {
        step: '01',
        title: 'Data Modeling & Indexing',
        detail:
          'Design document or relational schemas optimized for real-time leaderboards and multi-session queries.',
      },
      {
        step: '02',
        title: 'API Hardening & Testing',
        detail:
          'Validate payloads, rate-sensitive flows, and authentication boundaries thoroughly with Postman.',
      },
      {
        step: '03',
        title: 'Automated Passes & Backups',
        detail:
          'Wire up PDF generation (PDFKit), Nodemailer notifications, and automated database backups.',
      },
      {
        step: '04',
        title: 'Cloud Deployment',
        detail:
          'Ship reliably across Vercel, Railway, and Render with environment isolation.',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'krishi-samvardhi',
    eyebrow: 'AI PLATFORM · 1ST PRIZE KAUSHAL 2026',
    title: 'Krishi Samvardhi',
    subtitle: 'AI-Powered Agriculture Advisory Platform',
    year: '2026',
    role: 'Lead Developer & AI Architect',
    category: 'AI & Automation',
    disciplines: ['ai-engineer', 'web-developer', 'ui-ux'],
    featured: true,
    sourceLabel: 'Resume + GitHub',
    impactMetric: '1st Prize · KAUSHAL 2026 (Manipal)',
    summary:
      'Engineered an AI-driven agricultural advisory web platform providing crop intelligence, soil insights, and real-time farmer decision support.',
    architecture:
      'Built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and Recharts, integrating generative AI endpoints with responsive mobile-first layouts deployed on Vercel.',
    highlights: [
      'Awarded 1st Prize in the AI in Agriculture Challenge at KAUSHAL 2026 (Manipal Skill Development Center).',
      'Delivered sub-second response times and seamless mobile accessibility for field decision support.',
      'Combined crop intelligence, interactive data visualizations, and real-time GenAI recommendations.',
    ],
    stack: ['Next.js 14', 'TypeScript', 'React', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'GenAI APIs', 'Vercel'],
    liveUrl: 'https://krishi-samvardhi.vercel.app/',
    githubUrl: 'https://github.com/rynaldsouza02-code/krishi-Sanjeevani',
    accent: 'emerald',
    visualType: 'agri',
  },
  {
    id: 'adaptiq',
    eyebrow: 'ADAPTIVE LEARNING · 300+ SESSIONS',
    title: 'AdaptiQ',
    subtitle: 'AI-Powered Adaptive Learning Platform',
    year: 'May 2026',
    role: 'Lead Developer & Architect',
    category: 'AI & Automation',
    disciplines: ['ai-engineer', 'web-developer', 'cloud-apis'],
    featured: true,
    sourceLabel: 'Resume + GitHub',
    impactMetric: '45% Faster Curation · 300+ Sessions',
    summary:
      'Architected an AI adaptive engine for automated quiz generation and personalized academic content delivery backed by scalable REST APIs.',
    architecture:
      'Decoupled frontend and backend repositories pairing Python/Flask and JavaScript REST services with Gemini AI API and MongoDB Atlas session schemas.',
    highlights: [
      'Reduced study material curation time by 45% via automated Gemini AI quiz generation.',
      'Handled structured learning queries across 300+ active student sessions.',
      'Designed scalable MongoDB Atlas schemas for personalized difficulty progression.',
    ],
    stack: ['Python', 'Flask', 'MongoDB Atlas', 'Gemini AI API', 'JavaScript', 'REST APIs', 'HTML5'],
    githubUrl: 'https://github.com/rynaldsouza02-code/adaptiq-project-Rynal',
    secondaryGithubUrl: 'https://github.com/rynaldsouza02-code/adaptiq-backend',
    accent: 'blue',
    visualType: 'adaptiq',
  },
  {
    id: 'tech-manthan',
    eyebrow: 'FULL-STACK FEST PORTAL · 1,200+ USERS',
    title: 'Tech Manthan 6.0',
    subtitle: 'Fest Management & Registration Web Platform',
    year: 'Feb – Aug 2026',
    role: 'Full-Stack Developer & Technical Lead',
    category: 'Full-Stack Web',
    disciplines: ['web-developer', 'cloud-apis', 'ui-ux'],
    featured: true,
    sourceLabel: 'Resume + GitHub',
    impactMetric: '1,200+ Registrations · 99.9% Uptime',
    summary:
      'Engineered a high-performance multi-page registration portal and real-time admin dashboard for an inter-collegiate IT fest.',
    architecture:
      'Express.js backend coupled with Firebase Firestore, Mongoose, automated PDFKit pass generation, Nodemailer confirmations, and backup services.',
    highlights: [
      'Processed 1,200+ participant registrations with 99.9% uptime during peak event loads.',
      'Eliminated manual paperwork and cut on-desk verification time by 70%.',
      'Automated registration receipts with PDFKit and transactional email confirmations.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Express', 'Firebase Firestore', 'Mongoose', 'PDFKit', 'Nodemailer'],
    githubUrl: 'https://github.com/rynaldsouza02-code/techmanthan',
    accent: 'violet',
    visualType: 'techmanthan',
  },
  {
    id: 'ai-youtube-manager',
    eyebrow: 'AUTOMATION SUITE · -60% PREP TIME',
    title: 'AI YouTube Manager',
    subtitle: 'Content Automation & Analytics Suite',
    year: '2026',
    role: 'Full-Stack & AI Developer',
    category: 'AI & Automation',
    disciplines: ['ai-engineer', 'web-developer', 'cloud-apis'],
    featured: true,
    sourceLabel: 'Resume + GitHub',
    impactMetric: '60% Faster Metadata Prep',
    summary:
      'Built an automated creator pipeline for SEO-optimized metadata generation, smart tag extraction, and channel performance tracking.',
    architecture:
      'React + Vite client with Express/Python API services integrating YouTube Data API v3, OpenAI/Gemini LLM prompt pipelines, Google TTS, and SQLite.',
    highlights: [
      'Cut video metadata preparation time by 60% with structured LLM prompt pipelines.',
      'Coupled YouTube Data API v3 endpoints directly with automated SEO title & smart tag extraction.',
      'Tracked channel and Shorts performance metrics in an intuitive analytics workspace.',
    ],
    stack: ['React', 'Vite', 'Express', 'Python', 'YouTube Data API v3', 'OpenAI / Gemini', 'SQLite'],
    liveUrl: 'https://youtube-shorts-manager.vercel.app',
    githubUrl: 'https://github.com/rynaldsouza02-code/youtube-shorts-manager',
    accent: 'rose',
    visualType: 'youtube',
  },
  {
    id: 'animated-crew',
    eyebrow: 'GITHUB · PROCEDURAL SHORTS STUDIO',
    title: 'Animated_Crew — CrewTube',
    subtitle: 'Faceless Shorts Engine & SaaS Studio',
    year: '2026',
    role: 'Creator & Full-Stack AI Engineer',
    category: 'AI & Automation',
    disciplines: ['ai-engineer', 'web-developer', 'cloud-apis'],
    featured: false,
    sourceLabel: 'GitHub Repository',
    impactMetric: '6 Procedural Video Styles',
    summary:
      'Automated YouTube Shorts studio & analytics hub pairing a 6-style procedural 3D/2D video generator with CrewTube Studio Manager.',
    architecture:
      'FastAPI backend (`dashboard/server.py`) with interactive HTML/JS studio UI, procedural `faceless-shorts` engine, and lightweight Vercel snapshot sync.',
    highlights: [
      'Supports 6 distinct procedural animation styles (deep-dive, night-file, inside-out, stick-story, paper-atlas, tall-tale).',
      'Pairs local rendering with zero-config FastAPI ASGI cloud snapshot deployment on Vercel.',
      'Unified queue management, upload automation, and visual analytics in one SaaS hub.',
    ],
    stack: ['FastAPI', 'Python', 'JavaScript', 'HTML5', 'Procedural 2D/3D', 'Vercel'],
    liveUrl: 'https://animatedcrew.vercel.app',
    githubUrl: 'https://github.com/rynaldsouza02-code/animated_crew',
    accent: 'cyan',
    visualType: 'animatedcrew',
  },
  {
    id: 'nss-portal',
    eyebrow: 'GITHUB · INSTITUTIONAL LIVE PORTAL',
    title: 'NSS BBHC Camp Portal',
    subtitle: 'Official Live Leaderboard & Camp Memories Hub',
    year: '2026',
    role: 'Lead Developer & NSS Volunteer',
    category: 'Full-Stack Web',
    disciplines: ['web-developer', 'ui-ux'],
    featured: false,
    sourceLabel: 'GitHub Repository',
    impactMetric: 'Real-Time Podium + Admin Console',
    summary:
      'Institutional camp portal for Dr. B.B. Hegde College NSS Unit featuring live squad rankings, Top-3 Hall of Fame podium, and an officer scoring console.',
    architecture:
      'Responsive JavaScript web application with persistent light/dark mode, instant squad/captain search, audit logs, and compressed photo gallery with lightbox.',
    highlights: [
      'Built an elevated Top-3 Hall of Fame podium alongside a searchable live standings & audit table.',
      'Engineered categorized Camp & Event Photo Memories with upload compression and fullscreen lightbox.',
      'Directly supports campus community service leadership recognized by the Best NSS Volunteer Award.',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Light/Dark Mode', 'Realtime Sync', 'Vercel'],
    liveUrl: 'https://nssbbhc.vercel.app',
    githubUrl: 'https://github.com/rynaldsouza02-code/NSS',
    accent: 'amber',
    visualType: 'nss',
  },
  {
    id: 'tech-reveal',
    eyebrow: 'GITHUB · COMPUTER VISION INAUGURATION',
    title: 'Biometric Palm Reveal',
    subtitle: 'MediaPipe Computer-Vision Inauguration System',
    year: '2026',
    role: 'Interactive Systems Developer',
    category: 'Interactive & Event Tech',
    disciplines: ['ui-ux', 'ai-engineer', 'web-developer'],
    featured: false,
    sourceLabel: 'GitHub Repository',
    impactMetric: 'Live Stage CV + Particle HUD',
    summary:
      'Official biometric palm-scan launch experience for Tech Manthan 6.0 using live webcam hand-landmark detection, particle bursts, and Web Audio.',
    architecture:
      'Client-side MediaPipe Hands tracking paired with custom canvas particle simulation, cyber HUD telemetry, synthesized Web Audio feedback, and FastAPI/Vercel hosting.',
    highlights: [
      'Real-time hand landmark recognition via MediaPipe Hands with animated cybernetic CRT & scanner overlays.',
      'Synchronized synthesized audio cues and stage flash ceremony transitions.',
      'Delivered reliable live-stage inauguration performance on Vercel.',
    ],
    stack: ['MediaPipe Hands', 'JavaScript', 'HTML5 Canvas', 'Web Audio API', 'Python', 'Vercel'],
    liveUrl: 'https://techreveal-seven.vercel.app',
    githubUrl: 'https://github.com/rynaldsouza02-code/techreveal',
    accent: 'cyan',
    visualType: 'palm',
  },
  {
    id: 'bbhc-chess',
    eyebrow: 'GITHUB · 3D WEBGL CHESS PORTAL',
    title: 'Inter-District Chess 2026',
    subtitle: '3D Interactive Chessboard & Tournament Portal',
    year: '2026',
    role: 'Frontend & 3D Web Developer',
    category: 'Interactive & Event Tech',
    disciplines: ['ui-ux', 'web-developer'],
    featured: false,
    sourceLabel: 'GitHub Repository',
    impactMetric: 'Playable 3D WebGL Chessboard',
    summary:
      'Official portal for the Inter-District Inter-School Chess Tournament 2026 organized by Dr. B.B. Hegde College & Udupi District Chess Association.',
    architecture:
      'Modular frontend architecture combining a custom animated splash preloader, playable chess engine, and interactive Three.js 3D chessboard.',
    highlights: [
      'Integrated a playable chess showcase alongside a Three.js 3D interactive chessboard scene.',
      'Designed clear tournament schedule, institutional branding, and registration experience.',
      'Optimized smooth animations and responsive navigation across desktop and mobile.',
    ],
    stack: ['JavaScript', 'Three.js', 'HTML5', 'CSS3', 'Interactive Canvas'],
    githubUrl: 'https://github.com/rynaldsouza02-code/bbhc_chess',
    accent: 'amber',
    visualType: 'chess',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'inamigos',
    year: '2026',
    dateSpan: 'JULY 2026 — AUG 2026',
    type: 'experience',
    title: 'Web Development Intern',
    organization: 'InAmigos Foundation',
    location: 'Remote',
    summary:
      'Evaluated and enhanced frontend web architecture, optimizing responsive interfaces and cross-browser accessibility across production pages.',
    bullets: [
      'Conducted comprehensive UX and performance audits, resolving interface bottlenecks to boost user engagement and page load efficiency.',
    ],
  },
  {
    id: 'kaushal',
    year: '2026',
    dateSpan: 'SEPT 2026',
    type: 'award',
    title: '1st Prize — AI in Agriculture Challenge',
    organization: 'KAUSHAL 2026 · Manipal Skill Development Center',
    location: 'Manipal',
    summary:
      'Led architecture and engineering of Krishi Samvardhi, winning 1st Prize for real-time crop intelligence and farmer advisory workflows.',
    bullets: [
      'Deployed sub-second GenAI endpoints on Vercel with mobile-first accessibility.',
    ],
  },
  {
    id: 'my-bharat',
    year: '2026',
    dateSpan: '2026 · NATIONAL',
    type: 'award',
    title: 'Finalist — MY Bharat Budget Quest',
    organization: 'Ministry of Youth Affairs & Sports',
    location: 'National Youth Dialogue',
    summary:
      'Selected as a National Finalist representing youth perspectives on fiscal policy, digital systems, and public-interest innovation.',
    bullets: [],
  },
  {
    id: 'nss-award',
    year: '2026',
    dateSpan: '2026 · LEADERSHIP',
    type: 'award',
    title: 'Best NSS Volunteer Award & Portal Lead',
    organization: 'National Service Scheme (NSS)',
    location: 'Kundapura',
    summary:
      'Recognized for community service leadership and engineering the live NSS Camp Leaderboard & Photo Portal for institutional events.',
    bullets: [],
  },
  {
    id: 'bca',
    year: '2027',
    dateSpan: 'EXPECTED 2027',
    type: 'education',
    title: 'BCA in Cyber Security',
    organization: 'Dr. B.B. Hegde First Grade College',
    location: 'Kundapura',
    summary:
      'Undergraduate Computer Applications degree specializing in Cyber Security while leading campus technical fests like Tech Manthan 6.0 (1,200+ registrations).',
    bullets: [],
  },
  {
    id: 'puc',
    year: '2024',
    dateSpan: 'COMPLETED',
    type: 'education',
    title: 'Pre-University Course (PUC) · Commerce',
    organization: 'R.N. Shetty P.U. College',
    location: 'Kundapura',
    summary:
      'Completed Pre-University studies in Commerce, building analytical fundamentals prior to entering software engineering & cyber security.',
    bullets: [],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Languages & Frameworks',
    items: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'React', 'Next.js', 'Flask', 'FastAPI', 'Node.js', 'Express', 'Bootstrap', 'Tailwind CSS', 'REST APIs'],
  },
  {
    category: 'Databases & Cloud',
    items: ['MongoDB Atlas', 'Firebase Firestore', 'SQLite', 'SQL', 'Vercel', 'Railway', 'Render'],
  },
  {
    category: 'AI, Tools & Interactive',
    items: ['Google Gemini API', 'OpenAI LLMs', 'YouTube Data API v3', 'MediaPipe Hands', 'Three.js', 'Git', 'GitHub', 'VS Code', 'Postman', 'Antigravity'],
  },
];

export const CERTIFICATIONS = [
  { title: 'Google Cloud Generative AI Leader: AI-First Strategy', issuer: 'Google Cloud' },
  { title: 'Deloitte Australia Data Analytics Simulation', issuer: 'Forage' },
  { title: 'Foundations for Understanding AI & Lifelong Professional Skills', issuer: 'IBM SkillsBuild' },
  { title: 'Introduction to Cloud Computing & Software Engineering', issuer: 'Infosys Springboard' },
];

export const LANGUAGES = [
  { name: 'English', level: 'Fluent' },
  { name: 'Kannada', level: 'Native' },
  { name: 'Konkani', level: 'Native' },
  { name: 'Hindi', level: 'Professional Working' },
];
