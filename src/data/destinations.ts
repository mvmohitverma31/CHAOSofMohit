import type { DestinationItem } from '../types/portfolio';

export const DESTINATIONS: readonly DestinationItem[] = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    subtitle: 'Launcher',
    accent: '#d5e85c',
  },
  {
    id: 'about',
    label: 'About',
    path: '/about',
    subtitle: 'Story & Craft',
    accent: '#f06a3b',
  },
  {
    id: 'projects',
    label: 'Projects',
    path: '/projects',
    subtitle: 'Selected Systems',
    accent: '#3157d5',
  },
  {
    id: 'playground',
    label: 'Playground',
    path: '/playground',
    subtitle: 'Terminal',
    accent: '#9f84cc',
  },
  {
    id: 'resume',
    label: 'Resume',
    path: '/resume',
    subtitle: 'Curriculum Vitae',
    accent: '#6f9966',
  },
];
