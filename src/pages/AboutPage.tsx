import { useState } from 'react';
import { AboutCompanion } from '../components/AboutCompanion';
import { ABOUT_SECTIONS, type AboutSectionId } from '../data/personal';
import { DestinationShell } from './DestinationShell';

const EDU_ANCHORS = [
  { num: '01', title: 'PROGRAMMING', x: 110, branches: ['Python', 'APIs & Systems'] },
  { num: '02', title: 'DATA STRUCTURES', x: 350, branches: ['SQL & Databases', 'Data Analytics'] },
  { num: '03', title: 'MACHINE LEARNING', x: 590, branches: ['Scikit-learn', 'AI Models'] },
  { num: '04', title: 'INTELLIGENT SYSTEMS', x: 830, branches: ['LLM Pipelines', 'Applied AI'] },
] as const;

const WORK_STAGES = [
  { num: '01', title: 'RAW SOCIAL DATA', desc: 'External platform exports', x: 96 },
  { num: '02', title: 'PYTHON PREPROCESSING', desc: 'Unstructured input cleanup', x: 292 },
  { num: '03', title: 'CLASSIFICATION', desc: 'Structured record tagging', x: 488 },
  { num: '04', title: 'DATABASE', desc: 'Backend storage integration', x: 684 },
  { num: '05', title: 'POWER BI / EXCEL', desc: 'Recurring reporting', x: 880 },
] as const;

const EXP_STAGES = [
  'Raw sourcing',
  'Python preprocessing',
  'Classification',
  'Structured database',
  'Reporting',
] as const;

