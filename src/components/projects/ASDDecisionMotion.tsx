export function ASDDecisionMotion() {
  return (
    <figure
      className="case-motion case-motion--asd"
      aria-label="Animated ASD branching decision network and fuzzy inference"
    >
      <svg viewBox="0 0 480 340" className="case-motion__svg" aria-hidden="true">
        <defs>
          <radialGradient id="asdGlow" cx="62%" cy="50%" r="48%">
            <stop offset="0%" stopColor="#3157D5" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F06A3B" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="480" height="340" fill="url(#asdGlow)" />

        {/* Translucent fuzzy membership curves behind merging layer */}
        <path
          d="M 276 226 Q 312 104 352 226"
          fill="rgba(49, 87, 213, 0.14)"
          stroke="rgba(49, 87, 213, 0.45)"
          strokeWidth="1.2"
        />
        <path
          d="M 304 226 Q 344 96 384 226"
          fill="rgba(168, 155, 234, 0.16)"
          stroke="rgba(168, 155, 234, 0.55)"
          strokeWidth="1.2"
        />
        <path
          d="M 332 226 Q 370 116 406 226"
          fill="rgba(240, 106, 59, 0.14)"
          stroke="rgba(240, 106, 59, 0.5)"
          strokeWidth="1.2"
        />

        {/* Branching paths */}
        <line x1="56" y1="168" x2="146" y2="168" className="asd-edge" />
        <path d="M 146 168 C 186 168, 198 84, 240 84" fill="none" className="asd-edge" />
        <line x1="146" y1="168" x2="240" y2="168" className="asd-edge" />
        <path d="M 146 168 C 186 168, 198 252, 240 252" fill="none" className="asd-edge" />

        <path d="M 240 84 C 286 84, 296 168, 344 168" fill="none" className="asd-edge" />
        <line x1="240" y1="168" x2="344" y2="168" className="asd-edge" />
        <path d="M 240 252 C 286 252, 296 168, 344 168" fill="none" className="asd-edge" />
        <line x1="344" y1="168" x2="432" y2="168" className="asd-edge" />

        {/* Animated travelling particles */}
        <circle r="4.5" className="asd-particle asd-particle--main" />
        <circle r="3.5" className="asd-particle asd-particle--top" />
        <circle r="3.5" className="asd-particle asd-particle--bot" />

        {/* Circular nodes (no rectangular boxes) */}
        <circle cx="56" cy="168" r="14" className="asd-node" />
        <text x="56" y="198" textAnchor="middle" className="cm-mono-ink">
          SURVEY
        </text>

        <circle cx="146" cy="168" r="14" className="asd-node" />
        <text x="146" y="198" textAnchor="middle" className="cm-mono-ink">
          FEATURES
        </text>

        <circle cx="240" cy="84" r="11" className="asd-node asd-node--branch" />
        <text x="240" y="64" textAnchor="middle" className="cm-mono-muted">
          RANDOM FOREST
        </text>

        <circle cx="240" cy="168" r="11" className="asd-node asd-node--branch" />
        <text x="240" y="148" textAnchor="middle" className="cm-mono-muted">
          CART
        </text>

        <circle cx="240" cy="252" r="11" className="asd-node asd-node--branch" />
        <text x="240" y="278" textAnchor="middle" className="cm-mono-muted">
          ID3
        </text>

        <circle cx="344" cy="168" r="16" className="asd-node asd-node--fuzzy" />
        <text x="344" y="250" textAnchor="middle" className="cm-mono-ink">
          FUZZY LAYER
        </text>

        <circle cx="432" cy="168" r="15" className="asd-node asd-node--out" />
        <text x="432" y="198" textAnchor="middle" className="cm-mono-ink">
          RISK OUTPUT
        </text>
      </svg>

      <aside className="sticky-paper sticky-paper--coral sticky-paper--asd-note">
        <span className="sticky-tape" aria-hidden="true" />
        <span className="mono">EXPERIMENTAL / NOT A CLINICAL DIAGNOSTIC TOOL</span>
      </aside>
    </figure>
  );
}
