import type { ProjectData } from '../types/portfolio';

export const PROJECTS: readonly ProjectData[] = [
  {
    slug: 'moodmate',
    number: '01',
    shortTitle: 'MoodMate',
    title: 'MoodMate — AI-Powered Emotional Intelligence & Behavioural Analysis System',
    category: 'Hybrid LLM × ML Pipeline',
    accent: 'peach',
    glowHex: '#f47b4b',
    imageUrl: '/images/moodmate-editorial.jpg',
    imageAlt: 'Warm abstract light waves representing conversational emotional patterns',
    summary:
      'A hybrid LLM and ML pipeline that converts natural-language conversations into structured behavioural features and predicts 16 emotional dimensions.',
    distinguishingDetail: '16-dimension emotion regression · R² = 0.85, MAE = 0.14 (reported)',
    problem:
      'Unstructured conversational check-ins carry subtle behavioural cues that simple sentiment polarity (positive/negative) misses, making longitudinal emotional tracking shallow.',
    solution:
      'MoodMate pairs language-model feature extraction with an ExtraTreesRegressor model to map natural-language conversations onto 16 continuous emotional dimensions, backed by persistent history and longitudinal analytics.',
    architecture: [
      'React frontend for conversational check-ins, emotion breakdowns, and longitudinal trend views',
      'FastAPI backend orchestrating natural-language feature extraction via the Gemini API',
      'Scikit-learn ExtraTreesRegressor pipeline predicting 16 emotional dimensions from structured behavioural features',
      'MySQL persistence layer storing conversation history, inferred emotion profiles, and behavioural tracking records',
    ],
    technology: [
      'Python',
      'Gemini API',
      'Scikit-learn',
      'ExtraTreesRegressor',
      'FastAPI',
      'React',
      'MySQL',
    ],
    highlights: [
      'Conversational analysis and 16-dimension emotional prediction',
      'Persistent conversation and emotion history',
      'Behavioural tracking with longitudinal analytics',
    ],
    metrics: [
      { label: 'R² Score', value: '0.85', qualifier: 'Reported evaluation result' },
      { label: 'MAE', value: '0.14', qualifier: 'Reported evaluation result' },
      { label: 'Dimensions', value: '16', qualifier: 'Predicted emotional states' },
    ],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/mvmohitverma31/MOODMATE',
        kind: 'repo',
      },
    ],
  },
  {
    slug: 'asd-risk-screening',
    number: '02',
    shortTitle: 'ASD Screening',
    title: 'ASD Risk Screening — Hybrid Machine Learning & Fuzzy Logic',
    category: 'Research · Fuzzy Inference × ML',
    accent: 'lilac',
    glowHex: '#c9b7e9',
    imageUrl: '/images/asd-editorial.jpg',
    imageAlt: 'Minimal geometric architecture representing structured decision pathways',
    summary:
      'An experimental proof-of-concept screening system combining behavioural features, a fuzzy inference system and a hybrid machine-learning workflow with an interactive 3D screening interface.',
    distinguishingDetail: 'Hybrid RF / CART / ID3 + fuzzy logic · ~95–96% reported accuracy',
    problem:
      'Binary screening thresholds can feel brittle near borderline behavioural scores where uncertainty and graded symptom patterns matter.',
    solution:
      'Combines classical tree-based classifiers (Random Forest, CART, ID3) with a fuzzy-logic inference layer to interpret behavioural features into transparent risk signals, wrapped in an interactive 3D screening interface.',
    architecture: [
      'Behavioural feature preprocessing and classification workflow in Python with Scikit-learn',
      'Ensemble and decision-tree models comparing Random Forest, CART, and ID3',
      'Fuzzy inference layer smoothing boundary cases into interpretable risk levels',
      'FastAPI service layer connected to an interactive 3D screening interface',
    ],
    technology: [
      'Python',
      'Scikit-learn',
      'Random Forest',
      'CART',
      'ID3',
      'FastAPI',
      'Fuzzy Logic',
    ],
    highlights: [
      'Hybrid machine-learning and fuzzy-logic risk interpretation',
      'Interactive 3D screening interface',
      'Documented methodology in accompanying research paper',
    ],
    metrics: [
      {
        label: 'Accuracy',
        value: '~95–96%',
        qualifier: 'Reported on evaluated dataset',
      },
      { label: 'Models', value: '3 + Fuzzy', qualifier: 'Random Forest, CART, ID3 & FIS' },
    ],
    disclaimer:
      'Experimental proof-of-concept research project only. This is NOT a clinical diagnostic tool, makes no medical claims, and does not carry clinical approval.',
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/mvmohitverma31/ASD-Detection',
        kind: 'repo',
      },
      {
        label: 'Research Paper',
        href: 'https://docs.google.com/document/d/1KBcMBTBntDNorLW_KFBbVYU9PQL3Lvit/edit',
        kind: 'paper',
      },
    ],
  },
  {
    slug: 'amigo',
    number: '03',
    shortTitle: 'Amigo',
    title: 'Amigo — Adaptive Personal Scheduler',
    category: 'Offline-First · Constraint Scheduling',
    accent: 'sage',
    glowHex: '#8fd19e',
    imageUrl: '/images/amigo-editorial.jpg',
    imageAlt: 'Minimalist desk planner and timepiece representing adaptive scheduling',
    summary:
      'An offline-first adaptive scheduler that generates daily and weekly schedules from user preferences, deadlines and fixed commitments, adapting future plans from execution history.',
    distinguishingDetail: 'Local IndexedDB via Dexie · Conflict, break & buffer-aware',
    problem:
      'Static calendars break as soon as one task overruns, while cloud-only planners lock personal routine data behind accounts and network availability.',
    solution:
      'Amigo computes constraint-aware daily and weekly schedules locally in the browser—respecting fixed commitments, breaks, and transition buffers—and refines future blocks using recorded execution history.',
    architecture: [
      'TypeScript + React + Vite client application styled with Tailwind CSS',
      'Local-first persistence powered by Dexie over browser IndexedDB',
      'Constraint-aware scheduling engine handling conflicts, breaks, and transition buffers',
      'Execution-history feedback loop for responsible local personalization (backend planned, not deployed)',
    ],
    technology: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Dexie', 'IndexedDB'],
    highlights: [
      'Constraint-aware daily and weekly schedule generation',
      'Handles conflicts, breaks, and transition buffers',
      'Offline-first local persistence with responsible personalization',
    ],
    metrics: [
      { label: 'Persistence', value: 'IndexedDB', qualifier: 'Offline-first via Dexie' },
      { label: 'Scope', value: 'Local Client', qualifier: 'Backend planned in README' },
    ],
    disclaimer:
      'Runs locally in the browser via IndexedDB. No multi-user cloud service or backend is currently deployed.',
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/mvmohitverma31/Amigo-',
        kind: 'repo',
      },
    ],
  },
  {
    slug: 'smart-pdf-transformer',
    number: '04',
    shortTitle: 'PDF Transformer',
    title: 'Smart PDF Transformer — Document Intelligence Workspace',
    category: 'Document Intelligence · Speech & Export',
    accent: 'sky',
    glowHex: '#6c8cff',
    imageUrl: '/images/pdf-editorial.jpg',
    imageAlt: 'Close-up of printed paper pages representing document extraction and export',
    summary:
      'A document workspace supporting PDF and Word extraction, multi-language translation, text-to-speech and multi-format document export.',
    distinguishingDetail: 'Recursive translation chunking · Unicode PDF & Web Speech TTS',
    problem:
      'Long PDFs and Word documents frequently hit translation length limits, lose Unicode characters on re-export, and lack built-in accessible audio playback.',
    solution:
      'Provides a unified Flask document workspace that extracts PDF/Word text, chunks long passages recursively for translation, exports Unicode-safe PDF/Word/text files, and reads content aloud via the Web Speech API.',
    architecture: [
      'Python Flask backend handling document upload, parsing, and export pipelines',
      'PyMuPDF and python-docx extraction layer with recursive text chunking for large translations',
      'ReportLab Unicode-aware PDF generator alongside Word and plain-text exporters',
      'HTML/CSS/JavaScript workspace integrating browser Web Speech API playback controls',
    ],
    technology: [
      'Python',
      'Flask',
      'PyMuPDF',
      'python-docx',
      'ReportLab',
      'HTML',
      'CSS',
      'JavaScript',
      'Web Speech API',
    ],
    highlights: [
      'Document extraction and parsing for PDF and Word files',
      'Recursive text chunking for large translation requests',
      'Unicode-aware PDF generation plus Word, PDF, and text exports',
      'Browser speech synthesis with playback controls',
    ],
    metrics: [
      { label: 'Exports', value: '3 Formats', qualifier: 'PDF, Word & plain text' },
      { label: 'Audio', value: 'Web Speech', qualifier: 'Browser speech synthesis' },
    ],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/mvmohitverma31/Smart-PDF-Transformer',
        kind: 'repo',
      },
    ],
  },
];

export const MORE_PROJECTS_URL = 'https://github.com/mvmohitverma31?tab=repositories';

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

const TRUSTED_EXTERNAL_HOSTS = new Set<string>([
  'github.com',
  'linkedin.com',
  'www.linkedin.com',
  'docs.google.com',
]);

export function isTrustedExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') {
      return false;
    }
    if (parsed.username !== '' || parsed.password !== '') {
      return false;
    }
    return TRUSTED_EXTERNAL_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}
