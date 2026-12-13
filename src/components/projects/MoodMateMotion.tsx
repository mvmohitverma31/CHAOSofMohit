const ORBIT_COLORS = [
  '#A89BEA',
  '#F06A3B',
  '#3157D5',
  '#E58742',
  '#8DA5FF',
  '#C3AEF2',
  '#F29B7E',
  '#6B69D6',
  '#A89BEA',
  '#F06A3B',
  '#3157D5',
  '#E58742',
  '#8DA5FF',
  '#C3AEF2',
  '#F29B7E',
  '#6B69D6',
] as const;

const ORBIT_NODES = ORBIT_COLORS.map((color, idx) => {
  const angle = (idx / 16) * Math.PI * 2 - Math.PI / 2;
  const rx = idx % 2 === 0 ? 112 : 96;
  const ry = idx % 2 === 0 ? 98 : 84;
  return {
    idx,
    color,
    cx: Math.round(310 + Math.cos(angle) * rx),
    cy: Math.round(170 + Math.sin(angle) * ry),
    delay: `${(idx * 0.42).toFixed(2)}s`,
  };
});

export function MoodMateMotion() {
  return (
    <figure
      className="case-motion case-motion--moodmate"
      aria-label="Animated MoodMate emotional intelligence system"
    >
      <svg viewBox="0 0 480 340" className="case-motion__svg" aria-hidden="true">
        <defs>
          <radialGradient id="mmGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A89BEA" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#F06A3B" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#3157D5" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="310" cy="170" r="138" fill="url(#mmGlow)" />

        {/* Entering text fragments */}
        <g className="mm-fragments">
          <rect x="14" y="114" width="66" height="10" rx="5" className="mm-frag mm-frag--1" />
          <rect x="8" y="165" width="76" height="10" rx="5" className="mm-frag mm-frag--2" />
          <rect x="18" y="216" width="60" height="10" rx="5" className="mm-frag mm-frag--3" />
        </g>

        {/* Feature extraction vertical gate */}
        <line x1="138" y1="92" x2="138" y2="248" className="mm-gate" />
        <text x="138" y="266" textAnchor="middle" className="cm-mono-muted">
          EXTRACT
        </text>
        <line x1="138" y1="170" x2="262" y2="170" className="mm-feed-line" />
        <circle cx="138" cy="170" r="4" className="mm-feed-dot" />

        {/* Organic orbit & 16 emotional nodes */}
        <ellipse cx="310" cy="170" rx="104" ry="92" fill="none" className="mm-orbit-ring" />
        <circle cx="310" cy="170" r="38" fill="none" className="mm-ripple" />

        {ORBIT_NODES.map((node) => (
          <g key={node.idx}>
            <line x1="310" y1="170" x2={node.cx} y2={node.cy} className="mm-spoke" />
            <circle
              cx={node.cx}
              cy={node.cy}
              r="7.5"
              fill={node.color}
              className="mm-orbit-node"
              style={{ animationDelay: node.delay }}
            />
          </g>
        ))}

        {/* Representative readable labels */}
        <text x="310" y="48" textAnchor="middle" className="cm-mono-muted">
          VALENCE
        </text>
        <text x="444" y="174" textAnchor="middle" className="cm-mono-muted">
          AROUSAL
        </text>
        <text x="310" y="302" textAnchor="middle" className="cm-mono-muted">
          16 DIMENSIONS
        </text>
        <text x="192" y="102" textAnchor="middle" className="cm-mono-muted">
          AFFECT
        </text>

        {/* Central core */}
        <circle cx="310" cy="170" r="34" className="mm-core" />
        <text x="310" y="173" textAnchor="middle" className="mm-core-txt">
          CONVERSATION
        </text>
      </svg>
    </figure>
  );
}
