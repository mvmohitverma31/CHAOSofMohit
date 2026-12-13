import type { DestinationId } from '../types/portfolio';

interface AmbientBackgroundProps {
  readonly activeDestination: DestinationId | null;
}

export function AmbientBackground({ activeDestination }: AmbientBackgroundProps) {
  return (
    <div
      className={`ambient-canvas ambient-canvas--${activeDestination ?? 'lost'}`}
      aria-hidden="true"
    >
      <div className="ambient-wash ambient-wash--warm" />
      <div className="ambient-wash ambient-wash--cool" />
      <div className="ambient-grid" />
      <div className="ambient-grain" />
    </div>
  );
}
