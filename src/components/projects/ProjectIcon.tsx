import type { ProjectSlug } from '../../types/portfolio';

interface ProjectIconProps {
  readonly slug: ProjectSlug | 'more';
  readonly className?: string;
}

export function ProjectIcon({ slug, className }: ProjectIconProps) {
  const baseProps = {
    viewBox: '0 0 28 28',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (slug) {
    case 'moodmate':
      return (
        <svg {...baseProps}>
          <path d="M5.5 14c0-4.4 3.8-8 8.5-8s8.5 3.6 8.5 8-3.8 7.5-8.5 7.5c-1.5 0-2.9-.35-4.1-1l-3.4 1.25.95-3.1A7.6 7.6 0 0 1 5.5 14Z" />
          <path d="M10.2 14.2c1.1-2.1 2.2-2.1 3.3 0s2.2 2.1 3.3 0" />
          <circle cx="17.8" cy="10.2" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'asd-risk-screening':
      return (
        <svg {...baseProps}>
          <polygon points="14,3.5 23,8.7 23,19.3 14,24.5 5,19.3 5,8.7" />
          <circle cx="14" cy="14" r="3.4" />
          <path d="M14 3.5v7.1M23 19.3l-6-3.5M5 19.3l6-3.5" />
        </svg>
      );
    case 'amigo':
      return (
        <svg {...baseProps}>
          <rect x="4.5" y="5.5" width="19" height="17" rx="4" />
          <path d="M9 3.75v3.5M19 3.75v3.5M4.5 10.5h19" />
          <path d="M9.5 14.5h5M9.5 18h8" />
          <circle cx="18.2" cy="14.5" r="1.35" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'smart-pdf-transformer':
      return (
        <svg {...baseProps}>
          <path d="M7.5 4h8.25L20.5 8.75V22.5a1.5 1.5 0 0 1-1.5 1.5H7.5A1.5 1.5 0 0 1 6 22.5v-17A1.5 1.5 0 0 1 7.5 4Z" />
          <path d="M15.5 4v5h5" />
          <path d="M9.75 13.5h6.5M9.75 17h4.25" />
          <path d="M18.25 15.25c1 .9 1 2.6 0 3.5" />
        </svg>
      );
    case 'more':
      return (
        <svg {...baseProps}>
          <circle cx="7.5" cy="14" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="14" cy="14" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="20.5" cy="14" r="1.6" fill="currentColor" stroke="none" />
          <path d="M19.5 6.5 22 4m0 0h-3m3 0v3" />
        </svg>
      );
  }
}
