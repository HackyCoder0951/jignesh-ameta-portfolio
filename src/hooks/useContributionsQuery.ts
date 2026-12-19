import { useQuery } from "@tanstack/react-query";

export interface ContributionDay {
  date: string;
  contributionCount: number;
}

export interface ContributionCalendar {
  totalContributions: number;
  weeks: { contributionDays: ContributionDay[] }[];
}

async function fetchContributions(): Promise<ContributionCalendar> {
  const response = await fetch("/api/github-contributions");
  if (!response.ok) {
    throw new Error(`Contribution graph endpoint responded with ${response.status}`);
  }
  return response.json() as Promise<ContributionCalendar>;
}

export function useContributionsQuery() {
  return useQuery({
    queryKey: ["github", "contributions"],
    queryFn: fetchContributions,
    staleTime: 1000 * 60 * 60,
    retry: false,
  });
}
