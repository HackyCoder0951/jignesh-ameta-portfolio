import { useContributionsQuery } from "@/hooks/useContributionsQuery";

function intensityClass(count: number): string {
  if (count === 0) return "bg-secondary/50";
  if (count < 3) return "bg-primary/30";
  if (count < 6) return "bg-primary/55";
  if (count < 10) return "bg-primary/80";
  return "bg-primary";
}

const GithubContributionGraph = () => {
  const { data, isLoading, isError } = useContributionsQuery();

  // Graceful empty state — expected locally (no /api routes outside Vercel) and if GITHUB_TOKEN isn't configured yet.
  if (isLoading || isError || !data) {
    return null;
  }

  return (
    <div className="glass-card-hover p-6 overflow-x-auto">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        {data.totalContributions} contributions in the last year
      </h3>
      <div className="flex gap-1">
        {data.weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {week.contributionDays.map((day) => (
              <div
                key={day.date}
                title={`${day.contributionCount} contributions on ${day.date}`}
                className={`h-2.5 w-2.5 rounded-sm ${intensityClass(day.contributionCount)}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GithubContributionGraph;
