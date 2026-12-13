import { useEffect, useRef, useState } from 'react';
import { getDailyFact } from '../data/facts';
import { HOMESCREEN_NOTES } from '../data/personal';
import type { LiveTimeState } from '../lib/time';
import { DataVizGraphic } from './homescreen/DataVizGraphic';
import { MlPipelineGraphic } from './homescreen/MlPipelineGraphic';
import { PythonSnippet } from './homescreen/PythonSnippet';
import { LiveClock } from './LiveClock';
import { DataSculptureField } from './sculptures/DataSculptureField';

interface HomescreenProps {
  readonly time: LiveTimeState;
  readonly onOpenPalette: () => void;
}

export function Homescreen({ time, onOpenPalette }: HomescreenProps) {
  const [noteIndex, setNoteIndex] = useState<number>(0);
  const workspaceRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || window.innerWidth < 1040) {
        return;
      }
      const nx = (event.clientX / window.innerWidth - 0.5) * 2;
      const ny = (event.clientY / window.innerHeight - 0.5) * 2;

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = window.requestAnimationFrame(() => {
        const el = workspaceRef.current;
        if (el) {
          el.style.setProperty('--px', nx.toFixed(3));
          el.style.setProperty('--py', ny.toFixed(3));
        }
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const dailyFact = getDailyFact(time.dayOfMonth);
  const activeNote = HOMESCREEN_NOTES[noteIndex] ?? HOMESCREEN_NOTES[0] ?? '';

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="homescreen"
      aria-label="Organized Chaos engineering workspace"
    >
      <header className="homescreen-status">
        <div className="status-pill">
          <span className="status-pill__dot" aria-hidden="true" />
          <span className="mono">ORGANIZED CHAOS · JAIPUR</span>
        </div>
        <div className="homescreen-status__right">
          <LiveClock time={time} />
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

      <section
        ref={workspaceRef}
        className="eng-workspace eng-workspace--depth"
        aria-label="Engineering workspace"
      >
        <div className="workspace-wing workspace-wing--left">
          <div className="depth-layer depth-layer--a">
            <PythonSnippet />
          </div>
          <div className="depth-layer depth-layer--b">
            <DataVizGraphic />
          </div>
        </div>

        <div className="workspace-center">
          <div className="eng-annotations mono" aria-hidden="true">
            <span>EXPERIMENT 001 / BUILDING SYSTEMS</span>
          </div>

          <header className="homescreen-identity">
            <h1 className="identity-name">Mohit Verma</h1>
            <p className="identity-descriptor mono">AI / ML · PYTHON · DATA SYSTEMS</p>
          </header>

          <div className="depth-layer depth-layer--c">
            <MlPipelineGraphic />
          </div>

          <p className="workspace-status mono">
            B.TECH IT · MANIPAL UNIVERSITY JAIPUR · 4 FEATURED SYSTEMS
          </p>
        </div>

        <div className="workspace-wing workspace-wing--right">
          <article className="sticky-paper sticky-paper--lime sticky-paper--fact float-a depth-layer depth-layer--b">
            <span className="sticky-tape" aria-hidden="true" />
            <div className="desk-note__head">
              <span className="mono">{dailyFact.category.toUpperCase()}</span>
              <span className="mono">TODAY&apos;S FACT</span>
            </div>
            <p className="daily-fact__text">{dailyFact.text}</p>
          </article>

          <aside className="sticky-paper sticky-paper--lavender sticky-paper--exploring float-b depth-layer depth-layer--a">
            <span className="sticky-pin" aria-hidden="true" />
            <span className="desk-strip__label mono">CURRENTLY EXPLORING</span>
            <p className="sticky-paper__body">
              Python · Scikit-learn · FastAPI · TypeScript · Local-First Storage
            </p>
          </aside>

          <article className="sticky-paper sticky-paper--coral sticky-paper--field float-c depth-layer depth-layer--a">
            <span className="sticky-tape sticky-tape--right" aria-hidden="true" />
            <div className="desk-note__head">
              <span className="mono">FIELD NOTE</span>
              <button
                type="button"
                className="sticky-btn mono"
                onClick={() => setNoteIndex((prev) => (prev + 1) % HOMESCREEN_NOTES.length)}
                aria-label="Cycle field note"
              >
                ↻
              </button>
            </div>
            <p className="sticky-paper__body">{activeNote}</p>
          </article>
        </div>
      </section>

      <DataSculptureField />
    </main>
  );
}
