const ARCH_NODES = [
  { label: 'CLIENT', x: 38, w: 58 },
  { label: 'API', x: 114, w: 44 },
  { label: 'PROCESSING', x: 176, w: 80 },
  { label: 'MODEL', x: 274, w: 56 },
  { label: 'OUTPUT', x: 348, w: 58 },
] as const;

export function ArchitectureDiagram() {
  return (
    <figure className="eng-arch" aria-label="Systems architecture illustration">
      <div className="eng-fig-label mono">
        <span>BUILDING SYSTEMS</span>
        <span>ARCHITECTURE</span>
      </div>
      <svg viewBox="0 0 416 44" className="eng-arch__svg" aria-hidden="true">
        {ARCH_NODES.map((node, idx) => {
          const next = ARCH_NODES[idx + 1];
          return (
            <g key={node.label}>
              {next ? (
                <line
                  x1={node.x + node.w / 2}
                  y1={22}
                  x2={next.x - next.w / 2}
                  y2={22}
                  className="arch-link"
                />
              ) : null}
              <rect
                x={node.x - node.w / 2}
                y={8}
                width={node.w}
                height={28}
                rx={6}
                className={node.label === 'MODEL' ? 'arch-box arch-box--accent' : 'arch-box'}
              />
              <text x={node.x} y={25.5} textAnchor="middle" className="arch-text">
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
