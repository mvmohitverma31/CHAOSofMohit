import type { DestinationItem } from '../types/portfolio';

export const DESTINATIONS: readonly DestinationItem[] = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    subtitle: 'Launcher',
    accent: '#f1d56e',
  },
  {
    id: 'about',
    label: 'About',
    path: '/about',
    subtitle: 'Story & Craft',
    accent: '#f47b4b',
  },
  {
    id: 'projects',
    label: 'Projects',
    path: '/projects',
    subtitle: 'Selected Systems',
    accent: '#6c8cff',
  },
  {
    id: 'playground',
    label: 'Playground',
    path: '/playground',
    subtitle: 'Experiments & Lore',
    accent: '#c9b7e9',
  },
  {
    id: 'resume',
    label: 'Resume',
    path: '/resume',
    subtitle: 'Curriculum Vitae',
    accent: '#8fd19e',
  },
  {
    id: 'contact',
    label: 'Contact',
    path: '/contact',
    subtitle: 'Reach Out',
    accent: '#ff9e80',
  },
];
