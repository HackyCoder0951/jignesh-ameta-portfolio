import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Mail, ArrowRight, Award, User } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import SkillsRadarChart from "@/components/SkillsRadarChart";
import GithubProfileCard from "@/components/GithubProfileCard";
import GithubLanguagesChart from "@/components/GithubLanguagesChart";
import GithubActivityFeed from "@/components/GithubActivityFeed";
import GithubContributionGraph from "@/components/GithubContributionGraph";
import { projects } from "@/data/projects";
import { getAllPosts } from "@/lib/blog";
import { headlineCert, courseraCerts } from "@/components/CertificationsSection";

const Home = () => {
  const featuredProjects = projects.slice(0, 3);
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <>
      <Helmet>
        <title>Jignesh Ameta | IT Infra Engineer & AI Researcher</title>
        <meta
          name="description"
          content="Portfolio of Jignesh Ameta - IT Infra Engineer & AI Researcher, and Python/SQL Developer from India. Expertise in system administration, backend development, and cloud infrastructure."
        />
        <meta name="keywords" content="Jignesh Ameta, IT Infra Engineer, AI Researcher, Python Developer, SQL, Linux, DevOps, IT Infrastructure" />
        <meta property="og:title" content="Jignesh Ameta | IT Infra Engineer & AI Researcher" />
        <meta property="og:description" content="Portfolio of Jignesh Ameta - IT Infra Engineer and AI Researcher from India." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://hacky-coder.vercel.app/" />
      </Helmet>

      <HeroSection />

      <section className="py-10 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 space-y-10">
          {/* About / Skills / Certifications teaser row */}
          <div className="grid md:grid-cols-3 gap-6">
            <Link to="/roles" className="glass-card-hover p-6 flex flex-col">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-fit mb-3">
                <User className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">About Me</h3>
              <p className="text-sm text-muted-foreground flex-grow">
                RHCSA-certified engineer working across Linux, Docker, CI/CD, and observability, with
                full-stack chops in React, Next.js, NestJS, and Python.
              </p>
              <span className="text-xs text-primary mt-4 flex items-center gap-1">
                View role profiles <ArrowRight className="h-3 w-3" />
              </span>
            </Link>

            <div>
              <SkillsRadarChart />
              <Link to="/skills" className="text-xs text-primary mt-2 flex items-center gap-1 justify-center">
                View all skills <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <Link to="/certifications" className="glass-card-hover p-6 flex flex-col">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-fit mb-3">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Certifications</h3>
              <p className="text-sm text-muted-foreground mb-2">{headlineCert.title}</p>
              <p className="text-xs text-muted-foreground flex-grow">
                Plus {courseraCerts.length} Coursera certifications across AWS, ITIL, and IT support.
              </p>
              <span className="text-xs text-primary mt-4 flex items-center gap-1">
                View all certifications <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          </div>

          {/* Featured Projects */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Featured Projects</h2>
              <Link to="/projects" className="text-sm text-primary flex items-center gap-1">
                View All Projects <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredProjects.map((project) => (
                <Link key={project.title} to="/projects" className="glass-card-hover p-5 flex flex-col">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-fit mb-3">
                    <project.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">{project.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{project.description}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Latest from Blog */}
          {latestPosts.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Latest from the Blog</h2>
                <Link to="/blog" className="text-sm text-primary flex items-center gap-1">
                  View All Posts <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {latestPosts.map((post) => (
                  <Link key={post.slug} to={`/blog/${post.slug}`} className="glass-card-hover p-5 flex flex-col">
                    <span className="text-xs text-muted-foreground mb-2">{post.date}</span>
                    <h3 className="text-base font-semibold text-foreground mb-2">{post.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">{post.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* GitHub Activity */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">GitHub Activity</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <GithubProfileCard />
              <GithubLanguagesChart />
              <GithubActivityFeed />
            </div>
            <GithubContributionGraph />
          </div>

          {/* Contact CTA */}
          <a
            href="mailto:jignesh.vision.17@gmail.com"
            className="glass-card-hover p-6 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Let's work together</h3>
                <p className="text-sm text-muted-foreground">
                  Have a project or opportunity in mind? I'm open to collaborating.
                </p>
              </div>
            </div>
            <span className="text-sm text-primary flex items-center gap-1 flex-shrink-0">
              Get in Touch <ArrowRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </section>
    </>
  );
};

export default Home;
