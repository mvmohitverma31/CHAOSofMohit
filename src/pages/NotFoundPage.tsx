import { Link } from '../lib/Link';
import { DestinationShell } from './DestinationShell';

interface NotFoundPageProps {
  readonly path: string;
}

export function NotFoundPage({ path }: NotFoundPageProps) {
  return (
    <DestinationShell eyebrow="404 / UNMAPPED ROUTE" title="Nothing indexed at this address" hideTitle>
      <div className="notfound-stage">
        <div className="notfound-top">
          <div className="notfound-copy">
            <h1 className="notfound-title">Nothing indexed at this address</h1>
            <p className="shell-lead">
              The route <code>{path}</code> isn&apos;t registered in this workspace. Press{' '}
              <kbd>Esc</kbd> to return to the homescreen or pick a verified destination below.
            </p>
            <div className="shell-actions">
              <Link to="/" className="glass-btn">
                Return Home <span aria-hidden="true">→</span>
              </Link>
              <Link to="/projects" className="glass-btn glass-btn--ghost">
                Projects
              </Link>
              <Link to="/playground" className="glass-btn glass-btn--ghost">
                Playground
              </Link>
            </div>
          </div>

          <figure
            className="notfound-map-open"
            aria-label="Workspace route map showing disconnected unmapped node"
          >
            <div className="notfound-map__head mono">
              <span>404 / UNMAPPED ROUTE</span>
              <span>INDEXED NODES: 5 · UNRESOLVED: 1</span>
            </div>
            <svg viewBox="0 0 720 340" className="notfound-map__svg" aria-hidden="true">
              {/* Faint continuation grid paths */}
              <path d="M 40 280 L 680 280 M 140 240 L 140 320 M 360 220 L 360 320 M 580 220 L 580 320" className="nf-grid-cont" />

              {/* Connected route network */}
              <path d="M 90 130 L 240 130" className="nf-edge" />
              <path d="M 240 130 L 370 50 L 500 50" className="nf-edge" />
              <path d="M 240 130 L 420 130" className="nf-edge" />
              <path d="M 240 130 L 370 206 L 490 206" className="nf-edge" />

              {/* Dashed orange path stopping short of UNMAPPED */}
              <path d="M 420 130 L 530 165 L 598 165" className="nf-edge nf-edge--broken" />
              <circle r="4.5" className="nf-broken-dot" />

              {[
                { x: 90, y: 130, label: 'HOME (/)' },
                { x: 370, y: 50, label: 'ABOUT' },
                { x: 500, y: 50, label: 'RESUME' },
                { x: 420, y: 130, label: 'PROJECTS' },
                { x: 370, y: 206, label: 'PLAYGROUND' },
              ].map((node) => (
                <g key={node.label}>
                  <circle cx={node.x} cy={node.y} r="7" className="nf-node" />
                  <text x={node.x} y={node.y - 14} textAnchor="middle" className="nf-label">
                    {node.label}
                  </text>
                </g>
              ))}

              <circle cx="240" cy="130" r="6" className="nf-node" />

              {/* Disconnected orange UNMAPPED node */}
              <circle cx="634" cy="165" r="14" className="nf-node-missing" />
              <text x="634" y="170" textAnchor="middle" className="nf-q">
                ?
              </text>
              <text x="634" y="198" textAnchor="middle" className="nf-label nf-label--missing">
                UNMAPPED
              </text>
            </svg>
          </figure>
        </div>

        {/* Lower open region ambient route continuation */}
        <div className="notfound-lower-ambient" aria-hidden="true">
          <svg viewBox="0 0 1200 110" className="notfound-lower-svg" preserveAspectRatio="none">
            <path
              d="M 20 62 C 260 22, 520 96, 780 48 C 960 16, 1080 74, 1180 52"
              fill="none"
              className="nf-lower-curve"
            />
            <circle r="4" className="nf-lower-dot" />
          </svg>
        </div>
      </div>
    </DestinationShell>
  );
}
