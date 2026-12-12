import { useState } from 'react';
import { ABOUT_CHAPTERS } from '../data/personal';
import { Link } from '../lib/Link';
import { DestinationShell } from './DestinationShell';

export function AboutPage() {
  const [activeId, setActiveId] = useState<'perspective' | 'education' | 'internship'>(
    'perspective',
  );

  const activeChapter =
    ABOUT_CHAPTERS.find((chapter) => chapter.id === activeId) ?? ABOUT_CHAPTERS[0];

  return (
    <DestinationShell eyebrow="01 / ABOUT" title="Mohit Verma">
      <div className="about-exp">
        <div className="about-exp__hero">
          <div className="about-emblem" aria-hidden="true">
            <div className="about-emblem__ring" />
            <div className="about-emblem__orb about-emblem__orb--a" />
            <div className="about-emblem__orb about-emblem__orb--b" />
            <span className="about-emblem__mark mono">MV · 27</span>
          </div>

          <div className="about-exp__intro">
            <p className="shell-lead">
              B.Tech Information Technology student at <strong>Manipal University Jaipur</strong>{' '}
              (expected 2027), building practical systems across applied AI/ML, Python, data
              analytics, and software engineering.
            </p>
            <div className="about-tabs" role="tablist" aria-label="About chapters">
              {ABOUT_CHAPTERS.map((chapter) => {
                const isSelected = chapter.id === activeId;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`about-tab${isSelected ? ' about-tab--active' : ''}`}
                    onClick={() => setActiveId(chapter.id)}
                  >
                    {chapter.tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {activeChapter ? (
          <article className="about-chapter" role="tabpanel">
            <span className="about-chapter__eyebrow mono">{activeChapter.eyebrow}</span>
            <h2 className="about-chapter__heading">{activeChapter.heading}</h2>
            <p className="about-chapter__body">{activeChapter.body}</p>
            <div className="case-tags">
              {activeChapter.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ) : null}

        <section className="about-growth" aria-label="Internship dataset growth highlight">
          <div className="about-growth__head">
            <span className="mono">TIMBUKTU ENTERTAINMENT · JULY–AUGUST 2024</span>
            <strong>Usable Social-Media Dataset Growth</strong>
          </div>
          <div className="about-growth__bars">
            <div className="growth-row">
              <span className="mono">INITIAL</span>
              <div className="growth-track">
                <div className="growth-fill growth-fill--base" style={{ width: '70%' }} />
              </div>
              <span className="mono">~2,000</span>
            </div>
            <div className="growth-row">
              <span className="mono">CLEANED</span>
              <div className="growth-track">
                <div className="growth-fill growth-fill--final" style={{ width: '100%' }} />
              </div>
              <span className="mono">2,800+</span>
            </div>
          </div>
        </section>

        <div className="shell-actions">
          <Link to="/projects" className="glass-btn">
            Explore Projects <span aria-hidden="true">→</span>
          </Link>
          <Link to="/resume" className="glass-btn glass-btn--ghost">
            View Resume
          </Link>
        </div>
      </div>
    </DestinationShell>
  );
}
