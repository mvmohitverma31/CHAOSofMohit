export function ProjectsBackdrop() {
  return (
    <div className="projects-backdrop" aria-hidden="true">
      <div className="projects-backdrop__grid" />
      <svg viewBox="0 0 1200 700" className="projects-backdrop__svg" preserveAspectRatio="xMidYMid slice">
        <line x1="120" y1="140" x2="410" y2="230" className="pb-line" />
        <line x1="410" y1="230" x2="780" y2="170" className="pb-line" />
        <line x1="780" y1="170" x2="1040" y2="320" className="pb-line" />
        <line x1="250" y1="510" x2="620" y2="440" className="pb-line" />
        <line x1="620" y1="440" x2="960" y2="540" className="pb-line" />
        <path
          d="M 120 140 L 410 230 L 780 170 L 1040 320"
          fill="none"
          className="pb-constellation-pulse"
        />
        <circle cx="600" cy="340" r="190" fill="none" className="pb-active-orbit" />
        <circle cx="120" cy="140" r="3.5" className="pb-node pb-node--a" />
        <circle cx="410" cy="230" r="4" className="pb-node pb-node--b" />
        <circle cx="780" cy="170" r="3.5" className="pb-node pb-node--a" />
        <circle cx="1040" cy="320" r="4" className="pb-node pb-node--b" />
        <circle cx="250" cy="510" r="3.5" className="pb-node pb-node--b" />
        <circle cx="620" cy="440" r="4" className="pb-node pb-node--a" />
        <circle cx="960" cy="540" r="3.5" className="pb-node pb-node--b" />
      </svg>
    </div>
  );
}
