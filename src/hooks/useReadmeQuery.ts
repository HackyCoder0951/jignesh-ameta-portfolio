import { useQuery } from "@tanstack/react-query";

const BRANCHES = ["main", "master"];

async function fetchReadme(owner: string, repo: string): Promise<string> {
  for (const branch of BRANCHES) {
    const url = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/README.md`;
    try {
      const response = await fetch(url);
      if (response.ok) {
        return response.text();
      }
    } catch {
      // network error on this branch attempt — fall through and try the next one
    }
  }

  throw new Error(
    `No README.md found on main or master for ${owner}/${repo} (repo may be private, renamed, or missing a README).`
  );
}

export function useReadmeQuery(owner: string, repo: string) {
  return useQuery({
    queryKey: ["readme", owner, repo],
    queryFn: () => fetchReadme(owner, repo),
    staleTime: 1000 * 60 * 60, // 1 hour
    retry: false,
  });
}
