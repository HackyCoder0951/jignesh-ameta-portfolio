import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { Calendar, ArrowLeft } from "lucide-react";
import { getPostBySlug } from "@/lib/blog";
import MarkdownView from "@/components/MarkdownView";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <section className="py-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Post not found</h1>
          <p className="text-muted-foreground mb-8">
            This post may have been moved or removed.
          </p>
          <Link to="/blog" className="text-primary hover:underline">
            ← Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 relative overflow-hidden">
      <Helmet>
        <title>{post.title} | Jignesh Ameta</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={`https://hacky-coder.vercel.app/blog/${post.slug}`} />
      </Helmet>

      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="container mx-auto px-6 relative z-10 max-w-3xl">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>

        <span className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
          <Calendar className="h-3.5 w-3.5" />
          {post.date}
        </span>

        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{post.title}</h1>

        <div className="flex flex-wrap gap-2 mb-8">
          {post.tags.map((tag) => (
            <span key={tag} className="skill-badge text-xs">
              {tag}
            </span>
          ))}
        </div>

        <div className="glass-card-hover p-6 md:p-8">
          <MarkdownView content={post.content} />
        </div>
      </div>
    </section>
  );
};

export default BlogPost;
