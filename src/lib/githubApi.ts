const GITHUB_USERNAME = "HackyCoder0951";
const API_BASE = "https://api.github.com";

export interface GithubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  followers: number;
  public_repos: number;
  html_url: string;
}

export interface GithubRepo {
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
}

export interface GithubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload: {
    commits?: { message: string }[];
    action?: string;
  };
}

async function githubFetch<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!response.ok) {
    throw new Error(`GitHub API request failed: ${response.status} ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}

export function fetchGithubProfile(): Promise<GithubProfile> {
  return githubFetch<GithubProfile>(`/users/${GITHUB_USERNAME}`);
}

export function fetchGithubRepos(): Promise<GithubRepo[]> {
  return githubFetch<GithubRepo[]>(`/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`);
}

export function fetchGithubEvents(): Promise<GithubEvent[]> {
  return githubFetch<GithubEvent[]>(`/users/${GITHUB_USERNAME}/events/public?per_page=30`);
}

export { GITHUB_USERNAME };