export function AboutPage() {
  const [activeId, setActiveId] = useState<AboutSectionId>('bio');

  const activeSection =
    ABOUT_SECTIONS.find((section) => section.id === activeId) ?? ABOUT_SECTIONS[0];

  return (
    <DestinationShell eyebrow="ABOUT" title="Mohit Verma">
      <div className="about-editorial">
        <div className="about-editorial__top">
          <div className="about-tabs" role="tablist" aria-label="About sections">
            {ABOUT_SECTIONS.map((section) => {
              const isSelected = section.id === activeId;
              return (
                <button
                  key={section.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`about-tab${isSelected ? ' about-tab--active' : ''}`}
                  onClick={() => setActiveId(section.id)}
                >
                  {section.tab}
                </button>
              );
            })}
          </div>
          <span className="about-tab-hint mono">{activeSection?.eyebrow}</span>
        </div>

        {activeId === 'bio' && activeSection ? (
          <div className="about-bio-open" role="tabpanel">
            <span className="about-watermark" aria-hidden="true">
              CURIOUS
            </span>

            <div className="about-bio-open__left">
              <h2 className="about-bio-statement">{activeSection.heading}</h2>
              <div className="about-paragraphs">
                <p className="about-chapter__body">
                  I’m Mohit Verma — an{' '}
                  <span className="ul-blue">AI/ML and Python builder</span> who likes taking
                  messy, ambiguous problems and poking at them until they turn into working
                  software.
                </p>
                <p className="about-chapter__body">
                  Half my time goes into figuring out why a{' '}
                  <span className="ul-orange">model, API, or database query</span> behaved
                  differently than expected; the other half goes into building interfaces that
                  don’t feel like a chore to use.
                </p>
                <p className="about-chapter__body">
                  I care about <span className="ul-blue">honest metrics</span>, reproducible
                  builds, and keeping experimental work fun without pretending a weekend prototype
                  is production infrastructure. Mostly runs on Python scripts, curiosity, and too
                  many terminal tabs.
                </p>
              </div>
            </div>

            <aside className="about-bio-collage" aria-label="Working profile annotations">
              <AboutCompanion />

              <svg viewBox="0 0 260 320" className="bio-collage-svg" aria-hidden="true">
                <path
                  d="M 28 32 C 12 96, 48 135, 24 176 C 6 218, 42 252, 26 292"
                  fill="none"
                  className="bio-collage-path"
                />
                <circle r="4" className="bio-collage-dot" />
              </svg>

              <div className="bio-note bio-note--a">
                <span className="mono bio-note__label">LIKES TO BUILD</span>
                <p>AI/ML, Python and useful software.</p>
              </div>
              <div className="bio-note bio-note--b">
                <span className="mono bio-note__label">CURRENT OBSESSION</span>
                <p>Understanding systems and their failure modes.</p>
              </div>
              <div className="bio-note bio-note--c">
                <span className="mono bio-note__label">WORKING STYLE</span>
                <p>Experimental, curious and detail-oriented.</p>
              </div>
            </aside>
          </div>
        ) : null}

        {activeId === 'education' && activeSection ? (
          <div className="about-edu-open" role="tabpanel">
            <div className="about-edu-open__top">
              <div>
                <h2 className="about-chapter__heading">{activeSection.heading}</h2>
                <p className="about-chapter__body">{activeSection.paragraphs[0]}</p>
              </div>
              <p className="about-chapter__meta">{activeSection.paragraphs[1]}</p>
            </div>

            <div className="edu-mindmap" aria-label="Open engineering mind map">
              <svg viewBox="0 0 940 240" className="edu-mindmap__svg" aria-hidden="true">
                <path
                  d="M 110 66 C 190 42, 270 90, 350 66 C 430 42, 510 90, 590 66 C 670 42, 750 90, 830 66"
                  fill="none"
                  className="mindmap-curve"
                />
                <circle r="4.5" className="mindmap-signal" />

                {EDU_ANCHORS.map((anchor) => (
                  <g key={anchor.num}>
                    <circle cx={anchor.x} cy={66} r="7" className="mindmap-node" />
                    <path
                      d={`M ${anchor.x} 74 L ${anchor.x} 134 M ${anchor.x} 134 L ${anchor.x - 52} 178 M ${anchor.x} 134 L ${anchor.x + 52} 178`}
                      fill="none"
                      className="mindmap-branch"
                    />
                    <text x={anchor.x} y={24} textAnchor="middle" className="mindmap-num">
                      {anchor.num}
                    </text>
                    <text x={anchor.x} y={44} textAnchor="middle" className="mindmap-title">
                      {anchor.title}
                    </text>

                    <circle cx={anchor.x - 52} cy={178} r="3.5" className="mindmap-leaf-dot" />
                    <text
                      x={anchor.x - 52}
                      y={202}
                      textAnchor="middle"
                      className="mindmap-leaf"
                    >
                      {anchor.branches[0]}
                    </text>

                    <circle cx={anchor.x + 52} cy={178} r="3.5" className="mindmap-leaf-dot" />
                    <text
                      x={anchor.x + 52}
                      y={202}
                      textAnchor="middle"
                      className="mindmap-leaf"
                    >
                      {anchor.branches[1]}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        ) : null}

        {activeId === 'work' && activeSection ? (
          <div className="about-work-open" role="tabpanel">
            <div className="about-work-open__top">
              <div className="about-work-open__narrative">
                <h2 className="about-chapter__heading">
                  Turning noisy data into something useful.
                </h2>
                {activeSection.paragraphs.map((p) => (
                  <p key={p} className="about-chapter__body">
                    {p}
                  </p>
                ))}
                <span className="about-work-org mono">
                  TIMBUKTU ENTERTAINMENT PVT. LTD. · DATA ANALYTICS INTERN
                </span>
              </div>

              <div className="about-work-open__codezone">
                <pre className="work-floating-code">
                  <code>
                    <span className="mono work-floating-code__tag">
                      ILLUSTRATIVE PYTHON / NUMPY ANNOTATION
                    </span>
                    {'\n'}
                    raw = <span className="tok-fn">load_social_exports</span>(...)
                    {'\n'}
                    valid = np.<span className="tok-fn">where</span>(raw[<span className="tok-kw">&apos;text&apos;</span>].notna(), raw[<span className="tok-kw">&apos;text&apos;</span>], <span className="tok-kw">&apos;&apos;</span>)
                    {'\n'}
                    classified = <span className="tok-fn">tag_records</span>(valid)
                  </code>
                </pre>

                <div className="numpy-matrix-wrap" aria-label="Illustrative NumPy array matrix">
                  <span className="mono numpy-matrix__code">np.array([[2, 4], [6, 8]])</span>
                  <div className="numpy-matrix">
                    <span className="np-tile np-tile--blue">2</span>
                    <span className="np-tile np-tile--lavender">4</span>
                    <span className="np-tile np-tile--orange">6</span>
                    <span className="np-tile np-tile--lime">8</span>
                  </div>
                </div>

                <aside className="sticky-paper sticky-paper--offwhite sticky-paper--reporting">
                  <span className="sticky-pin" aria-hidden="true" />
                  <span className="mono desk-strip__label">REPORTING TO</span>
                  <p className="sticky-paper__body">Senior Engineering Manager</p>
                </aside>
              </div>
            </div>

            <div className="work-route" aria-label="Five-stage social data processing route">
              <svg viewBox="0 0 980 148" className="work-route__svg" aria-hidden="true">
                <line x1="96" y1="50" x2="880" y2="50" className="work-route-track" />
                <line x1="96" y1="50" x2="880" y2="50" className="work-route-pulse" />
                <circle cx="96" cy="50" r="4.5" className="work-route-signal" />
                {WORK_STAGES.map((stage) => (
                  <g key={stage.num}>
                    <circle cx={stage.x} cy={50} r="17" className="work-route-node" />
                    <text x={stage.x} y={54} textAnchor="middle" className="work-route-num">
                      {stage.num}
                    </text>
                    <text x={stage.x} y={92} textAnchor="middle" className="work-route-title">
                      {stage.title}
                    </text>
                    <text x={stage.x} y={110} textAnchor="middle" className="work-route-desc">
                      {stage.desc}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        ) : null}

        {activeId === 'experience' && activeSection ? (
          <div className="about-exp-open" role="tabpanel">
            <div className="about-exp-anchors">
              <div className="exp-anchor">
                <span className="exp-anchor__num">~2,000</span>
                <span className="exp-anchor__label mono">INITIAL RECORDS</span>
              </div>

              <div className="exp-arc-wrap" aria-hidden="true">
                <svg viewBox="0 0 480 130" className="exp-arc-svg">
                  <path
                    d="M 18 96 C 140 16, 330 16, 462 72"
                    fill="none"
                    className="exp-arc-path"
                  />
                  <path
                    d="M 18 96 C 140 16, 330 16, 462 72"
                    fill="none"
                    className="exp-arc-pulse"
                  />
                  <circle r="5" className="exp-arc-signal" />
                </svg>
              </div>

              <div className="exp-anchor exp-anchor--end">
                <span className="exp-anchor__num">2,800+</span>
                <span className="exp-anchor__label mono">FINAL USABLE RECORDS</span>
                <aside className="sticky-paper sticky-paper--lime sticky-paper--growth">
                  <span className="sticky-tape" aria-hidden="true" />
                  <span className="mono">40%+ USABLE DATASET GROWTH</span>
                </aside>
              </div>
            </div>

            <div className="exp-stage-route">
              {EXP_STAGES.map((stage, i) => (
                <div key={stage} className="exp-stage-item">
                  <span className="mono">0{i + 1}</span>
                  <strong>{stage}</strong>
                </div>
              ))}
            </div>

            <figure
              className="exp-scatter-minimal"
              aria-label="Minimalist dataset density scatter between approximately 2,000 and 2,800+ records"
            >
              <svg viewBox="0 0 880 76" className="exp-scatter-svg" aria-hidden="true">
                <line x1="40" y1="42" x2="840" y2="42" className="exp-scatter-axis" />
                {[
                  [68, 36], [92, 48], [118, 30], [142, 44], [174, 38],
                  [268, 46], [312, 32], [356, 40], [418, 28], [468, 44],
                  [532, 34], [588, 26], [642, 38], [696, 22], [744, 32],
                  [782, 20], [808, 28], [826, 18],
                ].map(([cx, cy], idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r={idx > 13 ? 4 : 3}
                    className={idx > 13 ? 'exp-dot exp-dot--final' : 'exp-dot'}
                  />
                ))}
                <text x="40" y="68" className="exp-scatter-lbl">
                  ~2,000 INITIAL
                </text>
                <text x="840" y="68" textAnchor="end" className="exp-scatter-lbl exp-scatter-lbl--end">
                  2,800+ FINAL USABLE
                </text>
              </svg>
            </figure>

            <p className="about-chapter__meta">
              Timbuktu Entertainment Pvt. Ltd. · Jul – Aug 2024 — Approximate dataset anchors across
              sourcing, Python preprocessing, classification, backend database integration, and
              Power BI / Excel reporting.
            </p>
          </div>
        ) : null}
      </div>
    </DestinationShell>
  );
}
