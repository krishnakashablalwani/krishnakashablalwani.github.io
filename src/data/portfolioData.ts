export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  iconKey: 'linkedin' | 'instagram' | 'github' | 'globe' | 'mail' | 'phone';
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  location: string;
  trackLabel: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  category: string;
  status: string;
  date?: string;
  summary: string;
  highlights?: string[];
  tags?: string[];
}

export interface WinItem {
  id: string;
  code: string;
  title: string;
  organizer: string;
  placement: string;
  date: string;
  summary: string;
  tags?: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: { name: string; level: string }[];
}

export interface CourseItem {
  id: string;
  period: string;
  title: string;
  issuer: string;
  credentialId?: string;
}

export interface ActivityItem {
  id: string;
  period: string;
  org: string;
  role: string;
}

export const PORTFOLIO_DATA = {
  name: 'KRISHNA KASHAB LALWANI',
  firstName: 'KRISHNA',
  middleName: 'KASHAB',
  lastName: 'LALWANI',
  shortTitle: 'Aspiring Web Developer',
  dateOfBirth: '20 Jul 2007',
  location: 'Hyderabad, India',
  bio: 'I am a tech student focusing on Computer Science, Data Science, and Artificial Intelligence. I love diving into complex problems, exploring cutting-edge tech, and participating in fast-paced hackathons. Always eager to learn, build, and connect with fellow developers and tech enthusiasts who are shaping the future of technology.',
  heroSubline:
    'Dual-track CS & Data Science student building AI systems, 3D web platforms, and full-stack products.',
  education: [
    {
      id: 'mvsr',
      institution: 'MVSR Engineering College',
      degree: "Bachelor's of Engineering in Computer Science and Engineering",
      duration: '2025 – Present',
      location: 'Hyderabad, India',
      trackLabel: 'TRACK 01 // ON-CAMPUS',
    },
    {
      id: 'bits',
      institution: 'BITS Pilani Digital',
      degree: "Bachelor's of Science in Data Science & AI",
      duration: '2025 – Present',
      location: 'Remote',
      trackLabel: 'TRACK 02 // DATA & AI',
    },
  ] as EducationItem[],
  hobbies: [
    'Music',
    'Literature',
    'E-sports Gaming',
    'Travelling',
    "Solving Rubik's Cube",
  ],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/krishnakashablalwani',
      url: 'https://github.com/krishnakashablalwani',
      iconKey: 'github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/krishna-kashab-lalwani',
      url: 'https://linkedin.com/in/krishna-kashab-lalwani',
      iconKey: 'linkedin',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@krishnakashablalwani',
      url: 'https://www.instagram.com/krishnakashablalwani/',
      iconKey: 'instagram',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'krishnakashab@gmail.com',
      url: 'mailto:krishnakashab@gmail.com',
      iconKey: 'mail',
    },
    {
      id: 'phone',
      label: 'Mobile',
      handle: '+91 9391193175',
      url: 'tel:+919391193175',
      iconKey: 'phone',
    },
  ] as SocialLink[],
  skillGroups: [
    {
      id: 'engineering',
      title: 'FULL-STACK & DATA STACK',
      subtitle: 'Web Engineering, Databases & AI Systems',
      items: [
        { name: 'Next.js & TypeScript', level: 'Full-Stack Web' },
        { name: 'PostgreSQL', level: 'Relational DB' },
        { name: 'MySQL', level: 'Database Design' },
        { name: 'Python & AI Modeling', level: 'Data & AI' },
        { name: 'JavaScript, HTML & CSS', level: 'Frontend Core' },
        { name: 'Git & GitHub', level: 'Version Control' },
      ],
    },
    {
      id: 'creative-ops',
      title: 'ENTREPRENEURSHIP & OPS',
      subtitle: 'Leadership, Strategy & Communication',
      items: [
        { name: 'Entrepreneurship', level: 'Co-Founder' },
        { name: 'Digital Marketing', level: 'Google Certified' },
        { name: 'Communication Skills', level: 'Pitch & Story' },
        { name: 'Event Management', level: 'Organizing' },
        { name: 'Creative Writing', level: 'Published Poet' },
      ],
    },
  ] as SkillGroup[],
  courses: [
    {
      id: 'ai-for-all',
      period: '10/2025',
      title: 'AI FOR ALL',
      issuer: 'Ministry of Education, Government of India',
    },
    {
      id: 'lu-ai',
      period: '10/2025',
      title: 'Build Your First AI Model in Just 3 Days',
      issuer: 'LetsUpgrade',
      credentialId: 'LUEAIMJUN1251062',
    },
    {
      id: 'lu-py',
      period: '10/2025',
      title: 'Python Bootcamp',
      issuer: 'LetsUpgrade',
      credentialId: 'LUEPYTOCT125213',
    },
    {
      id: 'lu-js',
      period: '10/2025',
      title: 'JavaScript Bootcamp',
      issuer: 'LetsUpgrade',
      credentialId: 'LUEJSSEPT125587',
    },
    {
      id: 'lu-git',
      period: '10/2025',
      title: 'Git & GitHub Bootcamp',
      issuer: 'LetsUpgrade',
      credentialId: 'LUEGGSEPT125513',
    },
    {
      id: 'lu-html',
      period: '10/2025',
      title: 'HTML & CSS Bootcamp',
      issuer: 'LetsUpgrade',
      credentialId: 'LUEHTMLSEPT1251768',
    },
    {
      id: 'udemy-py',
      period: '04/2023 – 05/2023',
      title: 'Python Bootcamp: Learn, Code, Build',
      issuer: 'Udemy',
    },
    {
      id: 'google-dm',
      period: '09/2021 – 12/2021',
      title: 'The Fundamentals of Digital Marketing',
      issuer: 'Google Digital Garage',
    },
    {
      id: 'rsl-music',
      period: '08/2020 – 02/2021',
      title: 'RSL Level 1 Award in Music Performance',
      issuer: 'Rockschool London',
    },
  ] as CourseItem[],
  activities: [
    {
      id: 'studlyf',
      period: '2026',
      org: 'Studlyf',
      role: 'Organizing Team',
    },
    {
      id: 'street-cause',
      period: '2025',
      org: 'Street Cause',
      role: 'Coordinator',
    },
    {
      id: 'spandana',
      period: '2023 – 2025',
      org: 'Spandana Society',
      role: 'Volunteer',
    },
  ] as ActivityItem[],
  projects: [
    {
      id: 'pitchsoup',
      code: 'PROJECT // 01',
      title: 'PitchSoup',
      subtitle: 'End-to-End AI Startup Command Center',
      category: 'AI & SaaS',
      status: 'DEPLOYED',
      summary:
        'Architected and deployed an end-to-end AI startup command center generating structured 12-slide pitch decks, TAM/SAM/SOM market sizing, and speaker notes from raw founder prompts using Google Gemini 2.5 Flash.',
      highlights: [
        'Interactive deck studio with client-side rendering, automated voiceovers, keyboard navigation & PDF export',
        'Real-time VC stress-testing simulator identifying unit economic & structural flaws with dynamic AI follow-ups',
        'Investor intelligence CRM matching startups with VCs, scraping partner theses & drafting cold outreach emails',
      ],
    },
    {
      id: 'drono',
      code: 'PROJECT // 02',
      title: 'Drono',
      subtitle: 'Tactical Single-Pass 3D Reconnaissance Platform',
      category: '3D & Photogrammetry',
      status: '60 FPS WEBGL',
      summary:
        'Engineered a zero-exposure photogrammetry engine reconstructing metrically accurate 3D terrain from a single linear drone corridor pass in under 45 seconds, cutting UAV loiter exposure by 90%.',
      highlights: [
        'Real-time DJI SRT telemetry ingestion & geodetic projection via pyproj (WGS84 to localized Cartesian metrics)',
        '2D Laplacian variance blur detection + spatial baseline filtering (>1.5m), fusing SIFT/FLANN vectors with GPS & barometer telemetry for Screened Poisson meshes',
        '60 FPS @react-three/fiber digital twin with FLIR/NVG/hypsometric shaders, A* ingress routing, Groq LPU SITREPs & GeoTIFF/GeoJSON/OBJ/PLY exports',
      ],
    },
    {
      id: 'ayucare',
      code: 'PROJECT // 03',
      title: 'AyuCare',
      subtitle: 'Autonomous Multimodal OPD Intake for Indian Healthcare',
      category: 'Healthcare AI',
      status: 'FHIR R4 + ABDM',
      summary:
        'Built an autonomous clinical intake and triage platform streamlining outpatient department (OPD) workflows and cutting consultation history-taking time by 70%.',
      highlights: [
        'Multilingual voice intake across 10+ Indian languages powered by Bhashini AI with dynamic SOCRATES reasoning trees',
        'OCR pipeline extracting medications, dosages & abnormal lab biomarkers from handwritten prescriptions + sub-2s NLP acute red-flag triage sentinel',
        'HL7 FHIR R4 bundles (SNOMED CT, LOINC, NAMASTE) with ABDM M1/M2/M3 interoperability, dual Allopathy/AYUSH modes & 1-click micro-editing desk',
      ],
    },
    {
      id: 'forivo',
      code: 'PROJECT // 04',
      title: 'Forivo',
      subtitle: 'Persona-Driven Performance Conditioning',
      category: 'AI Career Tech',
      status: 'CO-FOUNDER',
      date: '02/2026',
      summary:
        'Co-founded and led the technical development of an advanced AI-powered career accelerator helping job seekers and students master high-stakes interviews.',
      highlights: [
        'Specialized AI models simulating realistic interviewers that mimic human facial expressions',
        'Real-time voice pitch & nervous tremor analysis paired with instant crisis-management scenarios tailored to each user',
      ],
    },
    {
      id: 'ayucare-ctms',
      code: 'PROJECT // 05',
      title: 'AyuCare-CTMS',
      subtitle: 'Clinical Trials for Ayurveda, Engineered with Precision',
      category: 'Clinical Systems',
      status: 'SHA-256 SEALED',
      summary:
        'Developed full-stack web architecture for a multi-centre clinical trial platform combining structured relational data modeling and cryptographic validation.',
      highlights: [
        'Algorithmic scoring modules standardizing patient Prakriti phenotyping and clinical outcome reporting from digital questionnaires',
        'Automated compliance & safety monitoring pipelines escalating adverse events to national pharmacovigilance gateways',
        'Append-only immutable audit logs, cryptographically sealed trial phases (SHA-256 HMAC) & role-based access control',
      ],
    },
  ] as ProjectItem[],
  wins: [
    {
      id: 'aerothronix',
      code: 'WIN // 01',
      title: 'Aerothronix Hackathon — Samvarthan 2k26',
      organizer: 'MVSR Engineering College',
      placement: '1ST PLACE',
      date: '04/2026',
      summary:
        'Awarded Certificate of Merit for securing 1st place in the Aerothronix Hackathon event conducted as part of Samvarthan 2k26 (17–18 April 2026).',
    },
    {
      id: 'anthah-prerana',
      code: 'WIN // 02',
      title: 'Anthah Prerana 7.0 — International B-Plan Competition',
      organizer: "Entrepreneur Development Cell, Bhavan's Vivekananda College",
      placement: '2ND PLACE',
      date: '03/2026',
      summary:
        'Awarded Certificate of Appreciation for securing 2nd place in the International Business Plan Competition on 16 March 2026.',
    },
    {
      id: 'ideasprint',
      code: 'WIN // 03',
      title: 'Ideasprint — Samvarthan 2k26',
      organizer: 'MVSR Engineering College',
      placement: '2ND PLACE',
      date: '04/2026',
      summary:
        'Awarded Certificate of Merit for securing 2nd place in the Ideasprint event conducted as part of Samvarthan 2k26 (17–18 April 2026).',
    },
    {
      id: 'startupedia',
      code: 'WIN // 04',
      title: "STARTUPEDIA'26 — 12th Edition National Startup Summit",
      organizer: 'Entrepreneurship Cell, Institute of Public Enterprise',
      placement: '3RD PLACE',
      date: '02/2026',
      summary:
        "Secured Third Prize at STARTUPEDIA'26 National Level Startup Summit in Hyderabad (26–27 February 2026).",
    },
    {
      id: 'poetry-2',
      code: 'HONOR // 05',
      title: "Published Poet — All That Wasn't Said",
      organizer: 'Bookaholics & Paper Towns',
      placement: 'PUBLISHED',
      date: '05/2026',
      summary:
        'Contributed original poetry to the published anthology "All That Wasn\'t Said" by Bookaholics and Paper Towns.',
    },
    {
      id: 'poetry-1',
      code: 'HONOR // 06',
      title: 'Published Poet — Last Portrait V.2',
      organizer: 'Bookaholics & Paper Towns',
      placement: 'PUBLISHED',
      date: '08/2025',
      summary:
        'Contributed original poetry to the published collection "Last Portrait V.2" by Bookaholics and Paper Towns.',
    },
  ] as WinItem[],
};
