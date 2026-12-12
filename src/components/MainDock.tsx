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
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const previewTarget =
    DESTINATIONS.find((item) => item.id === hoveredId) ??
    DESTINATIONS.find((item) => item.id === activeDestination) ??
    DESTINATIONS[0];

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
    const isPreviewing = item.id === hoveredId;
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
          isPreviewing ? ' dock-item--preview' : ''
        }`}
        aria-label={`${item.label} — ${item.subtitle}`}
        aria-current={isActive ? 'page' : undefined}
        onMouseEnter={() => setHoveredId(item.id)}
        onMouseLeave={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
        onFocus={() => setHoveredId(item.id)}
        onBlur={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
        onKeyDown={(event) => handleKeyDown(event, index)}
      >
        <span className="dock-item__halo" aria-hidden="true" />
        <DestinationIcon id={item.id} className="dock-item__icon" />
        <span className="dock-item__dot" aria-hidden="true" />
      </Link>
    );
  };

  return (
    <div className={`dock-anchor dock-anchor--${variant}`}>
      {previewTarget ? (
        <DestinationLabel
          label={previewTarget.label}
          subtitle={previewTarget.subtitle}
          isPreview={hoveredId !== null && hoveredId !== activeDestination}
        />
      ) : null}

      <nav className="main-dock" aria-label="Primary dock navigation">
        {DESTINATIONS.map(renderDockItem)}
      </nav>
    </div>
  );
}
