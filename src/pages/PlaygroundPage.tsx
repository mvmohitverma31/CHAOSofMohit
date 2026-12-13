import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { getDailyFact } from '../data/facts';
import { CONTACT_DETAILS, RESUME_ASSET, RESUME_CONTENT } from '../data/personal';
import { fetchOwnedPublicRepos, resolveRepoByName, type GitHubRepo } from '../lib/githubRepos';
import { isTrustedExternalUrl } from '../data/projects';
import { Link } from '../lib/Link';
import type { LiveTimeState } from '../lib/time';

interface TerminalEntry {
  readonly id: number;
  readonly prompt: string;
  readonly output: readonly string[];
}

interface PlaygroundPageProps {
  readonly time: LiveTimeState;
}

export function PlaygroundPage({ time }: PlaygroundPageProps) {
  const [commandInput, setCommandInput] = useState<string>('');
  const [terminalTheme, setTerminalTheme] = useState<'nox' | 'lumos'>('nox');
  const [history, setHistory] = useState<readonly string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [entries, setEntries] = useState<readonly TerminalEntry[]>([
    {
      id: 1,
      prompt: 'session',
      output: [
        'ORGANIZED CHAOS SHELL / MOHIT VERMA',
        'Connected to portfolio workspace.',
        'Type help to explore commands.',
      ],
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const logRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const el = logRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries, isLoading]);

  const appendEntry = (prompt: string, output: readonly string[]) => {
    setEntries((prev) => [...prev, { id: Date.now() + prev.length, prompt, output }]);
  };

  const loadRepos = async (): Promise<{
    readonly repos: readonly GitHubRepo[];
    readonly notice?: string;
  } | null> => {
    setIsLoading(true);
    try {
      const outcome = await fetchOwnedPublicRepos();
      return { repos: outcome.repos, notice: outcome.notice };
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unable to reach GitHub API';
      appendEntry('github-api', [`Error: ${msg}. Try again in a moment.`]);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const runCommand = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      return;
    }

    setHistory((prev) => [...prev, trimmed]);
    setHistoryCursor(-1);

    const lower = trimmed.toLowerCase();

    if (lower === 'project' || lower.startsWith('project ')) {
      const query = trimmed.slice('project'.length).trim();
      if (!query) {
        appendEntry(trimmed, ['Usage: project <name>  (example: project MoodMate)']);
        return;
      }
      const outcome = await loadRepos();
      if (!outcome) {
        return;
      }
      const result = resolveRepoByName(outcome.repos, query);
      if (result.kind === 'match') {
        appendEntry(trimmed, [
          result.repo.name,
          result.repo.description ?? 'No description provided on GitHub.',
          `Run "link ${result.repo.name}" to open its GitHub repository.`,
        ]);
      } else if (result.kind === 'ambiguous') {
        appendEntry(trimmed, [
          `Multiple repositories match "${query}":`,
          ...result.matches.map((r) => `  - ${r.name}`),
          'Specify a fuller repository name.',
        ]);
      } else {
        appendEntry(trimmed, [
          `No owned public repository matched "${query}". Run "projects" to list all repositories.`,
        ]);
      }
      return;
    }

    if (lower === 'link' || lower.startsWith('link ')) {
      const query = trimmed.slice('link'.length).trim();
      if (!query) {
        appendEntry(trimmed, ['Usage: link <name>  (example: link MoodMate)']);
        return;
      }
      const outcome = await loadRepos();
      if (!outcome) {
        return;
      }
      const result = resolveRepoByName(outcome.repos, query);
      if (result.kind === 'match') {
        window.open(result.repo.htmlUrl, '_blank', 'noopener,noreferrer');
        appendEntry(trimmed, [`Opened ${result.repo.name} in a new tab.`]);
      } else if (result.kind === 'ambiguous') {
        appendEntry(trimmed, [
          `Multiple repositories match "${query}":`,
          ...result.matches.map((r) => `  - ${r.name}`),
          'Specify a fuller repository name before opening.',
        ]);
      } else {
        appendEntry(trimmed, [
          `Could not resolve "${query}" in owned GitHub repositories. Run "projects" to see available names.`,
        ]);
      }
      return;
    }

    switch (lower) {
      case 'help':
        appendEntry(trimmed, [
          'Available commands:',
          '  help            — list supported commands',
          '  whoami          — introduction and technical focus',
          '  projects        — list all owned public GitHub repositories',
          '  project <name>  — show repository description',
          '  link <name>     — open repository on GitHub in a new tab',
          '  experience      — concise work experience summary',
          '  education       — academic background and technical focus',
          '  stack           — grouped technical skills and tools',
          '  skills          — alias for stack',
          '  about           — education and internship summary',
          '  time            — live local clock, weekday, and date',
          '  fact            — today’s daily fact',
          '  resume          — download Mohit Verma resume PDF',
          '  linkedin        — open LinkedIn profile in a new tab',
          '  github          — open GitHub profile in a new tab',
          '  contact         — email, LinkedIn, and GitHub',
          '  lumos / nox     — switch terminal daylight / dark theme',
          '  clear           — clear terminal output',
        ]);
        break;
      case 'whoami':
        appendEntry(trimmed, [
          `${RESUME_CONTENT.name} — ${RESUME_CONTENT.headline}`,
          'Focus: end-to-end LLM + ML pipelines, data systems, and local-first software.',
        ]);
        break;
      case 'projects': {
        const outcome = await loadRepos();
        if (!outcome) {
          return;
        }
        if (outcome.repos.length === 0) {
          appendEntry(trimmed, ['No public owned repositories found for mvmohitverma31.']);
          return;
        }
        const lines = outcome.repos.map(
          (repo, index) => `${String(index + 1).padStart(2, '0')}  ${repo.name}`,
        );
        if (outcome.notice) {
          lines.push('', `[note] ${outcome.notice}`);
        }
        appendEntry(trimmed, lines);
        break;
      }
      case 'experience':
        appendEntry(trimmed, [
          `${RESUME_CONTENT.experience.role} — ${RESUME_CONTENT.experience.company} (${RESUME_CONTENT.experience.period})`,
          ...RESUME_CONTENT.experience.bullets.map((b) => `  · ${b}`),
        ]);
        break;
      case 'education':
        appendEntry(trimmed, [
          `${RESUME_CONTENT.education.degree} — ${RESUME_CONTENT.education.institution}`,
          `CGPA: ${RESUME_CONTENT.education.cgpa}`,
          `Focus: Python, Machine Learning, Artificial Intelligence, Data Analytics & Systems.`,
        ]);
        break;
      case 'stack':
      case 'skills':
        appendEntry(
          trimmed,
          RESUME_CONTENT.skills.map((s) => `${s.group}: ${s.items}`),
        );
        break;
      case 'about':
        appendEntry(trimmed, [
          `${RESUME_CONTENT.education.degree}, ${RESUME_CONTENT.education.institution} (CGPA ${RESUME_CONTENT.education.cgpa}).`,
          `${RESUME_CONTENT.experience.role} — ${RESUME_CONTENT.experience.company} (${RESUME_CONTENT.experience.period}).`,
        ]);
        break;
      case 'time':
        appendEntry(trimmed, [`${time.timeText} · ${time.dateLine}`]);
        break;
      case 'fact': {
        const todayFact = getDailyFact(time.dayOfMonth);
        appendEntry(trimmed, [
          `FACT ${todayFact.number} / 31 · ${todayFact.category.toUpperCase()}`,
          todayFact.text,
        ]);
        break;
      }
      case 'resume': {
        const anchor = document.createElement('a');
        anchor.href = RESUME_ASSET.url;
        anchor.download = RESUME_ASSET.downloadName;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        appendEntry(trimmed, [`Downloading ${RESUME_ASSET.downloadName}...`]);
        break;
      }
      case 'linkedin':
        if (isTrustedExternalUrl(CONTACT_DETAILS.linkedinUrl)) {
          window.open(CONTACT_DETAILS.linkedinUrl, '_blank', 'noopener,noreferrer');
          appendEntry(trimmed, [`Opened LinkedIn: ${CONTACT_DETAILS.linkedinUrl}`]);
        }
        break;
      case 'github':
        if (isTrustedExternalUrl(CONTACT_DETAILS.githubUrl)) {
          window.open(CONTACT_DETAILS.githubUrl, '_blank', 'noopener,noreferrer');
          appendEntry(trimmed, [`Opened GitHub: ${CONTACT_DETAILS.githubUrl}`]);
        }
        break;
      case 'contact':
        appendEntry(trimmed, [
          `Email:    ${CONTACT_DETAILS.email}`,
          `LinkedIn: ${CONTACT_DETAILS.linkedinUrl}`,
          `GitHub:   ${CONTACT_DETAILS.githubUrl}`,
        ]);
        break;
      case 'lumos':
        setTerminalTheme('lumos');
        appendEntry(trimmed, ['Terminal theme switched to Lumos (warm daylight).']);
        break;
      case 'nox':
        setTerminalTheme('nox');
        appendEntry(trimmed, ['Terminal theme restored to Nox (dark terminal).']);
        break;
      case 'clear':
        setEntries([]);
        break;
      default:
        appendEntry(trimmed, [
          `Command not found: "${trimmed}". Type "help" to list supported commands.`,
        ]);
        break;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const current = commandInput;
    setCommandInput('');
    void runCommand(current);
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (history.length === 0) {
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      const nextCursor =
        historyCursor === -1 ? history.length - 1 : Math.max(0, historyCursor - 1);
      const item = history[nextCursor];
      if (item !== undefined) {
        setHistoryCursor(nextCursor);
        setCommandInput(item);
      }
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyCursor === -1) {
        return;
      }
      const nextCursor = historyCursor + 1;
      if (nextCursor >= history.length) {
        setHistoryCursor(-1);
        setCommandInput('');
      } else {
        const item = history[nextCursor];
        if (item !== undefined) {
          setHistoryCursor(nextCursor);
          setCommandInput(item);
        }
      }
    }
  };

  return (
    <main id="main-content" className="playground-stage" tabIndex={-1}>
      <div className="destination-topbar playground-stage__bar">
        <Link to="/" className="shell-back-link shell-back-link--dark">
          <span aria-hidden="true">←</span> Home
          <kbd className="shell-kbd">Esc</kbd>
        </Link>
        <span className="playground-stage__hint mono">PLAYGROUND · TERMINAL</span>
      </div>

      <section
        className={`standalone-terminal${
          terminalTheme === 'lumos' ? ' standalone-terminal--lumos' : ''
        }`}
        aria-label="Mohit's Terminal"
        onClick={() => inputRef.current?.focus()}
      >
        <header className="terminal-titlebar">
          <div className="terminal-titlebar__left">
            <span className="terminal-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <svg
              viewBox="0 0 20 20"
              className="terminal-titlebar__icon"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <rect x="2.5" y="3.5" width="15" height="13" rx="2" />
              <path d="m6 8 3 2.5L6 13" />
              <path d="M10.5 13H14" />
            </svg>
            <span className="terminal-titlebar__name mono">Mohit&apos;s Terminal</span>
          </div>

          <div className="terminal-titlebar__actions">
            {(['help', 'projects', 'experience', 'fact', 'lumos', 'nox', 'clear'] as const).map(
              (cmd) => (
                <button
                  key={cmd}
                  type="button"
                  className="term-chip mono"
                  onClick={(event) => {
                    event.stopPropagation();
                    void runCommand(cmd);
                    inputRef.current?.focus();
                  }}
                >
                  {cmd}
                </button>
              ),
            )}
          </div>
        </header>

        <div ref={logRef} className="standalone-terminal__body" aria-live="polite">
          {entries.length === 0 && !isLoading ? (
            <p className="terminal-empty mono">Screen cleared. Type &quot;help&quot;.</p>
          ) : (
            entries.map((entry) => (
              <div key={entry.id} className="terminal-entry">
                <div className="terminal-cmd-row mono">
                  <span className="terminal-user">mohit@chaos</span>
                  <span className="terminal-sep">:~$</span>
                  <span>{entry.prompt}</span>
                </div>
                {entry.output.map((line, index) => (
                  <pre key={`${entry.id}-${index}`} className="terminal-out-line">
                    {line}
                  </pre>
                ))}
              </div>
            ))
          )}
          {isLoading ? (
            <p className="terminal-empty mono">Fetching public repositories from GitHub...</p>
          ) : null}

          <form className="standalone-terminal__prompt" onSubmit={handleSubmit}>
            <label htmlFor="playground-cmd" className="terminal-user mono">
              mohit@chaos:~$
            </label>
            <input
              ref={inputRef}
              id="playground-cmd"
              type="text"
              value={commandInput}
              onChange={(event) => setCommandInput(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder='Try "help", "projects", "project MoodMate", "fact", "time"...'
              autoComplete="off"
              spellCheck={false}
            />
            <span className="terminal-cursor" aria-hidden="true" />
          </form>
        </div>
      </section>
    </main>
  );
}
