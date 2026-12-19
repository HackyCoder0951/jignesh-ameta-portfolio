import { useState } from "react";
import { Link } from "react-router-dom";
import { Folder, Github, Terminal, FileText, X } from "lucide-react";
import { projects } from "@/data/projects";
import { parseGithubUrl } from "@/lib/github";
import { useToast } from "@/hooks/use-toast";

type SidebarFilter = "all" | "open-source";

const ProjectsSection = () => {
  const [filter, setFilter] = useState<SidebarFilter>("all");
  const { toast } = useToast();

  const visibleProjects = projects.filter((project) =>
    filter === "open-source" ? parseGithubUrl(project.githubUrl) !== null : true
  );

  const copyCloneCommand = (githubUrl: string) => {
    const command = `git clone ${githubUrl}.git`;
    navigator.clipboard.writeText(command).then(
      () => toast({ title: "Copied to clipboard", description: command }),
      () => toast({ title: "Couldn't copy to clipboard", description: command, variant: "destructive" })
    );
  };

  return (
    <section id="projects" className="py-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-10">
          <h2 className="section-heading gradient-text">Featured Projects</h2>
          <p className="section-subheading mx-auto">
            A showcase of practical projects built through hands-on learning and real-world problem solving
          </p>
        </div>

        {/* Window chrome */}
        <div className="max-w-6xl mx-auto glass-card overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3 border-b border-border/50">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-destructive/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/70" />
            </div>
            <span className="text-sm text-muted-foreground font-mono">Home / Projects</span>
          </div>

          <div className="flex flex-col md:flex-row">
            {/* Sidebar — only real, working items */}
            <nav className="md:w-56 flex-shrink-0 border-b md:border-b-0 md:border-r border-border/50 p-3 flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
              <button
                onClick={() => setFilter("all")}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
                  filter === "all" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-secondary/50"
                }`}
              >
                <Folder className="h-4 w-4" />
                Projects
              </button>
              <button
                onClick={() => setFilter("open-source")}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
                  filter === "open-source" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-secondary/50"
                }`}
              >
                <Github className="h-4 w-4" />
                Open Source
              </button>
              <a
                href="https://github.com/HackyCoder0951"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm whitespace-nowrap text-muted-foreground hover:bg-secondary/50 transition-colors"
              >
                <Github className="h-4 w-4" />
                All on GitHub
              </a>
            </nav>

            {/* Folder grid */}
            <div className="flex-1 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleProjects.map((project) => {
                const repo = parseGithubUrl(project.githubUrl);
                return (
                  <div
                    key={project.title}
                    className="group relative glass-card-hover p-4 flex flex-col"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                        <project.icon className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                        {project.category}
                      </span>
                    </div>

                    <span className="text-xs text-muted-foreground mb-1">{project.date}</span>
                    <h3 className="text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-grow line-clamp-3">
                      {project.description}
                    </p>

                    {/* Quick actions — one click each, always visible on touch, hover-revealed on desktop */}
                    <div className="flex gap-2 pt-3 border-t border-border/40 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => copyCloneCommand(project.githubUrl)}
                        title="Copy git clone command"
                        className="flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5 rounded-lg bg-secondary/60 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors"
                      >
                        <Terminal className="h-3.5 w-3.5" />
                        Terminal
                      </button>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View on GitHub"
                        className="flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5 rounded-lg bg-secondary/60 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                      {repo && (
                        <Link
                          to={`/docs/${repo.repo}`}
                          title="Read project docs"
                          className="flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5 rounded-lg bg-secondary/60 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          Docs
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}

              {visibleProjects.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center py-12 text-muted-foreground">
                  <X className="h-8 w-8 mb-3" />
                  No projects match this filter.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
