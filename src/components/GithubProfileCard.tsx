import { Github, Users, BookOpen } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useGithubProfileQuery } from "@/hooks/useGithubQueries";

const GithubProfileCard = () => {
  const { data, isLoading, isError } = useGithubProfileQuery();

  if (isLoading) {
    return (
      <div className="glass-card-hover p-6 space-y-3">
        <Skeleton className="h-12 w-12 rounded-full" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-full" />
      </div>
    );
  }

  if (isError || !data) {
    return null;
  }

  return (
    <a
      href={data.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-card-hover p-6 flex flex-col gap-4"
    >
      <div className="flex items-center gap-3">
        <img src={data.avatar_url} alt={data.login} className="h-12 w-12 rounded-full border border-border/50" />
        <div>
          <p className="font-semibold text-foreground flex items-center gap-1">
            <Github className="h-4 w-4" />
            {data.name || data.login}
          </p>
          <p className="text-xs text-muted-foreground">@{data.login}</p>
        </div>
      </div>
      {data.bio && <p className="text-sm text-muted-foreground">{data.bio}</p>}
      <div className="flex gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <Users className="h-4 w-4" />
          {data.followers} followers
        </span>
        <span className="flex items-center gap-1">
          <BookOpen className="h-4 w-4" />
          {data.public_repos} repos
        </span>
      </div>
    </a>
  );
};

export default GithubProfileCard;
