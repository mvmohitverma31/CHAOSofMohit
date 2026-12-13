import type { LiveTimeState } from '../lib/time';

interface LiveClockProps {
  readonly time: LiveTimeState;
}

export function LiveClock({ time }: LiveClockProps) {
  return (
    <div className="live-clock" aria-label={`Local time ${time.timeText}, ${time.dateLine}`}>
      <div className="live-clock__celestial" aria-hidden="true">
        {time.isNight ? (
          <svg viewBox="0 0 28 28" className="celestial-svg celestial-svg--moon">
            <path
              d="M19.2 17.6A7.6 7.6 0 0 1 10.4 8.8a7.5 7.5 0 0 1 .7-3.2A8.2 8.2 0 1 0 22.4 16.9a7.6 7.6 0 0 1-3.2.7Z"
              fill="currentColor"
            />
            <circle cx="20.5" cy="7.5" r="1.2" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 28 28" className="celestial-svg celestial-svg--sun">
            <circle cx="14" cy="14" r="5" fill="currentColor" />
            <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <line x1="14" y1="3" x2="14" y2="6" />
              <line x1="14" y1="22" x2="14" y2="25" />
              <line x1="3" y1="14" x2="6" y2="14" />
              <line x1="22" y1="14" x2="25" y2="14" />
              <line x1="6.2" y1="6.2" x2="8.4" y2="8.4" />
              <line x1="19.6" y1="19.6" x2="21.8" y2="21.8" />
              <line x1="21.8" y1="6.2" x2="19.6" y2="8.4" />
              <line x1="8.4" y1="19.6" x2="6.2" y2="21.8" />
            </g>
          </svg>
        )}
      </div>
      <div className="live-clock__readout">
        <span className="live-clock__time mono">{time.timeText}</span>
        <span className="live-clock__date mono">{time.dateLine}</span>
      </div>
    </div>
  );
}
