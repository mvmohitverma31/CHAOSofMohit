const WAVE_BARS = [14, 28, 40, 22, 36, 44, 24, 16] as const;

export function PdfTransformMotion() {
  return (
    <figure
      className="case-motion case-motion--pdf"
      aria-label="Animated Smart PDF Transformer document processing pipeline"
    >
      <svg viewBox="0 0 480 360" className="case-motion__svg" aria-hidden="true">
        {/* Three overlapping angled paper sheets */}
        <g transform="translate(26, 86) rotate(-5)">
          <rect x="0" y="0" width="84" height="114" rx="3" className="pdf-sheet pdf-sheet--back" />
        </g>
        <g transform="translate(36, 94) rotate(3)">
          <rect x="0" y="0" width="84" height="114" rx="3" className="pdf-sheet pdf-sheet--mid" />
        </g>
        <g className="pdf-sheet-active" transform="translate(46, 102) rotate(-1)">
          <rect x="0" y="0" width="84" height="114" rx="3" className="pdf-sheet pdf-sheet--front" />
          <line x1="14" y1="26" x2="70" y2="26" className="pdf-line pdf-line--blue" />
          <line x1="14" y1="44" x2="64" y2="44" className="pdf-line" />
          <line x1="14" y1="62" x2="68" y2="62" className="pdf-line pdf-line--orange" />
          <line x1="14" y1="80" x2="54" y2="80" className="pdf-line" />
        </g>

        {/* Extraction stream to chunk blocks */}
        <line x1="138" y1="158" x2="212" y2="158" className="pdf-stream" />
        <circle r="4" className="pdf-stream-dot" />

        {/* Chunk blocks */}
        <rect x="212" y="102" width="66" height="28" rx="3" className="pdf-chunk pdf-chunk--1" />
        <rect x="212" y="144" width="66" height="28" rx="3" className="pdf-chunk pdf-chunk--2" />
        <rect x="212" y="186" width="66" height="28" rx="3" className="pdf-chunk pdf-chunk--3" />
        <text x="245" y="120" textAnchor="middle" className="cm-mono-ink">
          CHUNK 1
        </text>
        <text x="245" y="162" textAnchor="middle" className="cm-mono-ink">
          CHUNK 2
        </text>
        <text x="245" y="204" textAnchor="middle" className="cm-mono-ink">
          CHUNK 3
        </text>

        {/* Branch to Translation & Speech Waveform */}
        <path d="M 278 116 L 336 92" className="pdf-stream" />
        <path d="M 278 200 L 336 226" className="pdf-stream" />

        <text x="344" y="84" className="cm-mono-ink">
          TRANSLATE
        </text>
        <line x1="344" y1="96" x2="404" y2="96" className="pdf-translate-bar" />

        {/* Speech waveform */}
        <g transform="translate(342, 198)">
          {WAVE_BARS.map((h, idx) => (
            <rect
              key={idx}
              x={idx * 8}
              y={46 - h}
              width="4.5"
              height={h}
              rx="2"
              className="pdf-wave-bar"
              style={{ animationDelay: `${idx * 0.14}s` }}
            />
          ))}
        </g>

        {/* Output format labels */}
        <g className="pdf-out-badges">
          <text x="436" y="112" textAnchor="middle" className="pdf-fmt pdf-fmt--pdf">
            PDF
          </text>
          <text x="436" y="164" textAnchor="middle" className="pdf-fmt pdf-fmt--docx">
            DOCX
          </text>
          <text x="436" y="216" textAnchor="middle" className="pdf-fmt pdf-fmt--txt">
            TXT
          </text>
        </g>
      </svg>
    </figure>
  );
}
