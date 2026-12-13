import { useEffect, useState } from 'react';
import { PortfolioGuide } from '../components/PortfolioGuide';
import { CONTACT_DETAILS, RESUME_ASSET, RESUME_CONTENT } from '../data/personal';
import { PROJECTS, isTrustedExternalUrl } from '../data/projects';
import { Link } from '../lib/Link';
import { DestinationShell } from './DestinationShell';

type PdfStatus = 'checking' | 'available' | 'missing';

export function ResumePage() {
  const [pdfStatus, setPdfStatus] = useState<PdfStatus>('checking');

  useEffect(() => {
    const controller = new AbortController();

    async function verifyPdf() {
      try {
        const response = await fetch(RESUME_ASSET.url, {
          method: 'HEAD',
          signal: controller.signal,
        });
        const contentType = response.headers.get('content-type') ?? '';
        if (response.ok && (contentType.includes('pdf') || contentType === '')) {
          setPdfStatus('available');
        } else {
          setPdfStatus('missing');
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          void error;
          setPdfStatus('missing');
        }
      }
    }

    void verifyPdf();
    return () => {
      controller.abort();
    };
  }, []);

  return (
    <DestinationShell eyebrow="RESUME" title={RESUME_CONTENT.name} hideTitle>
      <div className="resume-web">
        <header className="resume-top">
          <div className="resume-top__meta">
            <h1 className="resume-name">{RESUME_CONTENT.name}</h1>
            <p className="resume-headline">{RESUME_CONTENT.headline}</p>
            <div className="resume-contact-line mono">
              <span>{RESUME_CONTENT.location}</span>
              <span aria-hidden="true">·</span>
              <a href={CONTACT_DETAILS.mailtoHref}>{CONTACT_DETAILS.email}</a>
              <span aria-hidden="true">·</span>
              {isTrustedExternalUrl(CONTACT_DETAILS.linkedinUrl) ? (
                <a
                  href={CONTACT_DETAILS.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
              ) : null}
              <span aria-hidden="true">·</span>
              {isTrustedExternalUrl(CONTACT_DETAILS.githubUrl) ? (
                <a
                  href={CONTACT_DETAILS.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              ) : null}
            </div>
          </div>

          <div className="resume-download-wrap">
            {pdfStatus === 'missing' ? (
              <span className="resume-missing-note mono" role="alert">
                PDF unavailable ({RESUME_ASSET.displayPath})
              </span>
            ) : (
              <a
                href={RESUME_ASSET.url}
                download={RESUME_ASSET.downloadName}
                className="glass-btn"
              >
                Download Resume <span aria-hidden="true">↓</span>
              </a>
            )}
          </div>
        </header>

        <div className="resume-columns">
          <div className="resume-col">
            <section className="resume-block">
              <h2 className="resume-block__heading mono">SUMMARY</h2>
              <p className="resume-text">{RESUME_CONTENT.summary}</p>
            </section>

            <section className="resume-block">
              <h2 className="resume-block__heading mono">EXPERIENCE</h2>
              <div className="resume-entry-head">
                <strong>{RESUME_CONTENT.experience.role}</strong>
                <span className="mono">{RESUME_CONTENT.experience.period}</span>
              </div>
              <p className="resume-sub">{RESUME_CONTENT.experience.company}</p>
              <ul className="resume-bullets">
                {RESUME_CONTENT.experience.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </section>

            <section className="resume-block">
              <h2 className="resume-block__heading mono">EDUCATION</h2>
              <div className="resume-entry-head">
                <strong>{RESUME_CONTENT.education.degree}</strong>
                <span className="mono">CGPA: {RESUME_CONTENT.education.cgpa}</span>
              </div>
              <p className="resume-sub">{RESUME_CONTENT.education.institution}</p>
              <p className="resume-coursework">
                <span className="mono">Coursework:</span>{' '}
                {RESUME_CONTENT.education.coursework.join(' · ')}
              </p>
            </section>

            <section className="resume-block">
              <h2 className="resume-block__heading mono">RESEARCH &amp; PATENT</h2>
              <ul className="resume-bullets">
                {RESUME_CONTENT.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <div className="resume-col">
            <section className="resume-block">
              <h2 className="resume-block__heading mono">PROJECTS &amp; OUTCOMES</h2>
              <div className="resume-projects">
                {PROJECTS.slice(0, 3).map((project) => (
                  <div key={project.slug} className="resume-project-item">
                    <div className="resume-entry-head">
                      <Link to={`/projects/${project.slug}`} className="resume-project-link">
                        {project.shortTitle}
                      </Link>
                      <span className="mono">{project.metrics[0]?.value ?? ''}</span>
                    </div>
                    <p className="resume-text">{project.summary}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="resume-block">
              <h2 className="resume-block__heading mono">TECHNICAL SKILLS</h2>
              <dl className="resume-skills">
                {RESUME_CONTENT.skills.map((row) => (
                  <div key={row.group} className="resume-skill-row">
                    <dt className="mono">{row.group}</dt>
                    <dd>{row.items}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>

        <PortfolioGuide />
      </div>
    </DestinationShell>
  );
}
