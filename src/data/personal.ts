export type AboutSectionId = 'bio' | 'education' | 'work' | 'experience';

export interface AboutSectionContent {
  readonly id: AboutSectionId;
  readonly tab: 'Bio' | 'Education' | 'Work' | 'Experience';
  readonly eyebrow: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly tags: readonly string[];
}

export const ABOUT_SECTIONS: readonly AboutSectionContent[] = [
  {
    id: 'bio',
    tab: 'Bio',
    eyebrow: 'WHO IS THIS?',
    heading: 'Mostly curious, mildly caffeinated, and stubborn about clean systems.',
    paragraphs: [
      'I’m Mohit Verma — an AI/ML and Python builder who likes taking messy, ambiguous problems and poking at them until they turn into working software.',
      'Half my time goes into figuring out why a model, API, or database query behaved differently than expected; the other half goes into building interfaces that don’t feel like a chore to use.',
      'I care about honest metrics, reproducible builds, and keeping experimental work fun without pretending a weekend prototype is production infrastructure.',
    ],
    tags: ['Applied AI/ML', 'Python', 'Systems Thinking', 'Experimental Builds'],
  },
  {
    id: 'education',
    tab: 'Education',
    eyebrow: 'LEARNING ENVIRONMENT · MANIPAL UNIVERSITY JAIPUR',
    heading: 'B.Tech. in Information Technology (CGPA: 7.6).',
    paragraphs: [
      'Studying Information Technology at Manipal University Jaipur, where foundational coursework in algorithms, databases, and operating systems connects directly to applied machine learning, LLM pipelines, and backend engineering.',
      'Core coursework: Data Structures & Algorithms, Object-Oriented Programming, Machine Learning, Artificial Intelligence, Database Management Systems, Data Warehousing & Mining, ELT/ETL, Big Data Analytics, Computer Networks, and Operating Systems.',
    ],
    tags: [],
  },
  {
    id: 'work',
    tab: 'Work',
    eyebrow: 'DATA ANALYTICS INTERN · TIMBUKTU ENTERTAINMENT PVT. LTD.',
    heading: 'Turning noisy social-media exports into structured, queryable data.',
    paragraphs: [
      'At Timbuktu Entertainment Pvt. Ltd., I worked across multiple data tools and workflows: sourcing social-media records from external platforms, cleaning and classifying unstructured inputs using Python preprocessing, and integrating the structured datasets into the backend database.',
      'I also built recurring performance reports and visualizations in Power BI and Excel, reporting directly to a Senior Engineering Manager.',
    ],
    tags: ['Python Preprocessing', 'Data Sourcing & Cleaning', 'Classification', 'Database Integration', 'Power BI & Excel'],
  },
  {
    id: 'experience',
    tab: 'Experience',
    eyebrow: 'TIMBUKTU ENTERTAINMENT PVT. LTD. · JUL – AUG 2024',
    heading: 'Data Analytics Intern — Social Media Data.',
    paragraphs: [
      'Measurable dataset expansion across sourcing, Python preprocessing, classification, backend database integration, and downstream Power BI / Excel reporting.',
    ],
    tags: ['Jul – Aug 2024', '~2,000 → 2,800+ Records', '40%+ Usable Growth'],
  },
];

export const HOMESCREEN_NOTES: readonly string[] = [
  'Currently exploring hybrid LLM + classical ML pipelines and local-first browser storage.',
  'Preferring honest metrics, reproducible builds, and interfaces that stay out of the way.',
  'Press ⌘K anywhere to jump directly to a destination or case study.',
];

export const RESUME_CONTENT = {
  name: 'Mohit Verma',
  headline: 'B.Tech. Information Technology · AI/ML Engineering · Python · Data Analytics',
  location: 'Jaipur, India',
  summary:
    'B.Tech. Information Technology student focused on applied AI/ML and software engineering. Developed and deployed end-to-end systems spanning LLMs, machine learning, data pipelines, APIs, and full-stack applications.',
  experience: {
    role: 'Data Analytics Intern — Social Media Data',
    company: 'Timbuktu Entertainment Pvt. Ltd.',
    period: 'Jul 2024 – Aug 2024',
    bullets: [
      'Expanded the usable social-media dataset from ~2,000 to 2,800+ records (40%+ growth) by sourcing, cleaning, and classifying data from external platforms.',
      'Integrated cleaned and classified datasets into the backend database, maintaining structured data for downstream analysis and reporting.',
      'Created recurring performance reports and visualizations in Power BI and Excel, reporting to a Senior Engineering Manager, with Python used for preprocessing unstructured inputs.',
    ],
  },
  education: {
    degree: 'B.Tech. in Information Technology',
    institution: 'Manipal University Jaipur',
    expected: 'Expected 2027',
    cgpa: '7.6',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Machine Learning',
      'Artificial Intelligence',
      'Database Management Systems',
      'Data Warehousing & Mining',
      'ELT/ETL',
      'Big Data Analytics',
      'Computer Networks',
      'Operating Systems',
    ],
  },
  skills: [
    { group: 'Languages', items: 'Python · SQL · C++ · JavaScript · TypeScript' },
    { group: 'ML & AI', items: 'Scikit-learn · Machine Learning · LLM APIs · Model Evaluation' },
    { group: 'Data & Analytics', items: 'Pandas · NumPy · Matplotlib · Power BI · Excel · EDA' },
    { group: 'Backend & APIs', items: 'FastAPI · Flask · REST APIs · Backend Development' },
    { group: 'Frontend & DB', items: 'React.js · HTML · CSS · MySQL' },
    { group: 'Tools', items: 'Git · GitHub · Joblib' },
  ],
  achievements: [
    'Submitted a patent application for the proposed MoodMate conversational emotional-intelligence system.',
    'Documented the hybrid ML + fuzzy-logic ASD Risk Screening methodology, experiments, and findings in a research paper.',
  ],
} as const;

export const RESUME_ASSET = {
  url: '/MOHIT%20VERMA.pdf',
  downloadName: 'Mohit-Verma-Resume.pdf',
  displayPath: 'public/MOHIT VERMA.pdf',
} as const;

export const CONTACT_DETAILS = {
  email: 'mvmohitverma.31@gmail.com',
  mailtoHref: 'mailto:mvmohitverma.31@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/mohitverma1805',
  githubUrl: 'https://github.com/mvmohitverma31',
} as const;
