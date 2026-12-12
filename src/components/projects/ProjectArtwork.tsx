import type { ProjectSlug } from '../../types/portfolio';

interface ProjectArtworkProps {
  readonly slug: ProjectSlug;
  readonly compact?: boolean;
}

export function ProjectArtwork({ slug, compact = false }: ProjectArtworkProps) {
  return (
    <div
      className={`project-artwork project-artwork--${slug}${
        compact ? ' project-artwork--compact' : ''
      }`}
      aria-hidden="true"
    >
      {slug === 'moodmate' ? (
        <svg viewBox="0 0 360 200" className="project-artwork__svg">
          <defs>
            <radialGradient id="mmGlow" cx="35%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#f47b4b" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#f1d56e" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="200" fill="url(#mmGlow)" />
          <circle cx="110" cy="100" r="56" fill="none" stroke="rgba(244,123,75,0.45)" strokeWidth="1.2" />
          <circle cx="110" cy="100" r="82" fill="none" stroke="rgba(241,213,110,0.28)" strokeDasharray="4 6" />
          <path
            d="M28 118 C72 62, 114 148, 162 96 C204 50, 256 138, 332 82"
            fill="none"
            stroke="#f47b4b"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M28 134 C86 92, 134 156, 186 112 C232 74, 276 144, 332 104"
            fill="none"
            stroke="#f1d56e"
            strokeWidth="1.6"
            strokeOpacity="0.8"
            strokeLinecap="round"
          />
          <circle cx="162" cy="96" r="5" fill="#f1d56e" />
          <circle cx="248" cy="102" r="4" fill="#f47b4b" />
        </svg>
      ) : null}

      {slug === 'asd-risk-screening' ? (
        <svg viewBox="0 0 360 200" className="project-artwork__svg">
          <defs>
            <radialGradient id="asdGlow" cx="55%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#c9b7e9" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#6c8cff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="200" fill="url(#asdGlow)" />
          <polygon
            points="180,26 244,63 244,137 180,174 116,137 116,63"
            fill="rgba(201,183,233,0.08)"
            stroke="#c9b7e9"
            strokeWidth="1.6"
          />
          <polygon
            points="180,52 222,76 222,124 180,148 138,124 138,76"
            fill="none"
            stroke="rgba(108,140,255,0.6)"
            strokeDasharray="3 5"
          />
          <line x1="180" y1="26" x2="180" y2="174" stroke="rgba(255,255,255,0.22)" />
          <line x1="116" y1="63" x2="244" y2="137" stroke="rgba(255,255,255,0.22)" />
          <line x1="244" y1="63" x2="116" y2="137" stroke="rgba(255,255,255,0.22)" />
          <circle cx="180" cy="100" r="14" fill="rgba(201,183,233,0.32)" stroke="#f6f3ec" strokeWidth="1.5" />
          <circle cx="180" cy="26" r="4" fill="#c9b7e9" />
          <circle cx="244" cy="137" r="4" fill="#6c8cff" />
          <circle cx="116" cy="137" r="4" fill="#c9b7e9" />
        </svg>
      ) : null}

      {slug === 'amigo' ? (
        <svg viewBox="0 0 360 200" className="project-artwork__svg">
          <defs>
            <radialGradient id="amGlow" cx="62%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#8fd19e" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#f1d56e" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="200" fill="url(#amGlow)" />
          <rect x="46" y="42" width="112" height="26" rx="13" fill="rgba(143,209,158,0.28)" stroke="#8fd19e" />
          <rect x="92" y="84" width="154" height="26" rx="13" fill="rgba(241,213,110,0.22)" stroke="#f1d56e" />
          <rect x="148" y="126" width="166" height="26" rx="13" fill="rgba(143,209,158,0.18)" stroke="rgba(255,255,255,0.38)" />
          <line x1="76" y1="68" x2="76" y2="156" stroke="rgba(255,255,255,0.18)" strokeDasharray="3 4" />
          <line x1="196" y1="36" x2="196" y2="164" stroke="rgba(143,209,158,0.4)" />
          <circle cx="196" cy="97" r="4.5" fill="#f1d56e" />
        </svg>
      ) : null}

      {slug === 'smart-pdf-transformer' ? (
        <svg viewBox="0 0 360 200" className="project-artwork__svg">
          <defs>
            <radialGradient id="pdfGlow" cx="45%" cy="50%" r="65%">
              <stop offset="0%" stopColor="#6c8cff" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#c9b7e9" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="200" fill="url(#pdfGlow)" />
          <rect x="58" y="44" width="78" height="106" rx="12" fill="rgba(108,140,255,0.18)" stroke="#6c8cff" />
          <rect x="146" y="56" width="70" height="84" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.34)" />
          <rect x="234" y="44" width="70" height="106" rx="12" fill="rgba(201,183,233,0.18)" stroke="#c9b7e9" />
          <line x1="74" y1="74" x2="118" y2="74" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
          <line x1="74" y1="92" x2="110" y2="92" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          <path d="M162 98c4-12 8-12 12 0s8 12 12 0 8-12 12 0" fill="none" stroke="#f1d56e" strokeWidth="2" />
          <line x1="250" y1="74" x2="288" y2="74" stroke="#c9b7e9" strokeWidth="2" />
          <line x1="250" y1="92" x2="282" y2="92" stroke="rgba(201,183,233,0.6)" strokeWidth="2" />
        </svg>
      ) : null}

      {!compact ? (
        <span className="project-artwork__tag mono">CONCEPT ILLUSTRATION</span>
      ) : null}
    </div>
  );
}
