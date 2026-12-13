import type { ProjectAccent, ProjectSlug } from '../../types/portfolio';

interface ProjectArtworkProps {
  readonly slug: ProjectSlug;
  readonly imageUrl: string;
  readonly imageAlt: string;
  readonly accent: ProjectAccent;
}

export function ProjectArtwork({ slug, imageUrl, imageAlt, accent }: ProjectArtworkProps) {
  return (
    <div className={`project-artwork project-artwork--${slug} project-artwork--${accent}`}>
      <img src={imageUrl} alt={imageAlt} className="project-artwork__img" loading="lazy" />
      <div className="project-artwork__tint" aria-hidden="true" />
      <span className="project-artwork__tag mono" aria-hidden="true">
        EDITORIAL VISUAL
      </span>
    </div>
  );
}
