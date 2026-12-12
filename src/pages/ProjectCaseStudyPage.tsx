import { useEffect } from 'react';
import { ProjectArtwork } from '../components/projects/ProjectArtwork';
import { ProjectIcon } from '../components/projects/ProjectIcon';
import { PROJECTS, getProjectBySlug, isTrustedExternalUrl } from '../data/projects';
import { Link } from '../lib/Link';
import { DestinationShell } from './DestinationShell';
import { NotFoundPage } from './NotFoundPage';

interface ProjectCaseStudyPageProps {
  readonly slug: string;
}

export function ProjectCaseStudyPage({ slug }: ProjectCaseStudyPageProps) {
  const project = getProjectBySlug(slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.shortTitle} — Case Study — Mohit Verma`;
    }
  }, [project]);

  if (!project) {
    return <NotFoundPage path={`/projects/${slug}`} />;
  }

  const currentIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex >= 0 && currentIndex < PROJECTS.length - 1
      ? PROJECTS[currentIndex + 1]
      : undefined;

  return (
    <DestinationShell
      eyebrow={`/${project.number} · ${project.category}`}
      title={project.title}
      backTo="/projects"
      backLabel="Projects"
    >
      <div className={`case-study case-study--${project.accent}`}>
        <div className="case-study__hero">
          <ProjectArtwork slug={project.slug} />
          <div className="case-study__identity">
            <ProjectIcon slug={project.slug} className="case-study__icon" />
            <p className="case-study__summary">{project.summary}</p>
          </div>
        </div>

        {project.disclaimer ? (
          <aside className="case-study__disclaimer" role="note">
            <strong className="mono">IMPORTANT NOTICE</strong>
            <p>{project.disclaimer}</p>
          </aside>
        ) : null}

        {project.metrics.length > 0 ? (
          <section className="case-study__metrics" aria-label="Reported outcomes">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="metric-card">
                <span className="metric-card__label mono">{metric.label}</span>
                <strong className="metric-card__value">{metric.value}</strong>
                {metric.qualifier ? (
                  <span className="metric-card__qual">{metric.qualifier}</span>
                ) : null}
              </div>
            ))}
          </section>
        ) : null}

        <div className="case-study__grid">
          <section className="case-block">
            <h2 className="case-block__heading mono">PROBLEM</h2>
            <p>{project.problem}</p>
          </section>
          <section className="case-block">
            <h2 className="case-block__heading mono">SOLUTION</h2>
            <p>{project.solution}</p>
          </section>
        </div>

        <div className="case-study__grid">
          <section className="case-block">
            <h2 className="case-block__heading mono">TECHNICAL ARCHITECTURE</h2>
            <ul className="case-list">
              {project.architecture.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="case-block">
            <h2 className="case-block__heading mono">KEY HIGHLIGHTS</h2>
            <ul className="case-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="case-block">
          <h2 className="case-block__heading mono">TECHNOLOGY</h2>
          <div className="case-tags">
            {project.technology.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </section>

        <section className="case-study__links" aria-label="Project links">
          {project.links
            .filter((link) => isTrustedExternalUrl(link.href))
            .map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          <Link to="/projects" className="glass-btn glass-btn--ghost">
            Back to Projects
          </Link>
        </section>

        <nav className="case-study__pager" aria-label="Adjacent case studies">
          {prevProject ? (
            <Link to={`/projects/${prevProject.slug}`} className="case-pager-link">
              <span className="mono">← PREVIOUS</span>
              <strong>{prevProject.shortTitle}</strong>
            </Link>
          ) : (
            <span />
          )}
          {nextProject ? (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="case-pager-link case-pager-link--next"
            >
              <span className="mono">NEXT →</span>
              <strong>{nextProject.shortTitle}</strong>
            </Link>
          ) : null}
        </nav>
      </div>
    </DestinationShell>
  );
}
