import type { VercelRequest, VercelResponse } from "@vercel/node";

const GITHUB_USERNAME = "HackyCoder0951";

const QUERY = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    res.status(503).json({ error: "GITHUB_TOKEN is not configured on the server." });
    return;
  }

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: QUERY, variables: { login: GITHUB_USERNAME } }),
    });

    if (!response.ok) {
      res.status(502).json({ error: `GitHub GraphQL API responded with ${response.status}` });
      return;
    }

    const json = await response.json();
    const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;

    if (!calendar) {
      res.status(502).json({ error: "Unexpected response shape from GitHub GraphQL API." });
      return;
    }

    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate");
    res.status(200).json(calendar);
  } catch {
    res.status(500).json({ error: "Failed to fetch contribution data." });
  }
}
