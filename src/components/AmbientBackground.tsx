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
      <div className="ambient-orb ambient-orb--peach" />
      <div className="ambient-orb ambient-orb--cobalt" />
      <div className="ambient-orb ambient-orb--lilac" />
      <div className="ambient-orb ambient-orb--gold" />
      <div className="ambient-grain" />
      <div className="ambient-vignette" />
    </div>
  );
}
