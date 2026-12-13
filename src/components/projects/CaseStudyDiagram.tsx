import type { ProjectSlug } from '../../types/portfolio';

interface CaseStudyDiagramProps {
  readonly slug: ProjectSlug;
}

const MOODMATE_SPECTRUM = [
  '#F06A3B',
  '#E58742',
  '#D5A744',
  '#9BB865',
  '#5CA684',
  '#3157D5',
  '#6B69D6',
  '#9F84CC',
] as const;

export function CaseStudyDiagram({ slug }: CaseStudyDiagramProps) {
  switch (slug) {
    case 'moodmate':
      return (
        <figure className="cs-diagram" aria-label="MoodMate LLM to ML emotional pipeline">
          <div className="cs-diagram__head mono">
            <span>PIPELINE · CONVERSATION → 16 EMOTIONAL DIMENSIONS</span>
            <span>REPORTED METRICS: R² 0.85 · MAE 0.14</span>
          </div>
          <svg viewBox="0 0 640 164" className="cs-diagram__svg" aria-hidden="true">
            <line x1="88" y1="42" x2="552" y2="42" className="cs-line" />
            {[
              { x: 88, label: 'CHAT INPUT' },
              { x: 242, label: 'LLM FEATURES' },
              { x: 396, label: 'EXTRATREES' },
              { x: 552, label: '16 DIMENSIONS' },
            ].map((node, i) => (
              <g key={node.label}>
                <rect
                  x={node.x - 58}
                  y={22}
                  width="116"
                  height="38"
                  rx="4"
                  className={i === 2 ? 'cs-node cs-node--accent' : 'cs-node'}
                />
                <text x={node.x} y={45} textAnchor="middle" className="cs-node-txt">
                  {node.label}
                </text>
              </g>
            ))}

            <text x="20" y="96" className="cs-sub-txt">
              EMOTIONAL SPECTRUM OUTPUT (16 CONTINUOUS DIMENSIONS)
            </text>
            {MOODMATE_SPECTRUM.map((color, idx) => (
              <g key={color}>
                <rect
                  x={20 + idx * 76}
                  y={108}
                  width="66"
                  height={22 + ((idx * 11) % 24)}
                  rx="2"
                  fill={color}
                  opacity="0.85"
                />
                <text x={53 + idx * 76} y={154} textAnchor="middle" className="cs-mini-txt">
                  D{idx * 2 + 1}–{idx * 2 + 2}
                </text>
              </g>
            ))}
          </svg>
        </figure>
      );

    case 'asd-risk-screening':
      return (
        <figure
          className="cs-diagram cs-diagram--open"
          aria-label="ASD Risk Screening hybrid decision tree and fuzzy workflow"
        >
          <div className="cs-diagram__head mono">
            <span>WORKFLOW · TREE ENSEMBLE + FUZZY INFERENCE</span>
            <span>EXPERIMENTAL PROOF OF CONCEPT</span>
          </div>
          <svg viewBox="0 0 640 160" className="cs-diagram__svg" aria-hidden="true">
            <line x1="78" y1="80" x2="210" y2="80" className="cs-line" />
            <line x1="210" y1="80" x2="344" y2="38" className="cs-line" />
            <line x1="210" y1="80" x2="344" y2="80" className="cs-line" />
            <line x1="210" y1="80" x2="344" y2="122" className="cs-line" />
            <line x1="344" y1="38" x2="460" y2="80" className="cs-line" />
            <line x1="344" y1="80" x2="460" y2="80" className="cs-line" />
            <line x1="344" y1="122" x2="460" y2="80" className="cs-line" />
            <line x1="460" y1="80" x2="572" y2="80" className="cs-line" />

            <circle cx="78" cy="80" r="12" className="cs-open-dot" />
            <text x="78" y="108" textAnchor="middle" className="cs-node-txt">
              AQ-10 / SURVEY
            </text>

            <circle cx="210" cy="80" r="12" className="cs-open-dot" />
            <text x="210" y="108" textAnchor="middle" className="cs-node-txt">
              FEATURES
            </text>

            {[
              { y: 38, label: 'RANDOM FOREST' },
              { y: 80, label: 'CART' },
              { y: 122, label: 'ID3' },
            ].map((m) => (
              <g key={m.label}>
                <circle cx="344" cy={m.y} r="9" className="cs-open-dot cs-open-dot--lav" />
                <text x="344" y={m.y - 14} textAnchor="middle" className="cs-mini-txt">
                  {m.label}
                </text>
              </g>
            ))}

            <circle cx="460" cy="80" r="14" className="cs-open-dot cs-open-dot--orange" />
            <text x="460" y="112" textAnchor="middle" className="cs-node-txt">
              FUZZY LAYER
            </text>

            <circle cx="572" cy="80" r="13" className="cs-open-dot" />
            <text x="572" y="112" textAnchor="middle" className="cs-node-txt">
              RISK TIER
            </text>
          </svg>
        </figure>
      );

    case 'amigo':
      return (
        <figure className="cs-diagram" aria-label="Amigo constraint-aware scheduling timeline">
          <div className="cs-diagram__head mono">
            <span>DAY PLANNER · 15-MIN SLOTS &amp; BUFFERS</span>
            <span>OFFLINE-FIRST INDEXEDDB</span>
          </div>
          <svg viewBox="0 0 640 154" className="cs-diagram__svg" aria-hidden="true">
            <line x1="24" y1="30" x2="616" y2="30" className="cs-line" />
            {['09:00', '11:00', '13:00', '15:00', '17:00'].map((t, i) => (
              <g key={t}>
                <line x1={40 + i * 140} y1="24" x2={40 + i * 140} y2="128" className="cs-grid" />
                <text x={40 + i * 140} y="18" textAnchor="middle" className="cs-mini-txt">
                  {t}
                </text>
              </g>
            ))}

            <rect x="40" y="44" width="130" height="28" rx="4" className="cs-node" />
            <text x="105" y="62" textAnchor="middle" className="cs-node-txt">
              FIXED COMMITMENT
            </text>

            <rect x="176" y="44" width="38" height="28" rx="4" className="cs-node cs-node--muted" />
            <text x="195" y="62" textAnchor="middle" className="cs-mini-txt">
              BUF
            </text>

            <rect x="220" y="44" width="160" height="28" rx="4" className="cs-node cs-node--accent" />
            <text x="300" y="62" textAnchor="middle" className="cs-node-txt">
              PRIORITY TASK BLOCK
            </text>

            <rect x="386" y="44" width="64" height="28" rx="4" className="cs-node cs-node--muted" />
            <text x="418" y="62" textAnchor="middle" className="cs-mini-txt">
              BREAK
            </text>

            <rect x="456" y="44" width="144" height="28" rx="4" className="cs-node" />
            <text x="528" y="62" textAnchor="middle" className="cs-node-txt">
              ADAPTED SLOT
            </text>

            <text x="40" y="108" className="cs-sub-txt">
              DEXIE / INDEXEDDB HISTORY → COMPLETION &amp; DELAY SCORING → NEXT SCHEDULE
            </text>
          </svg>
        </figure>
      );

    case 'smart-pdf-transformer':
      return (
        <figure
          className="cs-diagram cs-diagram--open"
          aria-label="Smart PDF Transformer document processing pipeline"
        >
          <div className="cs-diagram__head mono">
            <span>DOCUMENT PIPELINE · EXTRACT → CHUNK → EXPORT / TTS</span>
            <span>UNICODE PDF &amp; WEB SPEECH</span>
          </div>
          <svg viewBox="0 0 640 124" className="cs-diagram__svg" aria-hidden="true">
            <line x1="68" y1="48" x2="572" y2="48" className="cs-line" />
            {[
              { x: 68, label: 'PDF / DOCX' },
              { x: 194, label: 'PYMUPDF' },
              { x: 320, label: 'CHUNKING' },
              { x: 446, label: 'TRANSLATE / TTS' },
              { x: 572, label: 'EXPORT' },
            ].map((node, idx) => (
              <g key={node.label}>
                <circle
                  cx={node.x}
                  cy={48}
                  r="8"
                  className={idx === 2 ? 'cs-open-dot cs-open-dot--orange' : 'cs-open-dot'}
                />
                <text x={node.x} y={78} textAnchor="middle" className="cs-node-txt">
                  {node.label}
                </text>
              </g>
            ))}
            <text x="320" y={108} textAnchor="middle" className="cs-sub-txt">
              REPORTLAB UNICODE PDF · PYTHON-DOCX WORD · PLAIN TEXT · BROWSER SPEECH SYNTHESIS
            </text>
          </svg>
        </figure>
      );
  }
}
