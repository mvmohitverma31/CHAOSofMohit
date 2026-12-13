export type DestinationId =
  | 'home'
  | 'about'
  | 'projects'
  | 'playground'
  | 'resume'
  | 'contact';

export type DestinationPath =
  | '/'
  | '/about'
  | '/projects'
  | '/playground'
  | '/resume'
  | '/contact';

export interface DestinationItem {
  readonly id: DestinationId;
  readonly label: string;
  readonly path: DestinationPath;
  readonly subtitle: string;
  readonly accent: string;
}

export type ProjectSlug =
  | 'moodmate'
  | 'asd-risk-screening'
  | 'amigo'
  | 'smart-pdf-transformer';

export type ProjectAccent = 'peach' | 'lilac' | 'sage' | 'sky';

export interface ProjectMetric {
  readonly label: string;
  readonly value: string;
  readonly qualifier?: string;
}

export interface ProjectExternalLink {
  readonly label: string;
  readonly href: string;
  readonly kind: 'repo' | 'paper';
}

export interface ProjectData {
  readonly slug: ProjectSlug;
  readonly number: string;
  readonly shortTitle: string;
  readonly title: string;
  readonly category: string;
  readonly accent: ProjectAccent;
  readonly glowHex: string;
  readonly imageUrl: string;
  readonly imageAlt: string;
  readonly summary: string;
  readonly distinguishingDetail: string;
  readonly problem: string;
  readonly solution: string;
  readonly architecture: readonly string[];
  readonly technology: readonly string[];
  readonly highlights: readonly string[];
  readonly metrics: readonly ProjectMetric[];
  readonly disclaimer?: string;
  readonly links: readonly ProjectExternalLink[];
}

export type RouteMatch =
  | { readonly kind: 'home'; readonly path: '/'; readonly activeDestination: 'home' }
  | { readonly kind: 'about'; readonly path: '/about'; readonly activeDestination: 'about' }
  | { readonly kind: 'projects'; readonly path: '/projects'; readonly activeDestination: 'projects' }
  | {
      readonly kind: 'project-detail';
      readonly path: `/projects/${string}`;
      readonly slug: string;
      readonly activeDestination: 'projects';
    }
  | {
      readonly kind: 'playground';
      readonly path: '/playground';
      readonly activeDestination: 'playground';
    }
  | { readonly kind: 'resume'; readonly path: '/resume'; readonly activeDestination: 'resume' }
  | { readonly kind: 'contact'; readonly path: '/contact'; readonly activeDestination: 'contact' }
  | { readonly kind: 'not-found'; readonly path: string; readonly activeDestination: null };
