import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { DESTINATIONS } from '../data/destinations';
import { Link } from '../lib/Link';
import type { DestinationId, DestinationItem } from '../types/portfolio';
import { DestinationIcon } from './DestinationIcon';
import { DestinationLabel } from './DestinationLabel';

interface MainDockProps {
  readonly activeDestination: DestinationId | null;
  readonly variant: 'centered' | 'bottom';
}

export function MainDock({ activeDestination, variant }: MainDockProps) {
  const [hoveredId, setHoveredId] = useState<DestinationId | null>(null);
  const [focusedId, setFocusedId] = useState<DestinationId | null>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const inspectedId = hoveredId ?? focusedId;
  const inspectedTarget = inspectedId
    ? DESTINATIONS.find((item) => item.id === inspectedId)
    : undefined;

  const handleKeyDown = (event: KeyboardEvent<HTMLAnchorElement>, index: number) => {
    const count = DESTINATIONS.length;
    if (count === 0) {
      return;
    }

    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      itemRefs.current[nextIndex]?.focus();
    }
  };

  const renderDockItem = (item: DestinationItem, index: number) => {
    const isActive = item.id === activeDestination;
    const isInspected = item.id === inspectedId;
    const style = {
      '--dock-accent': item.accent,
    } as CSSProperties;

    return (
      <Link
        key={item.id}
        ref={(el) => {
          itemRefs.current[index] = el;
        }}
        to={item.path}
        style={style}
        className={`dock-item${isActive ? ' dock-item--active' : ''}${
          isInspected ? ' dock-item--preview' : ''
        }`}
        aria-label={item.label}
        aria-current={isActive ? 'page' : undefined}
        onMouseEnter={() => setHoveredId(item.id)}
        onMouseLeave={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
        onFocus={() => setFocusedId(item.id)}
        onBlur={() => setFocusedId((prev) => (prev === item.id ? null : prev))}
        onKeyDown={(event) => handleKeyDown(event, index)}
      >
        <DestinationIcon id={item.id} className="dock-item__icon" />
        <span className="dock-item__dot" aria-hidden="true" />
      </Link>
    );
  };

  return (
    <div className={`dock-anchor dock-anchor--${variant}`}>
      <div className="dock-label-wrap" aria-live="polite" aria-atomic="true">
        {inspectedTarget ? <DestinationLabel label={inspectedTarget.label} /> : null}
      </div>

      <nav className="main-dock" aria-label="Primary dock navigation">
        {DESTINATIONS.map(renderDockItem)}
      </nav>
    </div>
  );
}
