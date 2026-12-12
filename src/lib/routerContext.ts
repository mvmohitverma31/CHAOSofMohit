import { createContext, useContext } from 'react';
import type { RouteMatch } from '../types/portfolio';

export interface RouterContextValue {
  readonly pathname: string;
  readonly route: RouteMatch;
  readonly navigate: (to: string, options?: { replace?: boolean }) => void;
}

export const RouterContext = createContext<RouterContextValue | null>(null);

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider.');
  }
  return ctx;
}
