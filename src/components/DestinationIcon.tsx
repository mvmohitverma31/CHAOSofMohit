import type { DestinationId } from '../types/portfolio';

interface DestinationIconProps {
  readonly id: DestinationId;
  readonly className?: string;
}

export function DestinationIcon({ id, className }: DestinationIconProps) {
  const sharedProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (id) {
    case 'home':
      return (
        <svg {...sharedProps}>
          <path d="M4.5 10.75 12 4.5l7.5 6.25" />
          <path d="M6.5 9.5v8.75a1.25 1.25 0 0 0 1.25 1.25h8.5a1.25 1.25 0 0 0 1.25-1.25V9.5" />
          <circle cx="12" cy="14" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'about':
      return (
        <svg {...sharedProps}>
          <circle cx="12" cy="8.25" r="3.25" />
          <path d="M5.75 19.25c.9-3.15 3.3-4.75 6.25-4.75s5.35 1.6 6.25 4.75" />
          <path d="M18.25 5.25 19 6.75l1.5.75-1.5.75-.75 1.5-.75-1.5-1.5-.75 1.5-.75.75-1.5Z" />
        </svg>
      );
    case 'projects':
      return (
        <svg {...sharedProps}>
          <rect x="3.75" y="4.25" width="7" height="7" rx="2" />
          <rect x="13.25" y="4.25" width="7" height="7" rx="2" />
          <rect x="3.75" y="13.75" width="7" height="6.5" rx="2" />
          <circle cx="16.75" cy="17" r="3.25" />
        </svg>
      );
    case 'playground':
      return (
        <svg {...sharedProps}>
          <path d="M12 3.75v3.25" />
          <path d="M12 17v3.25" />
          <path d="m6.15 6.15 2.3 2.3" />
          <path d="m15.55 15.55 2.3 2.3" />
          <path d="M3.75 12H7" />
          <path d="M17 12h3.25" />
          <path d="m6.15 17.85 2.3-2.3" />
          <path d="m15.55 8.45 2.3-2.3" />
          <circle cx="12" cy="12" r="2.75" />
        </svg>
      );
    case 'resume':
      return (
        <svg {...sharedProps}>
          <path d="M7 3.75h7l4 4v11.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.75a1 1 0 0 1 1-1Z" />
          <path d="M14 3.75v4h4" />
          <path d="M9.25 11.75h5.5" />
          <path d="M9.25 15h4" />
        </svg>
      );
    case 'contact':
      return (
        <svg {...sharedProps}>
          <rect x="3.75" y="5.5" width="16.5" height="13" rx="2.5" />
          <path d="m5.25 7.5 6.75 5.25L18.75 7.5" />
        </svg>
      );
  }
}
