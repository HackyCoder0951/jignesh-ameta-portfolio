import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import { projects, Project } from "@/data/projects";
import { parseGithubUrl, GithubRepoRef } from "@/lib/github";

interface DocProject {
  project: Project;
  ref: GithubRepoRef;
}

const Docs = () => {
  const docProjects: DocProject[] = [];
  for (const project of projects) {
    const ref = parseGithubUrl(project.githubUrl);
    if (ref) docProjects.push({ project, ref });
  }

  return (
    <section className="py-16 relative overflow-hidden">
      <Helmet>
        <title>Project Docs | Jignesh Ameta</title>
        <meta
          name="description"
          content="Project documentation for Jignesh Ameta's repositories, rendered live from each project's GitHub README."
        />
        <link rel="canonical" href="https://hacky-coder.vercel.app/docs" />
      </Helmet>

      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h1 className="section-heading gradient-text">Project Documentation</h1>
          <p className="section-subheading mx-auto">
            README documentation for each project, fetched live from GitHub.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {docProjects.map(({ project, ref }) => (
            <Link
              key={ref.repo}
              to={`/docs/${ref.repo}`}
              className="glass-card-hover p-6 flex flex-col"
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-4">
                <FileText className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-semibold text-foreground mb-2">{project.title}</h2>
              <p className="text-xs text-muted-foreground">
                {ref.owner}/{ref.repo}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Docs;
