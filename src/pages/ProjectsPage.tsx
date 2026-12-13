import { ProjectsBackdrop } from '../components/projects/ProjectsBackdrop';
import { ProjectsExperience } from '../components/projects/ProjectsExperience';
import { Link } from '../lib/Link';

export function ProjectsPage() {
  return (
    <main id="main-content" className="projects-stage" tabIndex={-1}>
      <ProjectsBackdrop />

      <div className="destination-topbar projects-stage__bar">
        <Link to="/" className="shell-back-link">
          <span aria-hidden="true">←</span> Home
          <kbd className="shell-kbd">Esc</kbd>
        </Link>
        <span className="shell-eyebrow mono">PROJECTS</span>
      </div>

      <header className="projects-stage__header">
        <h1 className="projects-stage__title">Selected Systems</h1>
        <p className="projects-stage__sub">
          Drag, scroll, or use the project dock to explore all four builds.
        </p>
      </header>

      <ProjectsExperience />
    </main>
  );
}
