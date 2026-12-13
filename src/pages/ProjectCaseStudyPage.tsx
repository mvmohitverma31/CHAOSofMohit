import { useEffect } from 'react';
import { AmigoScheduleMotion } from '../components/projects/AmigoScheduleMotion';
import { ASDDecisionMotion } from '../components/projects/ASDDecisionMotion';
import { CaseStudyDiagram } from '../components/projects/CaseStudyDiagram';
import { MoodMateMotion } from '../components/projects/MoodMateMotion';
import { PdfTransformMotion } from '../components/projects/PdfTransformMotion';
import { ProjectIcon } from '../components/projects/ProjectIcon';
import { PROJECTS, getProjectBySlug, isTrustedExternalUrl } from '../data/projects';
import { Link } from '../lib/Link';
import type { ProjectData } from '../types/portfolio';
import { DestinationShell } from './DestinationShell';
import { NotFoundPage } from './NotFoundPage';

interface ProjectCaseStudyPageProps {
  readonly slug: string;
}

function CaseStudyLinks({ project }: { readonly project: ProjectData }) {
  return (
    <div className="case-study__links">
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
        All Projects
      </Link>
    </div>
  );
}

function renderProjectMotion(project: ProjectData) {
  switch (project.slug) {
    case 'moodmate':
      return <MoodMateMotion />;
    case 'asd-risk-screening':
      return <ASDDecisionMotion />;
    case 'amigo':
      return <AmigoScheduleMotion />;
    case 'smart-pdf-transformer':
      return <PdfTransformMotion />;
  }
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
      hideTitle
      backTo="/projects"
      backLabel="Projects"
    >
      <article className={`case-editorial case-editorial--${project.accent} case-editorial--${project.slug}`}>
        {project.slug === 'amigo' ? (
          <>
            <header className="case-hero-wide">
              <div className="case-editorial__kicker">
                <ProjectIcon slug={project.slug} className="case-study__icon" />
                <span className="mono">{project.distinguishingDetail}</span>
              </div>
              <h1 className="case-hero-title">{project.title}</h1>
              <div className="case-hero-wide__sub">
                <p className="case-editorial__summary">{project.summary}</p>
                <CaseStudyLinks project={project} />
              </div>
            </header>

            <div className="case-amigo-stage">
              <AmigoScheduleMotion />
            </div>

            <CaseStudyDiagram slug={project.slug} />

            <div className="case-offset-cols">
              <section className="case-section">
                <span className="case-num mono">01</span>
                <h2>Problem</h2>
                <p>{project.problem}</p>
              </section>
              <section className="case-section case-section--offset">
                <span className="case-num mono">02</span>
                <h2>Solution</h2>
                <p>{project.solution}</p>
              </section>
            </div>

            <div className="case-narrative-cols">
              <section className="case-section">
                <span className="case-num mono">03</span>
                <h2>Scheduling &amp; IndexedDB Architecture</h2>
                <ul className="case-list">
                  {project.architecture.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section className="case-section">
                <span className="case-num mono">04</span>
                <h2>Key Highlights &amp; Stack</h2>
                <ul className="case-list">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="case-tags case-tags--spaced">
                  {project.technology.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </section>
            </div>
          </>
        ) : (
          <>
            <header className="case-hero-split">
              <div className="case-hero-split__left">
                <div className="case-editorial__kicker">
                  <ProjectIcon slug={project.slug} className="case-study__icon" />
                  <span className="mono">{project.distinguishingDetail}</span>
                </div>
                <h1 className="case-hero-title">{project.title}</h1>
                <p className="case-editorial__summary">{project.summary}</p>
                <CaseStudyLinks project={project} />
              </div>

              <div className="case-hero-split__right">{renderProjectMotion(project)}</div>
            </header>

            {project.disclaimer ? (
              <aside className="case-sticky-callout" role="note">
                <strong className="mono">EXPERIMENTAL RESEARCH &amp; SCOPE NOTICE</strong>
                <p>{project.disclaimer}</p>
              </aside>
            ) : null}

            {project.metrics.length > 0 ? (
              <section className="case-metrics-row" aria-label="Reported evaluation outcomes">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="case-metric-big">
                    <span className="mono">{metric.label}</span>
                    <strong>{metric.value}</strong>
                    {metric.qualifier ? <small>{metric.qualifier}</small> : null}
                  </div>
                ))}
              </section>
            ) : null}

            {project.slug === 'smart-pdf-transformer' ? (
              <>
                <CaseStudyDiagram slug={project.slug} />
                <section className="case-metrics-row" aria-label="Supported document capabilities">
                  <div className="case-metric-big">
                    <span className="mono">EXPORT TARGETS</span>
                    <strong>3 Formats</strong>
                    <small>Unicode PDF · Word (DOCX) · Plain Text</small>
                  </div>
                  <div className="case-metric-big">
                    <span className="mono">SYNTHESIS ENGINE</span>
                    <strong>Web Speech</strong>
                    <small>Browser speech synthesis with playback controls</small>
                  </div>
                </section>
              </>
            ) : (
              <CaseStudyDiagram slug={project.slug} />
            )}

            {project.slug === 'asd-risk-screening' ? (
              <div className="case-narrative-trio">
                <section className="case-section">
                  <span className="case-num mono">01</span>
                  <h2>Problem</h2>
                  <p>{project.problem}</p>
                </section>
                <section className="case-section">
                  <span className="case-num mono">02</span>
                  <h2>Hybrid Solution</h2>
                  <p>{project.solution}</p>
                </section>
                <section className="case-section">
                  <span className="case-num mono">03</span>
                  <h2>Architecture &amp; Stack</h2>
                  <ul className="case-list">
                    {project.architecture.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="case-tags case-tags--spaced">
                    {project.technology.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </section>
              </div>
            ) : (
              <div className="case-narrative-asymmetric">
                <div className="case-narrative-stack">
                  <section className="case-section">
                    <span className="case-num mono">01</span>
                    <h2>Problem</h2>
                    <p>{project.problem}</p>
                  </section>
                  <section className="case-section">
                    <span className="case-num mono">02</span>
                    <h2>Solution</h2>
                    <p>{project.solution}</p>
                  </section>
                </div>

                <div className="case-narrative-spec">
                  <section className="case-section">
                    <span className="case-num mono">03</span>
                    <h2>Technical Architecture</h2>
                    <ul className="case-list">
                      {project.architecture.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                  <section className="case-section">
                    <span className="case-num mono">04</span>
                    <h2>Key Highlights &amp; Stack</h2>
                    <ul className="case-list">
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="case-tags case-tags--spaced">
                      {project.technology.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            )}
          </>
        )}

        {project.slug === 'moodmate' ? (
          <div className="moodmate-deco-plot" aria-hidden="true">
            <svg viewBox="0 0 640 92" className="moodmate-deco-plot__svg">
              {/* Subtle secondary curve behind */}
              <path
                d="M 24 66 C 110 38, 190 78, 280 52 C 370 26, 460 62, 540 34 C 580 22, 608 32, 620 28"
                fill="none"
                className="moodmate-plot-sub"
              />
              {/* Primary smooth curve */}
              <path
                d="M 24 72 C 95 44, 165 56, 224 38 C 295 16, 360 58, 424 32 C 490 6, 555 44, 620 18"
                fill="none"
                className="moodmate-plot-main"
              />
              {[
                [24, 72],
                [122, 50],
                [224, 38],
                [326, 42],
                [424, 32],
                [522, 24],
                [620, 18],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="4.2" className="moodmate-plot-pt" />
              ))}
            </svg>
          </div>
        ) : null}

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
      </article>
    </DestinationShell>
  );
}
