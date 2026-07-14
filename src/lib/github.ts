// Build-time fetch of curated public repo metadata. Runs during `astro build`.
// Falls back to static metadata in projects.ts if the API is unreachable or
// rate-limited, so the build NEVER fails on network. Uses the unauthenticated
// public REST API by default; add a READ-ONLY GITHUB_TOKEN only if you hit the
// rate limit — never a token that can read private repos.

import { profile } from '@data/profile';
import { featuredRepos, type FeaturedRepo } from '@data/projects';

export interface RepoCard {
  slug: string;
  name: string;
  description: string;
  language: string;
  stars: number;
  url: string;
  homepage: string | null;
  topics: string[];
}

interface GitHubRepoResponse {
  name?: string;
  description?: string | null;
  language?: string | null;
  stargazers_count?: number;
  html_url?: string;
  homepage?: string | null;
  topics?: string[];
}

function fallbackCard(repo: FeaturedRepo): RepoCard {
  return {
    slug: repo.slug,
    name: repo.slug,
    description: repo.fallback.description,
    language: repo.fallback.language,
    stars: 0,
    url: `https://github.com/${profile.githubHandle}/${repo.slug}`,
    homepage: null,
    topics: [],
  };
}

async function fetchRepo(repo: FeaturedRepo): Promise<RepoCard> {
  const url = `https://api.github.com/repos/${profile.githubHandle}/${repo.slug}`;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'avinash-portfolio-build',
  };
  const token = import.meta.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(url, { headers });
    if (!res.ok) return fallbackCard(repo);
    const data = (await res.json()) as GitHubRepoResponse;
    return {
      slug: repo.slug,
      name: data.name || repo.slug,
      description: data.description || repo.fallback.description,
      language: data.language || repo.fallback.language,
      stars: data.stargazers_count ?? 0,
      url: data.html_url || `https://github.com/${profile.githubHandle}/${repo.slug}`,
      homepage: data.homepage || null,
      topics: Array.isArray(data.topics) ? data.topics.slice(0, 4) : [],
    };
  } catch {
    return fallbackCard(repo);
  }
}

/** Returns metadata for every curated repo, in configured order. */
export async function getFeaturedRepos(): Promise<RepoCard[]> {
  return Promise.all(featuredRepos.map(fetchRepo));
}
