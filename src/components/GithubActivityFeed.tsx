import { GitCommit, GitPullRequest, Star, GitBranch, Activity } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useGithubEventsQuery } from "@/hooks/useGithubQueries";
import { timeAgo } from "@/lib/time";
import type { GithubEvent } from "@/lib/githubApi";

function describeEvent(event: GithubEvent): { icon: typeof GitCommit; text: string } | null {
  const repo = event.repo.name;
  switch (event.type) {
    case "PushEvent": {
      const count = event.payload.commits?.length ?? 1;
      return { icon: GitCommit, text: `Pushed ${count} commit${count > 1 ? "s" : ""} to ${repo}` };
    }
    case "PullRequestEvent":
      return { icon: GitPullRequest, text: `${event.payload.action ?? "Updated"} a pull request in ${repo}` };
    case "WatchEvent":
      return { icon: Star, text: `Starred ${repo}` };
    case "CreateEvent":
      return { icon: GitBranch, text: `Created ${repo}` };
    default:
      return null;
  }
}

const GithubActivityFeed = () => {
  const { data: events, isLoading, isError } = useGithubEventsQuery();

  if (isLoading) {
    return (
      <div className="glass-card-hover p-6 space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-full" />
      </div>
    );
  }

  if (isError || !events) {
    return null;
  }

  const items = events
    .map((event) => ({ event, described: describeEvent(event) }))
    .filter((entry) => entry.described !== null)
    .slice(0, 6);

  if (items.length === 0) return null;

  return (
    <div className="glass-card-hover p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <Activity className="h-5 w-5 text-primary" />
        Recent GitHub Activity
      </h3>
      <ul className="space-y-3">
        {items.map(({ event, described }) => {
          const Icon = described!.icon;
          return (
            <li key={event.id} className="flex items-start gap-3 text-sm">
              <Icon className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-foreground">{described!.text}</p>
                <p className="text-xs text-muted-foreground">{timeAgo(event.created_at)}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default GithubActivityFeed;
