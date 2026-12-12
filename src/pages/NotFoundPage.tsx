import { Link } from '../lib/Link';
import { DestinationShell } from './DestinationShell';

interface NotFoundPageProps {
  readonly path: string;
}

export function NotFoundPage({ path }: NotFoundPageProps) {
  return (
    <DestinationShell eyebrow="404 / MISCHIEF UNMANAGED" title="You shall not pass (this route)">
      <p className="shell-lead">
        Nothing is mapped at <code>{path}</code>. Even the Marauder&apos;s Map shows blank
        parchment here—press <kbd>Esc</kbd> or jump back to a known destination.
      </p>
      <div className="shell-actions">
        <Link to="/" className="glass-btn">
          Return Home <span aria-hidden="true">→</span>
        </Link>
        <Link to="/projects" className="glass-btn glass-btn--ghost">
          Explore Projects
        </Link>
        <Link to="/playground" className="glass-btn glass-btn--ghost">
          Visit Playground
        </Link>
      </div>
    </DestinationShell>
  );
}
