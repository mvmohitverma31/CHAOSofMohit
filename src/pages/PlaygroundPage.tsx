import { DestinationShell } from './DestinationShell';

export function PlaygroundPage() {
  return (
    <DestinationShell eyebrow="03 / PLAYGROUND" title="Playground & Lore">
      <p className="shell-lead">
        Client-side experiments, terminal interactions, curated facts, and subtle Easter eggs.
      </p>
      <p className="shell-note mono">
        Destination shell ready — interactive Playground arrives in Batch 3.
      </p>
    </DestinationShell>
  );
}
