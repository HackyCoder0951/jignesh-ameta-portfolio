import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Calendar, FileText } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { projects, Project } from "@/data/projects";
import { parseGithubUrl, GithubRepoRef } from "@/lib/github";

interface DocProject {
  project: Project;
  ref: GithubRepoRef;
}

const Blog = () => {
  const posts = getAllPosts();

  const docProjects: DocProject[] = [];
  for (const project of projects) {
    const ref = parseGithubUrl(project.githubUrl);
    if (ref) docProjects.push({ project, ref });
  }

  return (
    <>
      <Helmet>
        <title>Blog | Jignesh Ameta</title>
        <meta
          name="description"
          content="Technical blog by Jignesh Ameta covering Linux, DevOps, observability, and full stack engineering, plus live project documentation pulled from GitHub."
        />
        <link rel="canonical" href="https://hacky-coder.vercel.app/blog" />
      </Helmet>

      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h1 className="section-heading gradient-text">Blog</h1>
            <p className="section-subheading mx-auto">
              Notes on Linux, DevOps, observability, and building things end-to-end.
            </p>
          </div>

          {posts.length === 0 ? (
            <p className="text-center text-muted-foreground">No posts yet — check back soon.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {posts.map((post) => (
                <Link key={post.slug} to={`/blog/${post.slug}`} className="glass-card-hover p-6 flex flex-col">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                  <h2 className="text-xl font-semibold text-foreground mb-3">{post.title}</h2>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="skill-badge text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="eyebrow mb-3">Project Documentation</p>
            <h2 className="section-heading gradient-text">Docs</h2>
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
                <h3 className="text-lg font-semibold text-foreground mb-2">{project.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {ref.owner}/{ref.repo}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
