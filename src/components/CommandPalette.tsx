import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { DESTINATIONS } from '../data/destinations';
import { PROJECTS } from '../data/projects';
import { useRouter } from '../lib/routerContext';

interface PaletteEntry {
  readonly id: string;
  readonly label: string;
  readonly group: string;
  readonly path: string;
}

interface CommandPaletteProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { navigate } = useRouter();
  const [query, setQuery] = useState<string>('');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const allEntries: readonly PaletteEntry[] = useMemo(
    () => [
      ...DESTINATIONS.map((dest) => ({
        id: `dest-${dest.id}`,
        label: `${dest.label} — ${dest.subtitle}`,
        group: 'DESTINATION',
        path: dest.path,
      })),
      {
        id: 'dest-contact',
        label: 'Contact — Reach Out',
        group: 'DESTINATION',
        path: '/contact',
      },
      ...PROJECTS.map((project) => ({
        id: `proj-${project.slug}`,
        label: `${project.shortTitle} — ${project.category}`,
        group: 'CASE STUDY',
        path: `/projects/${project.slug}`,
      })),
    ],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allEntries;
    }
    return allEntries.filter(
      (entry) =>
        entry.label.toLowerCase().includes(q) || entry.group.toLowerCase().includes(q),
    );
  }, [allEntries, query]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  if (!open) {
    return null;
  }

  const safeIndex = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  const selectEntry = (entry: PaletteEntry) => {
    onClose();
    setQuery('');
    setSelectedIndex(0);
    navigate(entry.path);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onClose();
      return;
    }

    if (filtered.length === 0) {
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === 'Enter') {
      const target = filtered[safeIndex];
      if (target) {
        event.preventDefault();
        selectEntry(target);
      }
    }
  };

  return (
    <div
      className="palette-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="palette-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation palette"
        onKeyDown={handleKeyDown}
      >
        <div className="palette-head">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to a destination or project..."
            aria-label="Search destinations and projects"
          />
          <kbd className="shell-kbd">Esc</kbd>
        </div>

        <ul className="palette-list" role="listbox" aria-label="Navigation results">
          {filtered.length === 0 ? (
            <li className="palette-empty mono">No matching local routes.</li>
          ) : (
            filtered.map((entry, index) => (
              <li key={entry.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={index === safeIndex}
                  className={`palette-item${index === safeIndex ? ' palette-item--active' : ''}`}
                  onClick={() => selectEntry(entry)}
                >
                  <span className="palette-item__group mono">{entry.group}</span>
                  <span>{entry.label}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
