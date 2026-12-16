export interface GithubRepoRef {
  owner: string;
  repo: string;
}

export function parseGithubUrl(url: string): GithubRepoRef | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== "github.com") return null;

    const [owner, repo] = parsed.pathname.split("/").filter(Boolean);
    if (!owner || !repo) return null;

    return { owner, repo: repo.replace(/\.git$/, "") };
  } catch {
    return null;
  }
}
