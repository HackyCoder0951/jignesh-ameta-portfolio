import { useQuery } from "@tanstack/react-query";
import { fetchGithubProfile, fetchGithubRepos, fetchGithubEvents } from "@/lib/githubApi";

const STALE_TIME = 1000 * 60 * 60; // 1 hour, same as useReadmeQuery

export function useGithubProfileQuery() {
  return useQuery({
    queryKey: ["github", "profile"],
    queryFn: fetchGithubProfile,
    staleTime: STALE_TIME,
    retry: false,
  });
}

export function useGithubReposQuery() {
  return useQuery({
    queryKey: ["github", "repos"],
    queryFn: fetchGithubRepos,
    staleTime: STALE_TIME,
    retry: false,
  });
}

export function useGithubEventsQuery() {
  return useQuery({
    queryKey: ["github", "events"],
    queryFn: fetchGithubEvents,
    staleTime: STALE_TIME,
    retry: false,
  });
}
