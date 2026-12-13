const HOURS = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'] as const;

export function AmigoScheduleMotion() {
  return (
    <figure
      className="case-motion case-motion--amigo"
      aria-label="Animated Amigo adaptive daily schedule timeline"
    >
      <svg viewBox="0 0 760 210" className="case-motion__svg" aria-hidden="true">
        {/* Time ruler */}
        <line x1="36" y1="42" x2="724" y2="42" className="amigo-ruler" />
        {HOURS.map((hour, i) => {
          const x = 44 + i * 132;
          return (
            <g key={hour}>
              <line x1={x} y1="36" x2={x} y2="176" className="amigo-tick-grid" />
              <text x={x} y="24" textAnchor="middle" className="cm-mono-muted">
                {hour}
              </text>
            </g>
          );
        })}

        {/* Scheduling blocks */}
        <rect x="44" y="66" width="128" height="44" rx="5" className="amigo-blk amigo-blk--fixed" />
        <text x="108" y="92" textAnchor="middle" className="amigo-blk-txt">
          FIXED
        </text>

        <rect x="180" y="66" width="46" height="44" rx="5" className="amigo-blk amigo-blk--buffer" />
        <text x="203" y="92" textAnchor="middle" className="amigo-blk-txt amigo-blk-txt--dark">
          BUFFER
        </text>

        <rect x="234" y="66" width="154" height="44" rx="5" className="amigo-blk amigo-blk--priority" />
        <text x="311" y="92" textAnchor="middle" className="amigo-blk-txt">
          PRIORITY TASK
        </text>

        <rect x="396" y="66" width="66" height="44" rx="5" className="amigo-blk amigo-blk--break" />
        <text x="429" y="92" textAnchor="middle" className="amigo-blk-txt amigo-blk-txt--dark">
          BREAK
        </text>

        {/* Adaptive sliding slot */}
        <g className="amigo-adaptive-group">
          <rect x="472" y="66" width="166" height="44" rx="5" className="amigo-blk amigo-blk--adaptive" />
          <text x="555" y="92" textAnchor="middle" className="amigo-blk-txt">
            ADAPTIVE SLOT
          </text>
        </g>

        {/* Timeline connector */}
        <path d="M 108 134 C 240 158, 420 158, 555 134" fill="none" className="amigo-connector" />
        <text x="380" y="172" textAnchor="middle" className="cm-mono-muted">
          CONSTRAINTS · EXECUTION HISTORY · 15-MIN CANDIDATE SLOTS
        </text>

        {/* Moving current-time cursor */}
        <g className="amigo-cursor-line">
          <line x1="120" y1="34" x2="120" y2="148" className="amigo-now-line" />
          <circle cx="120" cy="34" r="4.5" className="amigo-now-dot" />
        </g>
      </svg>

      <aside className="sticky-paper sticky-paper--lime sticky-paper--amigo-note">
        <span className="sticky-pin" aria-hidden="true" />
        <span className="mono desk-strip__label">OFFLINE FIRST</span>
        <p className="sticky-paper__body">IndexedDB via Dexie</p>
      </aside>
    </figure>
  );
}
