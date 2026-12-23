import { Helmet } from "react-helmet-async";
import { FlaskConical } from "lucide-react";

const Research = () => {
  return (
    <>
      <Helmet>
        <title>Research | Jignesh Ameta</title>
        <meta
          name="description"
          content="Independent research interests of Jignesh Ameta in AI tooling, developer infrastructure, and systems engineering."
        />
        <link rel="canonical" href="https://hacky-coder.vercel.app/research" />
      </Helmet>

      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="eyebrow mb-3">Research</p>
            <h1 className="section-heading gradient-text">Research</h1>
            <p className="section-subheading mx-auto">
              Independent exploration alongside day-to-day engineering work — currently focused on
              AI coding agents, developer infrastructure, and systems/observability tooling.
            </p>
          </div>

          <div className="max-w-xl mx-auto glass-card-hover p-10 text-center">
            <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mx-auto mb-4">
              <FlaskConical className="h-6 w-6" />
            </div>
            <p className="text-foreground font-medium mb-2">Nothing published here yet.</p>
            <p className="text-sm text-muted-foreground">
              Write-ups and findings will be posted here as they're ready to share.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Research;
