import { useState, type FormEvent } from 'react';
import {
  CURATED_FACTS,
  ENGINEERING_NOTES,
  ROTATING_MESSAGES,
} from '../data/personal';
import { Link } from '../lib/Link';
import { DestinationShell } from './DestinationShell';

interface TerminalEntry {
  readonly id: number;
  readonly prompt: string;
  readonly output: string;
}

const INITIAL_BARS = [42, 78, 28, 92, 54, 66, 36] as const;

export function PlaygroundPage() {
  const [commandInput, setCommandInput] = useState<string>('');
  const [entries, setEntries] = useState<readonly TerminalEntry[]>([
    {
      id: 1,
      prompt: 'boot',
      output: 'Organized Chaos local console ready. Type "help" for commands & hidden lore.',
    },
  ]);
  const [lumosActive, setLumosActive] = useState<boolean>(false);
  const [durinUnlocked, setDurinUnlocked] = useState<boolean>(false);
  const [marauderUnlocked, setMarauderUnlocked] = useState<boolean>(false);
  const [factIndex, setFactIndex] = useState<number>(0);
  const [messageIndex, setMessageIndex] = useState<number>(0);
  const [bars, setBars] = useState<number[]>([...INITIAL_BARS]);
  const [sortSteps, setSortSteps] = useState<number>(0);

  const appendEntry = (prompt: string, output: string) => {
    setEntries((prev) => [...prev.slice(-7), { id: Date.now() + prev.length, prompt, output }]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      return;
    }
    const normalized = trimmed.toLowerCase();

    switch (normalized) {
      case 'help':
        appendEntry(
          trimmed,
          'Commands: help, whoami, facts, notes, lumos, nox, mellon, mischief managed, ring, clear',
        );
        break;
      case 'whoami':
        appendEntry(trimmed, 'mohit-verma // B.Tech IT (MUJ 2027) · AI/ML & Systems');
        break;
      case 'facts':
        setFactIndex((prev) => (prev + 1) % CURATED_FACTS.length);
        appendEntry(trimmed, 'Cycled to next curated interesting fact.');
        break;
      case 'notes':
        setMarauderUnlocked(true);
        appendEntry(trimmed, 'Hidden engineering notes unlocked below.');
        break;
      case 'lumos':
        setLumosActive(true);
        appendEntry(trimmed, 'Wand light illuminated. Type "nox" to dim.');
        break;
      case 'nox':
        setLumosActive(false);
        appendEntry(trimmed, 'Wand light extinguished.');
        break;
      case 'mellon':
        setDurinUnlocked(true);
        appendEntry(trimmed, 'The Doors of Durin open — friend archive revealed below.');
        break;
      case 'mischief managed':
        setMarauderUnlocked(true);
        appendEntry(trimmed, 'Map folded. Hidden engineering notes revealed.');
        break;
      case 'ring':
        appendEntry(
          trimmed,
          'One does not simply push unverified metrics to production.',
        );
        break;
      case 'clear':
        setEntries([]);
        break;
      default:
        appendEntry(
          trimmed,
          `Unknown command "${trimmed}". Try "help", "lumos", or "mellon".`,
        );
        break;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCommand(commandInput);
    setCommandInput('');
  };

  const stepSortBars = () => {
    setBars((prev) => {
      const next = [...prev];
      for (let i = 0; i < next.length - 1; i += 1) {
        const left = next[i];
        const right = next[i + 1];
        if (left !== undefined && right !== undefined && left > right) {
          next[i] = right;
          next[i + 1] = left;
          break;
        }
      }
      return next;
    });
    setSortSteps((prev) => prev + 1);
  };

  const shuffleBars = () => {
    setBars((prev) => {
      const rotated = [...prev.slice(2), ...prev.slice(0, 2)].reverse();
      return rotated;
    });
    setSortSteps(0);
  };

  const currentFact = CURATED_FACTS[factIndex] ?? CURATED_FACTS[0] ?? '';
  const currentMessage = ROTATING_MESSAGES[messageIndex] ?? ROTATING_MESSAGES[0] ?? '';

  return (
    <DestinationShell eyebrow="03 / PLAYGROUND" title="Experiments & Lore">
      <div className="playground-layout">
        <section
          className={`play-card-box play-terminal${lumosActive ? ' play-terminal--lumos' : ''}`}
          aria-label="Client-side secret terminal"
        >
          <div className="play-box-head">
            <span className="mono">01 · SECRET CONSOLE</span>
            <div className="play-chips">
              {(['help', 'lumos', 'mellon', 'mischief managed'] as const).map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  className="chip-btn mono"
                  onClick={() => runCommand(cmd)}
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <div className="terminal-log" aria-live="polite">
            {entries.map((entry) => (
              <div key={entry.id} className="terminal-line">
                <span className="terminal-prompt mono">&gt; {entry.prompt}</span>
                <span>{entry.output}</span>
              </div>
            ))}
          </div>

          <form className="terminal-form" onSubmit={handleSubmit}>
            <label htmlFor="playground-cmd" className="skip-link">
              Terminal command
            </label>
            <input
              id="playground-cmd"
              type="text"
              value={commandInput}
              onChange={(event) => setCommandInput(event.target.value)}
              placeholder='Type a command (try "help", "lumos", "mellon")...'
              autoComplete="off"
              spellCheck={false}
            />
            <button type="submit" className="glass-btn">
              Run
            </button>
          </form>
        </section>

        <div className="playground-two-col">
          <section className="play-card-box" aria-label="Interactive pass-sort visualizer">
            <div className="play-box-head">
              <span className="mono">02 · SIGNAL SORT STEPPER</span>
              <span className="mono play-muted">PASS {sortSteps}</span>
            </div>
            <div className="signal-bars" aria-hidden="true">
              {bars.map((value, idx) => (
                <div key={idx} className="signal-bar-col">
                  <div className="signal-bar" style={{ height: `${value}%` }} />
                </div>
              ))}
            </div>
            <div className="play-actions">
              <button type="button" className="glass-btn" onClick={stepSortBars}>
                Step Swap
              </button>
              <button type="button" className="glass-btn glass-btn--ghost" onClick={shuffleBars}>
                Reset Order
              </button>
            </div>
          </section>

          <section className="play-card-box" aria-label="Curated interesting facts">
            <div className="play-box-head">
              <span className="mono">03 · CURATED FACT</span>
              <span className="mono play-muted">
                {factIndex + 1}/{CURATED_FACTS.length}
              </span>
            </div>
            <p className="play-fact">{currentFact}</p>
            <div className="play-actions">
              <button
                type="button"
                className="glass-btn glass-btn--ghost"
                onClick={() => setFactIndex((prev) => (prev + 1) % CURATED_FACTS.length)}
              >
                Next Fact →
              </button>
              <Link to="/lost-in-moria" className="glass-btn glass-btn--ghost">
                Preview 404 Page
              </Link>
            </div>
          </section>
        </div>

        {durinUnlocked ? (
          <aside className="play-secret play-secret--durin">
            <span className="mono">DOORS OF DURIN · UNLOCKED</span>
            <p>
              “Speak, friend, and enter.” — Every project in this workspace keeps its data typed,
              its URLs validated, and its client bundle free of secrets.
            </p>
          </aside>
        ) : null}

        {marauderUnlocked ? (
          <section className="play-secret play-secret--marauder" aria-label="Hidden engineering notes">
            <span className="mono">I SOLEMNLY SWEAR · ENGINEERING NOTES</span>
            <div className="notes-grid">
              {ENGINEERING_NOTES.map((note) => (
                <div key={note.title} className="note-item">
                  <strong>{note.title}</strong>
                  <p>{note.detail}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <footer className="playground-footer">
          <span className="mono">{currentMessage}</span>
          <button
            type="button"
            className="chip-btn mono"
            onClick={() => setMessageIndex((prev) => (prev + 1) % ROTATING_MESSAGES.length)}
          >
            Cycle note ↻
          </button>
        </footer>
      </div>
    </DestinationShell>
  );
}
