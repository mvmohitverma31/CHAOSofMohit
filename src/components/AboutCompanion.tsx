export function AboutCompanion() {
  return (
    <figure className="about-companion" aria-label="Friendly desk companion character">
      <svg viewBox="0 0 120 118" className="about-companion__svg" aria-hidden="true">
        <ellipse cx="58" cy="108" rx="30" ry="5" className="comp-shadow" />
        <g className="comp-idle">
          {/* Simple rounded torso */}
          <rect x="34" y="60" width="46" height="42" rx="18" className="comp-body" />
          <circle cx="57" cy="80" r="6" className="comp-badge" />

          {/* Left resting arm */}
          <path d="M 34 74 Q 22 82 26 92" fill="none" className="comp-arm" />

          {/* Friendly rounded head */}
          <rect x="28" y="16" width="58" height="46" rx="20" className="comp-head" />
          <line x1="57" y1="16" x2="57" y2="7" className="comp-antenna" />
          <circle cx="57" cy="6" r="4" className="comp-antenna-tip" />

          {/* Expressive eyes: look left/right + blink */}
          <g className="comp-eyes-look">
            <g className="comp-eye-blink">
              <circle cx="46" cy="38" r="4.5" className="comp-eye" />
              <circle cx="68" cy="38" r="4.5" className="comp-eye" />
              <circle cx="44.8" cy="36.5" r="1.4" fill="#ffffff" />
              <circle cx="66.8" cy="36.5" r="1.4" fill="#ffffff" />
            </g>
          </g>

          {/* Warm smile + cheeks */}
          <circle cx="38" cy="46" r="3" className="comp-cheek" />
          <circle cx="76" cy="46" r="3" className="comp-cheek" />
          <path d="M 49 48 Q 57 54 65 48" fill="none" className="comp-smile" />

          {/* Waving arm */}
          <g className="comp-arm-wave">
            <path d="M 80 72 Q 98 58 102 40" fill="none" className="comp-arm" />
            <circle cx="102" cy="38" r="4.5" className="comp-hand" />
          </g>
        </g>
      </svg>
      <figcaption className="mono about-companion__cap">DESK COMPANION</figcaption>
    </figure>
  );
}
