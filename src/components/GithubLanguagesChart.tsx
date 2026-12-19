import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import { useGithubReposQuery } from "@/hooks/useGithubQueries";

const COLORS = [
  "hsl(174 72% 56%)",
  "hsl(199 89% 48%)",
  "hsl(262 83% 58%)",
  "hsl(38 92% 60%)",
  "hsl(340 75% 60%)",
  "hsl(142 71% 50%)",
];

const GithubLanguagesChart = () => {
  const { data: repos, isLoading, isError } = useGithubReposQuery();

  if (isLoading) {
    return (
      <div className="glass-card-hover p-6">
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (isError || !repos) {
    return null;
  }

  const counts: Record<string, number> = {};
  for (const repo of repos) {
    if (repo.fork || !repo.language) continue;
    counts[repo.language] = (counts[repo.language] ?? 0) + 1;
  }

  const data = Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  if (data.length === 0) return null;

  return (
    <div className="glass-card-hover p-6">
      <h3 className="text-lg font-semibold text-foreground mb-2 text-center">Top Languages</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "0.5rem",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap gap-2 justify-center mt-2">
        {data.map((entry, index) => (
          <span key={entry.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
            {entry.name}
          </span>
        ))}
      </div>
    </div>
  );
};

export default GithubLanguagesChart;
