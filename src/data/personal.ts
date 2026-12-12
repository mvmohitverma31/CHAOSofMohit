export interface AboutChapter {
  readonly id: 'perspective' | 'education' | 'internship';
  readonly tab: string;
  readonly eyebrow: string;
  readonly heading: string;
  readonly body: string;
  readonly tags: readonly string[];
}

export const ABOUT_CHAPTERS: readonly AboutChapter[] = [
  {
    id: 'perspective',
    tab: '01 · Focus',
    eyebrow: 'HOW I WORK',
    heading: 'Turning messy signals into structured systems.',
    body: 'I am Mohit Verma, focused on applied AI/ML, Python, data analytics, and software engineering. I enjoy bridging raw data pipelines and machine-learning models with clear, usable interfaces.',
    tags: ['Applied AI/ML', 'Python', 'Data Analytics', 'Software Engineering'],
  },
  {
    id: 'education',
    tab: '02 · MUJ',
    eyebrow: 'EDUCATION',
    heading: 'B.Tech in Information Technology — Manipal University Jaipur.',
    body: 'Pursuing my undergraduate degree in Information Technology at Manipal University Jaipur with expected graduation in 2027, building hands-on systems across machine learning, scheduling, and document tooling.',
    tags: ['Manipal University Jaipur', 'B.Tech IT', 'Expected 2027'],
  },
  {
    id: 'internship',
    tab: '03 · Timbuktu',
    eyebrow: 'JULY – AUGUST 2024',
    heading: 'Data Analytics Intern — Social Media Data, Timbuktu Entertainment Pvt. Ltd.',
    body: 'Worked on social-media data sourcing, cleaning, and classification—growing the usable dataset from approximately 2,000 to 2,800+ records—alongside database integration and Power BI / Excel reporting.',
    tags: ['Data Sourcing & Cleaning', '2,000 → 2,800+ Records', 'Database Integration', 'Power BI & Excel'],
  },
];

export const CURATED_FACTS: readonly string[] = [
  'The term "bug" in engineering predates software—Thomas Edison wrote about "bugs" in electrical designs as early as 1878.',
  'HTTP status code 418 ("I\'m a teapot") was defined in RFC 2324 as an April Fools\' joke in 1998 and remains reserved in several frameworks.',
  'In fuzzy logic, truth values are continuous between 0 and 1 rather than strictly binary, making it natural for borderline classification signals.',
  'IndexedDB is transactional and asynchronous inside the browser, allowing offline-first apps like schedulers to persist structured data without a server.',
];

export const ENGINEERING_NOTES: readonly { readonly title: string; readonly detail: string }[] = [
  {
    title: 'Note #01 · Pure Static Routing',
    detail:
      'Route slugs in /projects/:slug are validated against the static PROJECTS array—unknown paths fall through to the 404 experience without dynamic code evaluation.',
  },
  {
    title: 'Note #02 · Motion Respect',
    detail:
      'Every ambient orb drift, dock lift, and visualizer bar transition yields immediately when prefers-reduced-motion: reduce is active.',
  },
  {
    title: 'Note #03 · Honest Metrics',
    detail:
      'Model scores in case studies are explicitly labelled as reported evaluation results, and experimental screening tools carry clear non-diagnostic notices.',
  },
];

export const ROTATING_MESSAGES: readonly string[] = [
  'Built client-side with zero trackers and zero fake forms.',
  'Press Esc from any nested destination to return to the launcher.',
  'Speak "mellon" in the playground terminal to unlock the Doors of Durin.',
  'Try "lumos" or "mischief managed" in the secret console.',
];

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
