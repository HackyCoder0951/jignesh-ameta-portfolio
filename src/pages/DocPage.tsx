import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Github, AlertTriangle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { projects } from "@/data/projects";
import { parseGithubUrl } from "@/lib/github";
import { useReadmeQuery } from "@/hooks/useReadmeQuery";
import MarkdownView from "@/components/MarkdownView";

const DocPage = () => {
  const { repo } = useParams<{ repo: string }>();

  const match = projects
    .map((project) => ({ project, ref: parseGithubUrl(project.githubUrl) }))
    .find((entry) => entry.ref?.repo === repo);

  const { data, isLoading, isError, error } = useReadmeQuery(
    match?.ref?.owner ?? "",
    match?.ref?.repo ?? ""
  );

  if (!match || !match.ref) {
    return (
      <section className="py-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Doc not found</h1>
          <Link to="/blog" className="text-primary hover:underline">
            ← Back to Docs
          </Link>
        </div>
      </section>
    );
  }

  const { project, ref } = match;

  return (
    <section className="py-16 relative overflow-hidden">
      <Helmet>
        <title>{project.title} Docs | Jignesh Ameta</title>
        <meta name="description" content={`README documentation for ${project.title}, fetched live from GitHub.`} />
        <link rel="canonical" href={`https://hacky-coder.vercel.app/docs/${ref.repo}`} />
      </Helmet>

      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="container mx-auto px-6 relative z-10 max-w-3xl">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Docs
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold text-foreground">{project.title}</h1>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            <Github className="h-4 w-4" />
            View on GitHub
          </a>
        </div>

        <div className="glass-card-hover p-6 md:p-8">
          {isLoading && (
            <div className="space-y-3">
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-full" />
            </div>
          )}

          {isError && (
            <div className="text-center py-8">
              <AlertTriangle className="h-8 w-8 text-destructive mx-auto mb-4" />
              <p className="text-foreground font-medium mb-2">Couldn't load this README</p>
              <p className="text-muted-foreground text-sm mb-6">
                {error instanceof Error ? error.message : "The repository may be private or missing a README."}
              </p>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:underline"
              >
                <Github className="h-4 w-4" />
                View on GitHub instead
              </a>
            </div>
          )}

          {data && <MarkdownView content={data} />}
        </div>
      </div>
    </section>
  );
};

export default DocPage;
