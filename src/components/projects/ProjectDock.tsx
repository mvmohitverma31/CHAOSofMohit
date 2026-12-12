import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { MORE_PROJECTS_URL } from '../../data/projects';
import type { ProjectData, ProjectSlug } from '../../types/portfolio';
import { ProjectArtwork } from './ProjectArtwork';
import { ProjectIcon } from './ProjectIcon';

interface ProjectDockProps {
  readonly projects: readonly ProjectData[];
  readonly activeIndex: number;
  readonly onSelectIndex: (index: number) => void;
  readonly onOpenProject: (slug: ProjectSlug) => void;
}

export function ProjectDock({
  projects,
  activeIndex,
  onSelectIndex,
  onOpenProject,
}: ProjectDockProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | HTMLAnchorElement | null>>([]);
  const totalSlots = projects.length + 1;

  const previewProject =
    hoveredIndex !== null && hoveredIndex < projects.length
      ? projects[hoveredIndex]
      : undefined;

  const handleSlotKeyDown = (
    event: KeyboardEvent<HTMLButtonElement | HTMLAnchorElement>,
    slotIndex: number,
  ) => {
    let nextSlot: number | null = null;
    if (event.key === 'ArrowRight') {
      nextSlot = (slotIndex + 1) % totalSlots;
    } else if (event.key === 'ArrowLeft') {
      nextSlot = (slotIndex - 1 + totalSlots) % totalSlots;
    } else if (event.key === 'Home') {
      nextSlot = 0;
    } else if (event.key === 'End') {
      nextSlot = totalSlots - 1;
    }

    if (nextSlot !== null) {
      event.preventDefault();
      itemRefs.current[nextSlot]?.focus();
      if (nextSlot < projects.length) {
        onSelectIndex(nextSlot);
      }
    }
  };

  const handleProjectClick = (index: number, project: ProjectData) => {
    if (index === activeIndex) {
      onOpenProject(project.slug);
    } else {
      onSelectIndex(index);
    }
  };

  return (
    <div className="project-dock-wrap">
      {previewProject ? (
        <div className="project-preview-pop" role="status" aria-live="polite">
          <div className="project-preview-pop__thumb">
            <ProjectArtwork slug={previewProject.slug} compact />
          </div>
          <div className="project-preview-pop__meta">
            <span className="project-preview-pop__cat mono">{previewProject.category}</span>
            <strong className="project-preview-pop__title">{previewProject.shortTitle}</strong>
            <span className="project-preview-pop__detail">
              {previewProject.distinguishingDetail}
            </span>
          </div>
        </div>
      ) : null}

      <nav className="project-dock" aria-label="Featured projects dock">
        {projects.map((project, index) => {
          const isActive = index === activeIndex;
          const style = {
            '--project-glow': project.glowHex,
          } as CSSProperties;

          return (
            <button
              key={project.slug}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              type="button"
              style={style}
              className={`project-dock__item${isActive ? ' project-dock__item--active' : ''}`}
              aria-label={
                isActive
                  ? `${project.shortTitle} (selected — activate to open case study)`
                  : `Preview ${project.shortTitle}`
              }
              aria-pressed={isActive}
              onClick={() => handleProjectClick(index, project)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex((prev) => (prev === index ? null : prev))}
              onFocus={() => setHoveredIndex(index)}
              onBlur={() => setHoveredIndex((prev) => (prev === index ? null : prev))}
              onKeyDown={(event) => handleSlotKeyDown(event, index)}
            >
              <span className="project-dock__halo" aria-hidden="true" />
              <ProjectIcon slug={project.slug} className="project-dock__icon" />
              <span className="project-dock__label">{project.shortTitle}</span>
            </button>
          );
        })}

        <a
          ref={(el) => {
            itemRefs.current[projects.length] = el;
          }}
          href={MORE_PROJECTS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="project-dock__item project-dock__item--more"
          aria-label="More repositories on GitHub (opens in new tab)"
          onKeyDown={(event) => handleSlotKeyDown(event, projects.length)}
        >
          <ProjectIcon slug="more" className="project-dock__icon" />
          <span className="project-dock__label">More</span>
        </a>
      </nav>
    </div>
  );
}
