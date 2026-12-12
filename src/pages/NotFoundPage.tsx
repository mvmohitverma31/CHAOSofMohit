import { Link } from '../lib/Link';
import { DestinationShell } from './DestinationShell';

interface NotFoundPageProps {
  readonly path: string;
}

export function NotFoundPage({ path }: NotFoundPageProps) {
  return (
    <DestinationShell eyebrow="404 / OFF THE MAP" title="Route not found">
      <p className="shell-lead">
        Nothing lives at <code>{path}</code> yet. Press <kbd>Esc</kbd> or return to the launcher.
      </p>
      <div className="shell-actions">
        <Link to="/" className="glass-btn">
          Return Home <span aria-hidden="true">→</span>
        </Link>
        <Link to="/projects" className="glass-btn glass-btn--ghost">
          Explore Projects
        </Link>
      </div>
    </DestinationShell>
  );
}
