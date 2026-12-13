const STAGES = [
  { label: 'INPUT DATA', x: 52, delay: '0s' },
  { label: 'FEATURE ENG.', x: 182, delay: '1.1s' },
  { label: 'MODEL', x: 312, delay: '2.2s' },
  { label: 'PREDICTION', x: 440, delay: '3.3s' },
] as const;

export function MlPipelineGraphic() {
  return (
    <figure className="eng-pipeline eng-pipeline--open" aria-label="Machine learning pipeline diagram">
      <svg viewBox="0 0 492 72" className="eng-pipeline__svg" role="img" aria-hidden="true">
        <line x1="52" y1="26" x2="440" y2="26" className="pipeline-track" />
        <line x1="52" y1="26" x2="440" y2="26" className="pipeline-pulse" />
        <circle cx="52" cy="26" r="4.5" className="pipeline-signal" />
        {STAGES.map((stage) => (
          <g key={stage.label}>
            <circle
              cx={stage.x}
              cy={26}
              r={12}
              className="pipeline-node-outer"
              style={{ animationDelay: stage.delay }}
            />
            <circle cx={stage.x} cy={26} r={5} className="pipeline-node-inner" />
            <text x={stage.x} y={58} textAnchor="middle" className="pipeline-text">
              {stage.label}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
