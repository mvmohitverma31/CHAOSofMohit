import { useState, type FormEvent } from 'react';
import { CONTACT_DETAILS, RESUME_ASSET, RESUME_CONTENT } from '../data/personal';
import { isTrustedExternalUrl } from '../data/projects';
import { useRouter } from '../lib/routerContext';

interface GuideAction {
  readonly reply: string;
  readonly run: () => void;
}

function triggerResumeDownload(): void {
  const anchor = document.createElement('a');
  anchor.href = RESUME_ASSET.url;
  anchor.download = RESUME_ASSET.downloadName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

export function PortfolioGuide() {
  const { navigate } = useRouter();
  const [query, setQuery] = useState<string>('');
  const [reply, setReply] = useState<string>('Can I help you find something?');

  const resolveIntent = (rawInput: string): GuideAction | null => {
    const q = rawInput.trim().toLowerCase();
    if (!q) {
      return null;
    }

    if (q.includes('moodmate') || q.includes('emotion')) {
      return {
        reply: 'Opening the MoodMate case study...',
        run: () => navigate('/projects/moodmate'),
      };
    }
    if (q.includes('asd') || q.includes('fuzzy') || q.includes('screening')) {
      return {
        reply: 'Opening the ASD Risk Screening case study...',
        run: () => navigate('/projects/asd-risk-screening'),
      };
    }
    if (q.includes('amigo') || q.includes('schedul')) {
      return {
        reply: 'Opening the Amigo case study...',
        run: () => navigate('/projects/amigo'),
      };
    }
    if (q.includes('smart pdf') || q.includes('transformer') || q.includes('tts')) {
      return {
        reply: 'Opening the Smart PDF Transformer case study...',
        run: () => navigate('/projects/smart-pdf-transformer'),
      };
    }
    if (q.includes('project') || q.includes('portfolio') || q.includes('build')) {
      return {
        reply: 'Navigating to the Projects gallery...',
        run: () => navigate('/projects'),
      };
    }
    if (q.includes('resume') || q.includes('download') || q.includes('cv') || q.includes('pdf')) {
      return {
        reply: `Downloading ${RESUME_ASSET.downloadName}...`,
        run: triggerResumeDownload,
      };
    }
    if (q.includes('linkedin')) {
      return {
        reply: 'Opening LinkedIn profile in a new tab...',
        run: () => {
          if (isTrustedExternalUrl(CONTACT_DETAILS.linkedinUrl)) {
            window.open(CONTACT_DETAILS.linkedinUrl, '_blank', 'noopener,noreferrer');
          }
        },
      };
    }
    if (q.includes('github') || q.includes('repo')) {
      return {
        reply: 'Opening GitHub profile in a new tab...',
        run: () => {
          if (isTrustedExternalUrl(CONTACT_DETAILS.githubUrl)) {
            window.open(CONTACT_DETAILS.githubUrl, '_blank', 'noopener,noreferrer');
          }
        },
      };
    }
    if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('talk')) {
      return {
        reply: 'Taking you to the Contact page...',
        run: () => navigate('/contact'),
      };
    }
    if (q.includes('skill') || q.includes('stack') || q.includes('python') || q.includes('tech')) {
      return {
        reply: `Core stack: ${RESUME_CONTENT.skills.map((s) => `${s.group} (${s.items})`).slice(0, 3).join(' · ')}. Opening About...`,
        run: () => navigate('/about'),
      };
    }
    if (
      q.includes('education') ||
      q.includes('cgpa') ||
      q.includes('degree') ||
      q.includes('manipal')
    ) {
      return {
        reply: `${RESUME_CONTENT.education.degree} at ${RESUME_CONTENT.education.institution} (CGPA ${RESUME_CONTENT.education.cgpa}). Opening About...`,
        run: () => navigate('/about'),
      };
    }
    if (q.includes('experience') || q.includes('intern') || q.includes('timbuktu')) {
      return {
        reply: `${RESUME_CONTENT.experience.role} at ${RESUME_CONTENT.experience.company}. Opening About...`,
        run: () => navigate('/about'),
      };
    }

    return null;
  };

  const handleAsk = (text: string) => {
    const action = resolveIntent(text);
    if (!action) {
      setReply(
        'Try asking about projects, MoodMate, ASD, Amigo, Smart PDF, skills, education, experience, resume, or contact.',
      );
      return;
    }
    setReply(action.reply);
    action.run();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleAsk(query);
    setQuery('');
  };

  return (
    <aside className="portfolio-guide" aria-label="Portfolio Guide">
      <div className="portfolio-guide__head">
        <div className="portfolio-guide__title">
          <span className="portfolio-guide__dot" aria-hidden="true" />
          <span className="mono">PORTFOLIO GUIDE</span>
        </div>
        <p className="portfolio-guide__reply">{reply}</p>
      </div>

      <form className="portfolio-guide__form" onSubmit={handleSubmit}>
        <label htmlFor="portfolio-guide-input" className="sr-only">
          Ask Portfolio Guide
        </label>
        <input
          id="portfolio-guide-input"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ask for MoodMate, education, skills, resume, contact..."
        />
        <button type="submit" className="glass-btn">
          Go
        </button>
      </form>

      <div className="portfolio-guide__chips">
        {['Projects', 'MoodMate', 'Education', 'Experience', 'Download CV', 'Contact'].map(
          (chip) => (
            <button
              key={chip}
              type="button"
              className="guide-chip mono"
              onClick={() => handleAsk(chip)}
            >
              {chip}
            </button>
          ),
        )}
      </div>
    </aside>
  );
}
