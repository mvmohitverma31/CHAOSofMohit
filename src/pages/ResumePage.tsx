import { DestinationShell } from './DestinationShell';

export function ResumePage() {
  return (
    <DestinationShell eyebrow="04 / RESUME" title="Resume">
      <p className="shell-lead">
        PDF preview and direct download powered by the supplied resume document.
      </p>
      <p className="shell-note mono">
        Destination shell ready — PDF viewer and download wiring arrive in Batch 3.
      </p>
    </DestinationShell>
  );
}
