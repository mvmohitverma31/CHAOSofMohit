import { useState } from 'react';
import { PROJECTS } from '../../data/projects';
import { useRouter } from '../../lib/routerContext';
import type { ProjectSlug } from '../../types/portfolio';
import { HorizontalGallery } from './HorizontalGallery';
import { ProjectDock } from './ProjectDock';

export function ProjectsExperience() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const { navigate } = useRouter();

  const handleOpenProject = (slug: ProjectSlug) => {
    navigate(`/projects/${slug}`);
  };

  return (
    <div className="projects-experience">
      <HorizontalGallery
        projects={PROJECTS}
        activeIndex={activeIndex}
        onSelectIndex={setActiveIndex}
        onOpenProject={handleOpenProject}
      />
      <ProjectDock
        projects={PROJECTS}
        activeIndex={activeIndex}
        onSelectIndex={setActiveIndex}
        onOpenProject={handleOpenProject}
      />
    </div>
  );
}
