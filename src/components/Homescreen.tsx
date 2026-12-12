import { useEffect, useState } from 'react';

function formatClock(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

interface HomescreenProps {
  readonly onOpenPalette: () => void;
}

export function Homescreen({ onOpenPalette }: HomescreenProps) {
  const [clockText, setClockText] = useState<string>(() => formatClock(new Date()));

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setClockText(formatClock(new Date()));
    }, 30_000);
    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="homescreen"
      aria-label="Organized Chaos launcher homescreen"
    >
      <header className="homescreen-status">
        <div className="status-pill">
          <span className="status-pill__dot" aria-hidden="true" />
          <span className="mono">MOHIT VERMA</span>
        </div>
        <div className="status-pill status-pill--center">
          <span className="mono">ORGANIZED CHAOS</span>
        </div>
        <div className="status-pill">
          <span className="mono">{clockText}</span>
          <button
            type="button"
            className="status-palette-btn mono"
            onClick={onOpenPalette}
            aria-label="Open quick navigation palette"
          >
            ⌘K
          </button>
        </div>
      </header>

      <section className="homescreen-stage" aria-label="Interactive emblem">
        <div
          className="launcher-emblem"
          role="img"
          aria-label="Abstract orbital emblem representing Mohit Verma's Organized Chaos workspace"
        >
          <div className="emblem-ring emblem-ring--outer" aria-hidden="true" />
          <div className="emblem-ring emblem-ring--inner" aria-hidden="true" />
          <div className="emblem-orb emblem-orb--warm" aria-hidden="true" />
          <div className="emblem-orb emblem-orb--cool" aria-hidden="true" />
          <div className="emblem-core" aria-hidden="true">
            <span className="emblem-core__mark">✳</span>
          </div>
          <span className="emblem-tag mono" aria-hidden="true">
            AI · SYSTEMS · CRAFT
          </span>
        </div>

        <p className="homescreen-whisper">
          Choose a destination from the dock below — or press <kbd>←</kbd> <kbd>→</kbd> to
          explore.
        </p>
      </section>
    </main>
  );
}
