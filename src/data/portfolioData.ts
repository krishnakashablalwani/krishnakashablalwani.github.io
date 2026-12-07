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

export interface ExperienceItem {
  id: string;
  period: string;
  org: string;
  role: string;
  location?: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  category: string;
  status: string;
  date?: string;
  summary?: string;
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

export const PORTFOLIO_DATA = {
  name: 'KRISHNA KASHAB LALWANI',
  firstName: 'KRISHNA',
  middleName: 'KASHAB',
  lastName: 'LALWANI',
  shortTitle: 'Aspiring Web Developer',
  dateOfBirth: '20 Jul 2007',
  location: 'Hyderabad, India',
  bio: 'I am a tech student focusing on Computer Science, Data Science, and Artificial Intelligence. I love diving into complex problems, exploring cutting-edge tech, and participating in fast-paced hackathons. Always eager to learn, build, and connect with fellow developers and tech enthusiasts who are shaping the future of technology.',
  education: [
    {
      id: 'mvsr',
      institution: 'MVSR Engineering College',
      degree: 'Bachelor of Engineering in Computer Science and Engineering',
      duration: '2025 – Present',
      location: 'Hyderabad, India',
      trackLabel: 'TRACK 01 // ON-CAMPUS',
    },
    {
      id: 'bits',
      institution: 'BITS Pilani Digital',
      degree: 'Bachelor of Sciences in Data Science & Artificial Intelligence',
      duration: '2025 – Present',
      location: 'Remote',
      trackLabel: 'TRACK 02 // DATA & AI',
    },
  ] as EducationItem[],
  experiences: [
    {
      id: 'm-martic',
      period: '11/2026 – Present',
      org: 'M-MARTIC - R&D CENTER MVSREC',
      role: 'Technical Head',
      location: 'Hyderabad, India',
    },
    {
      id: 'nova-mvsr',
      period: '09/2026 – Present',
      org: 'Nova Mvsr',
      role: 'Technical Team Member',
      location: 'Hyderabad, India',
    },
    {
      id: 'studlyf',
      period: '03/2026',
      org: 'Studlyf',
      role: 'Organizing Team',
    },
  ] as ExperienceItem[],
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
      title: 'FULL-STACK & DATABASES',
      subtitle: 'Web Engineering & Relational Systems',
      items: [
        { name: 'Next.js', level: 'Full-Stack Web' },
        { name: 'PostgreSQL', level: 'Relational DB' },
        { name: 'MySQL', level: 'Database Design' },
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
  projects: [
    {
      id: 'forivo',
      code: 'PROJECT // 01',
      title: 'Forivo',
      subtitle: 'Persona driven Performance Conditioning',
      category: 'AI Career Tech',
      status: 'CO-FOUNDER',
      highlights: [
        'Co-founded and served as Tech Lead for an AI-powered interview and performance conditioning platform featuring a 4-pillar scoring architecture.',
        'Engineered real-time AI interviewer simulations that adapt to user backgrounds, generate dynamic crisis-management scenarios, and analyze voice pitch and facial cues.',
        'Built and deployed full-stack authentication, session tracking, and low-latency feedback pipelines using Supabase and Vercel CLI.',
      ],
    },
    {
      id: 'drono',
      code: 'PROJECT // 02',
      title: 'Drono',
      subtitle: 'Tactical Single-Pass 3D Reconnaissance Platform',
      category: '3D & Photogrammetry',
      status: '60 FPS WEBGL',
      highlights: [
        'Built a single-pass photogrammetry pipeline that reconstructs metric 3D terrain from linear drone corridor footage in under 45 seconds, reducing UAV loiter exposure by 90%.',
        'Fused SIFT/FLANN visual translation vectors with DJI SRT GPS and barometer telemetry via pyproj, using Laplacian blur filtering and Screened Poisson reconstruction to generate watertight meshes.',
        'Developed a 60 FPS WebGL digital twin canvas (@react-three/fiber) with FLIR/NVG shaders, A* stealth route planning, elevation profiling, and GeoTIFF/OBJ/PLY exports.',
      ],
    },
    {
      id: 'ayucare',
      code: 'PROJECT // 03',
      title: 'AyuCare',
      subtitle: 'Autonomous Multimodal OPD Intake for Indian Healthcare',
      category: 'Healthcare AI',
      status: 'FHIR R4 + ABDM',
      highlights: [
        'Built an autonomous clinical intake platform supporting voice triage across 10+ Indian languages via Bhashini AI and dynamic SOCRATES clinical reasoning trees.',
        'Engineered an OCR extraction pipeline for handwritten prescriptions and lab reports alongside a sub-2-second NLP triage sentinel for acute red-flag detection.',
        'Structured patient records into ABDM-interoperable HL7 FHIR R4 bundles (SNOMED CT, LOINC, NAMASTE) with a 1-click physician review desk that reduced history-taking time by 70%.',
      ],
    },
    {
      id: 'ayucare-ctms',
      code: 'PROJECT // 04',
      title: 'AyuCare-CTMS',
      subtitle: 'Clinical trials for Ayurveda, engineered with precision.',
      category: 'Clinical Systems',
      status: 'SHA-256 SEALED',
      highlights: [
        'Engineered a full-stack clinical trial platform with structured relational modeling, role-based access control, and algorithmic Prakriti phenotyping modules.',
        'Automated pharmacovigilance safety monitoring with background trigger pipelines for real-time adverse event capture and gateway escalation.',
        'Secured clinical trial integrity using append-only immutable audit logs and cryptographically sealed trial phases (SHA-256 HMAC).',
      ],
    },
    {
      id: 'pitchsoup',
      code: 'PROJECT // 05',
      title: 'PitchSoup',
      subtitle: 'AI Fundraising & Pitch Command Center',
      category: 'AI & SaaS',
      status: 'GEMINI 2.5 FLASH',
      highlights: [
        'Architected an AI fundraising platform using Gemini 2.5 Flash to generate 12-slide pitch decks, TAM/SAM/SOM market sizing, and speaker notes from founder prompts.',
        'Built a client-side presentation studio featuring automated voiceovers, keyboard navigation, and clean PDF export.',
        'Developed a real-time VC stress-testing simulator that audits pitch narratives for unit-economic and structural flaws, interrogating founders with dynamic AI follow-up questions.',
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
        'Certificate of Merit for securing 1st place in the Aerothronix Hackathon event conducted as a part of Samvarthan 2k26 held during 17–18 April 2026.',
    },
    {
      id: 'anthah-prerana',
      code: 'WIN // 02',
      title: 'Anthah Prerana 7.0 — International B-Plan Competition',
      organizer: "The Entrepreneur Development Cell, Bhavan's Vivekananda College",
      placement: '2ND PLACE',
      date: '03/2026',
      summary:
        'Certificate of Appreciation for securing 2nd place in Anthah Prerana 7.0, an International Business Plan Competition organized on March 16th, 2026.',
    },
    {
      id: 'ideasprint',
      code: 'WIN // 03',
      title: 'Ideasprint — Samvarthan 2k26',
      organizer: 'MVSR Engineering College',
      placement: '2ND PLACE',
      date: '04/2026',
      summary:
        'Certificate of Merit for securing 2nd place in the Ideasprint event conducted as a part of Samvarthan 2k26 held during 17–18 April 2026.',
    },
    {
      id: 'startupedia',
      code: 'WIN // 04',
      title: "STARTUPEDIA'26 — 12th Edition National Startup Summit",
      organizer: 'Entrepreneurship Cell, Institute of Public Enterprise',
      placement: '3RD PLACE',
      date: '02/2026',
      summary:
        "Secured Third Prize at STARTUPEDIA'26 12th Edition National Level Startup Summit in Hyderabad on 26th & 27th February 2026.",
    },
    {
      id: 'poetry-2',
      code: 'HONOR // 05',
      title: "Published Poet — All That Wasn't Said",
      organizer: 'Bookaholics & Paper Towns',
      placement: 'PUBLISHED',
      date: '05/2026',
      summary:
        'Contributed original poetry to a collection published by Bookaholics and Paper Towns.',
    },
    {
      id: 'poetry-1',
      code: 'HONOR // 06',
      title: 'Published Poet — Last Portrait V.2',
      organizer: 'Bookaholics & Paper Towns',
      placement: 'PUBLISHED',
      date: '08/2025',
      summary:
        'Contributed original poetry to a collection published by Bookaholics and Paper Towns.',
    },
  ] as WinItem[],
};
