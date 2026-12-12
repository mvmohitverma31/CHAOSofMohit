import type { ReactNode } from 'react';
import { Link } from '../lib/Link';

interface DestinationShellProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly backTo?: string;
  readonly backLabel?: string;
  readonly accent?: string;
  readonly children: ReactNode;
}

export function DestinationShell({
  eyebrow,
  title,
  backTo = '/',
  backLabel = 'Home',
  children,
}: DestinationShellProps) {
  return (
    <main id="main-content" className="destination-stage" tabIndex={-1}>
      <div className="destination-topbar">
        <Link to={backTo} className="shell-back-link">
          <span aria-hidden="true">←</span> {backLabel}
          <kbd className="shell-kbd">Esc</kbd>
        </Link>
        <span className="shell-eyebrow mono">{eyebrow}</span>
      </div>

      <section className="destination-panel" aria-labelledby="destination-heading">
        <header className="destination-header">
          <h1 id="destination-heading" className="destination-title">
            {title}
          </h1>
        </header>
        <div className="destination-body">{children}</div>
      </section>
    </main>
  );
}
