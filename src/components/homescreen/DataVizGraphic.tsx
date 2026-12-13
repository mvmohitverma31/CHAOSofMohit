const SCATTER_POINTS = [
  [14, 52],
  [24, 44],
  [33, 47],
  [42, 34],
  [54, 30],
  [64, 22],
  [75, 25],
  [86, 14],
] as const;

const HIST_BARS = [16, 28, 44, 52, 36, 22, 12] as const;

export function DataVizGraphic() {
  return (
    <figure className="eng-dataviz" aria-label="Illustrative scatter, line, and histogram charts">
      <div className="eng-fig-label mono">
        <span>DATA IN / DATA OUT</span>
        <span className="eng-badge">ILLUSTRATIVE DATA</span>
      </div>

      <svg viewBox="0 0 300 76" className="eng-dataviz__svg" aria-hidden="true">
        {/* Scatter plot */}
        <g transform="translate(6, 6)">
          <line x1="0" y1="58" x2="88" y2="58" className="viz-axis" />
          <line x1="0" y1="6" x2="0" y2="58" className="viz-axis" />
          <line x1="6" y1="54" x2="86" y2="12" className="viz-trend" />
          {SCATTER_POINTS.map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="2.8"
              className="viz-dot"
              style={{ animationDelay: `${idx * 0.25}s` }}
            />
          ))}
        </g>

        {/* Mini line chart */}
        <g transform="translate(108, 6)">
          <line x1="0" y1="58" x2="84" y2="58" className="viz-axis" />
          <polyline
            points="4,46 18,38 32,42 46,24 60,29 74,14 82,18"
            fill="none"
            className="viz-line"
          />
          <circle cx="74" cy="14" r="3" className="viz-dot-accent" />
        </g>

        {/* Distribution histogram */}
        <g transform="translate(206, 6)">
          <line x1="0" y1="58" x2="88" y2="58" className="viz-axis" />
          {HIST_BARS.map((height, idx) => (
            <rect
              key={idx}
              x={4 + idx * 12}
              y={58 - height}
              width="8"
              height={height}
              rx="1.5"
              className={idx === 3 ? 'viz-bar viz-bar--peak' : 'viz-bar'}
            />
          ))}
        </g>
      </svg>
    </figure>
  );
}
