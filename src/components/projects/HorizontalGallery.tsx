import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Link } from '../../lib/Link';
import type { ProjectData } from '../../types/portfolio';
import { ProjectArtwork } from './ProjectArtwork';
import { ProjectIcon } from './ProjectIcon';

interface HorizontalGalleryProps {
  readonly projects: readonly ProjectData[];
  readonly activeIndex: number;
  readonly onSelectIndex: (index: number) => void;
}

export function HorizontalGallery({
  projects,
  activeIndex,
  onSelectIndex,
}: HorizontalGalleryProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const isProgrammaticScroll = useRef<boolean>(false);
  const scrollTimerRef = useRef<number | null>(null);
  const dragState = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const [isDragging, setIsDragging] = useState<boolean>(false);

  useEffect(() => {
    const centerActiveCard = (behavior: ScrollBehavior) => {
      const targetCard = cardRefs.current[activeIndex];
      const track = trackRef.current;
      if (!targetCard || !track) {
        return;
      }

      isProgrammaticScroll.current = true;
      const targetLeft =
        targetCard.offsetLeft - (track.clientWidth - targetCard.clientWidth) / 2;

      const unlock = () => {
        isProgrammaticScroll.current = false;
        if (scrollTimerRef.current !== null) {
          window.clearTimeout(scrollTimerRef.current);
          scrollTimerRef.current = null;
        }
      };

      track.addEventListener('scrollend', unlock, { once: true });
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior,
      });

      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(unlock, 950);
    };

    centerActiveCard('smooth');

    const handleResize = () => centerActiveCard('auto');
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [activeIndex]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || isProgrammaticScroll.current) {
      return;
    }

    const centerX = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = activeIndex;
    let minDistance = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((card, index) => {
      if (!card) {
        return;
      }
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const distance = Math.abs(cardCenter - centerX);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    if (closestIndex !== activeIndex) {
      onSelectIndex(closestIndex);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') {
      return;
    }
    if (event.target instanceof Element && event.target.closest('a, button')) {
      return;
    }
    const track = trackRef.current;
    if (!track) {
      return;
    }
    dragState.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!dragState.current.active || !track) {
      return;
    }
    const deltaX = event.clientX - dragState.current.startX;
    if (Math.abs(deltaX) > 6) {
      dragState.current.moved = true;
    }
    track.scrollLeft = dragState.current.startScrollLeft - deltaX;
  };

  const endDrag = () => {
    if (!dragState.current.active) {
      return;
    }
    dragState.current.active = false;
    setIsDragging(false);
  };

  const handleGalleryKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      onSelectIndex(Math.min(projects.length - 1, activeIndex + 1));
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onSelectIndex(Math.max(0, activeIndex - 1));
    }
  };

  return (
    <section
      className="gallery-shell"
      aria-label="Project gallery"
      onKeyDown={handleGalleryKeyDown}
    >
      <div className="gallery-controls">
        <button
          type="button"
          className="gallery-nav-btn"
          onClick={() => onSelectIndex(Math.max(0, activeIndex - 1))}
          disabled={activeIndex === 0}
          aria-label="Previous project"
        >
          ← Prev
        </button>
        <span className="gallery-counter mono" aria-live="polite">
          {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          className="gallery-nav-btn"
          onClick={() => onSelectIndex(Math.min(projects.length - 1, activeIndex + 1))}
          disabled={activeIndex === projects.length - 1}
          aria-label="Next project"
        >
          Next →
        </button>
      </div>

      <div
        ref={trackRef}
        className={`gallery-track${isDragging ? ' gallery-track--dragging' : ''}`}
        onScroll={handleTrackScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {projects.map((project, index) => {
          const isActive = index === activeIndex;
          return (
            <article
              key={project.slug}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`gallery-card gallery-card--${project.accent}${
                isActive ? ' gallery-card--active' : ''
              }`}
              onClick={() => {
                if (dragState.current.moved) {
                  dragState.current.moved = false;
                  return;
                }
                if (!isActive) {
                  onSelectIndex(index);
                }
              }}
            >
              <div className="gallery-card__visual">
                <ProjectArtwork
                  slug={project.slug}
                  imageUrl={project.imageUrl}
                  imageAlt={project.imageAlt}
                  accent={project.accent}
                />
                <div className="gallery-card__badge">
                  <ProjectIcon slug={project.slug} className="gallery-card__icon" />
                  <span className="mono">/{project.number}</span>
                </div>
              </div>

              <div className="gallery-card__body">
                <p className="gallery-card__category mono">{project.category}</p>
                <h2 className="gallery-card__title">{project.title}</h2>
                <p className="gallery-card__summary">{project.summary}</p>
                <p className="gallery-card__detail mono">{project.distinguishingDetail}</p>

                <div className="gallery-card__tags">
                  {project.technology.slice(0, 5).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="gallery-card__footer">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="glass-btn"
                    onClick={(event) => {
                      event.stopPropagation();
                    }}
                  >
                    Open Case Study <span aria-hidden="true">→</span>
                  </Link>
                  <span className="gallery-card__hint mono">
                    {isActive ? 'ACTIVE' : 'SELECT TO FOCUS'}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
