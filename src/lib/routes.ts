import type { RouteMatch } from '../types/portfolio';

export function normalizePathname(rawPath: string): string {
  if (!rawPath || rawPath === '/') {
    return '/';
  }
  const withoutHash = rawPath.split('#')[0] ?? '/';
  const withoutQuery = withoutHash.split('?')[0] ?? '/';
  const trimmed = withoutQuery.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function matchRoute(rawPathname: string): RouteMatch {
  const pathname = normalizePathname(rawPathname);

  switch (pathname) {
    case '/':
      return { kind: 'home', path: '/', activeDestination: 'home' };
    case '/about':
      return { kind: 'about', path: '/about', activeDestination: 'about' };
    case '/projects':
      return { kind: 'projects', path: '/projects', activeDestination: 'projects' };
    case '/playground':
      return { kind: 'playground', path: '/playground', activeDestination: 'playground' };
    case '/resume':
      return { kind: 'resume', path: '/resume', activeDestination: 'resume' };
    case '/contact':
      return { kind: 'contact', path: '/contact', activeDestination: 'contact' };
    default: {
      if (pathname.startsWith('/projects/')) {
        const rest = pathname.slice('/projects/'.length);
        if (rest.length > 0 && !rest.includes('/')) {
          try {
            const decoded = decodeURIComponent(rest);
            if (
              decoded.length > 0 &&
              !decoded.includes('/') &&
              !decoded.includes('\\') &&
              !decoded.includes('..')
            ) {
              return {
                kind: 'project-detail',
                path: `/projects/${rest}`,
                slug: decoded,
                activeDestination: 'projects',
              };
            }
          } catch {
            return { kind: 'not-found', path: pathname, activeDestination: null };
          }
        }
      }
      return { kind: 'not-found', path: pathname, activeDestination: null };
    }
  }
}

export function isSafeInternalPath(to: string): boolean {
  return to.startsWith('/') && !to.startsWith('//') && !to.includes('\\');
}
