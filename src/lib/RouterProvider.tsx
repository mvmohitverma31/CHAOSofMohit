import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { RouterContext } from './routerContext';
import { isSafeInternalPath, matchRoute, normalizePathname } from './routes';

interface RouterProviderProps {
  readonly children: ReactNode;
}

export function RouterProvider({ children }: RouterProviderProps) {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePathname(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    if (!isSafeInternalPath(to)) {
      return;
    }
    const nextPath = normalizePathname(to);
    const currentPath = normalizePathname(window.location.pathname);
    if (nextPath === currentPath) {
      return;
    }
    if (options?.replace) {
      window.history.replaceState(null, '', nextPath);
    } else {
      window.history.pushState(null, '', nextPath);
    }
    setPathname(nextPath);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  const route = useMemo(() => matchRoute(pathname), [pathname]);

  useEffect(() => {
    const labelMap: Record<typeof route.kind, string> = {
      home: 'Mohit Verma — Organized Chaos',
      about: 'About — Mohit Verma',
      projects: 'Projects — Mohit Verma',
      'project-detail': 'Case Study — Mohit Verma',
      playground: 'Playground — Mohit Verma',
      resume: 'Resume — Mohit Verma',
      contact: 'Contact — Mohit Verma',
      'not-found': '404 — Mohit Verma',
    };
    if (route.kind !== 'project-detail') {
      document.title = labelMap[route.kind];
    }
  }, [route]);

  const value = useMemo(
    () => ({ pathname, route, navigate }),
    [pathname, route, navigate],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}
