export interface GitHubRepo {
  readonly name: string;
  readonly description: string | null;
  readonly htmlUrl: string;
}

export interface GitHubRepoFetchOutcome {
  readonly repos: readonly GitHubRepo[];
  readonly source: 'live' | 'cache' | 'stale-fallback';
  readonly notice?: string;
}

const GITHUB_REPOS_ENDPOINT =
  'https://api.github.com/users/mvmohitverma31/repos?type=owner&sort=updated&per_page=100';
const LOCAL_CACHE_KEY = 'oc_github_repos_v2';
const CACHE_TTL_MS = 30 * 60 * 1000;

/**
 * Verified public repositories owned by mvmohitverma31, used only as a
 * graceful fallback when GitHub's unauthenticated REST API returns 403 rate-limit.
 */
const VERIFIED_PUBLIC_FALLBACK: readonly GitHubRepo[] = [
  {
    name: 'CHAOSofMohit',
    description: 'Organized Chaos — interactive personal portfolio & engineering workspace.',
    htmlUrl: 'https://github.com/mvmohitverma31/CHAOSofMohit',
  },
  {
    name: 'MOODMATE',
    description:
      'MoodMate : An AI-powered emotional companion that understands, tracks, and visualizes human emotions in real-time using LLMs and Machine Learning.',
    htmlUrl: 'https://github.com/mvmohitverma31/MOODMATE',
  },
  {
    name: 'ASD-Detection',
    description:
      'Hybrid Machine Learning & Fuzzy Logic ASD Risk Screening proof-of-concept.',
    htmlUrl: 'https://github.com/mvmohitverma31/ASD-Detection',
  },
  {
    name: 'Amigo-',
    description: 'Offline-first adaptive personal scheduler built with React, TypeScript & Dexie.',
    htmlUrl: 'https://github.com/mvmohitverma31/Amigo-',
  },
  {
    name: 'Smart-PDF-Transformer',
    description:
      'Document intelligence workspace for extraction, translation, speech synthesis, and export.',
    htmlUrl: 'https://github.com/mvmohitverma31/Smart-PDF-Transformer',
  },
];

interface CachedPayload {
  readonly savedAt: number;
  readonly repos: readonly GitHubRepo[];
}

let memoryCache: CachedPayload | null = null;
let inFlightRequest: Promise<GitHubRepoFetchOutcome> | null = null;

function isValidRepoRecord(value: unknown): value is {
  name: string;
  description: string | null;
  html_url: string;
  private?: boolean;
} {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate['name'] === 'string' &&
    typeof candidate['html_url'] === 'string' &&
    candidate['html_url'].startsWith('https://github.com/') &&
    candidate['private'] !== true &&
    (candidate['description'] === null || typeof candidate['description'] === 'string')
  );
}

function readLocalCache(): CachedPayload | null {
  try {
    const raw = window.localStorage.getItem(LOCAL_CACHE_KEY);
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return null;
    }
    const obj = parsed as Record<string, unknown>;
    if (typeof obj['savedAt'] !== 'number' || !Array.isArray(obj['repos'])) {
      return null;
    }
    const valid = obj['repos'].filter(
      (item): item is GitHubRepo =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as Record<string, unknown>)['name'] === 'string' &&
        typeof (item as Record<string, unknown>)['htmlUrl'] === 'string' &&
        String((item as Record<string, unknown>)['htmlUrl']).startsWith('https://github.com/'),
    );
    return valid.length > 0 ? { savedAt: obj['savedAt'], repos: valid } : null;
  } catch {
    return null;
  }
}

function writeLocalCache(payload: CachedPayload): void {
  try {
    window.localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or privacy-mode restrictions
  }
}

export async function fetchOwnedPublicRepos(): Promise<GitHubRepoFetchOutcome> {
  const now = Date.now();

  if (memoryCache && now - memoryCache.savedAt < CACHE_TTL_MS) {
    return { repos: memoryCache.repos, source: 'cache' };
  }

  const stored = readLocalCache();
  if (stored && now - stored.savedAt < CACHE_TTL_MS) {
    memoryCache = stored;
    return { repos: stored.repos, source: 'cache' };
  }

  if (inFlightRequest) {
    return inFlightRequest;
  }

  inFlightRequest = (async (): Promise<GitHubRepoFetchOutcome> => {
    try {
      const response = await fetch(GITHUB_REPOS_ENDPOINT, {
        headers: { Accept: 'application/vnd.github+json' },
      });

      if (!response.ok) {
        throw new Error(`GitHub API returned ${response.status}`);
      }

      const payload: unknown = await response.json();
      if (!Array.isArray(payload)) {
        throw new Error('Unexpected GitHub API response format');
      }

      const repos: GitHubRepo[] = payload.filter(isValidRepoRecord).map((item) => ({
        name: item.name,
        description: item.description,
        htmlUrl: item.html_url,
      }));

      const nextCache: CachedPayload = { savedAt: Date.now(), repos };
      memoryCache = nextCache;
      writeLocalCache(nextCache);
      return { repos, source: 'live' };
    } catch (error) {
      const stale = stored ?? memoryCache;
      const reason = error instanceof Error ? error.message : 'Network error';
      if (stale && stale.repos.length > 0) {
        return {
          repos: stale.repos,
          source: 'stale-fallback',
          notice: `Using cached repository list (${reason}).`,
        };
      }
      return {
        repos: VERIFIED_PUBLIC_FALLBACK,
        source: 'stale-fallback',
        notice: `GitHub API unavailable (${reason}); showing verified public repository snapshot.`,
      };
    } finally {
      inFlightRequest = null;
    }
  })();

  return inFlightRequest;
}

export type RepoLookupResult =
  | { readonly kind: 'match'; readonly repo: GitHubRepo }
  | { readonly kind: 'ambiguous'; readonly matches: readonly GitHubRepo[] }
  | { readonly kind: 'none' };

export function resolveRepoByName(
  repos: readonly GitHubRepo[],
  rawQuery: string,
): RepoLookupResult {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return { kind: 'none' };
  }

  const exact = repos.find((repo) => repo.name.toLowerCase() === query);
  if (exact) {
    return { kind: 'match', repo: exact };
  }

  const partialMatches = repos.filter((repo) => repo.name.toLowerCase().includes(query));
  if (partialMatches.length === 1 && partialMatches[0]) {
    return { kind: 'match', repo: partialMatches[0] };
  }
  if (partialMatches.length > 1) {
    return { kind: 'ambiguous', matches: partialMatches };
  }

  return { kind: 'none' };
}
