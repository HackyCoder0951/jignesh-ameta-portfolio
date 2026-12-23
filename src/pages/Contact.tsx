import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!FORMSPREE_ID) return;

    setIsSubmitting(true);
    const form = e.currentTarget;
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        toast({ title: "Message sent", description: "Thanks for reaching out — I'll reply soon." });
        form.reset();
      } else {
        toast({ title: "Couldn't send message", description: "Please try again or email me directly.", variant: "destructive" });
      }
    } catch {
      toast({ title: "Couldn't send message", description: "Please try again or email me directly.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact | Jignesh Ameta</title>
        <meta
          name="description"
          content="Get in touch with Jignesh Ameta — email, GitHub, LinkedIn, and a contact form."
        />
        <link rel="canonical" href="https://hacky-coder.vercel.app/contact" />
      </Helmet>

      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="eyebrow mb-3">Contact</p>
            <h1 className="section-heading gradient-text">Let's work together</h1>
            <p className="section-subheading mx-auto">
              Have a project or opportunity in mind? I'm open to collaborating.
            </p>
          </div>

          <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6">
            {/* Direct links */}
            <div className="glass-card-hover p-6 flex flex-col gap-4">
              <h2 className="text-lg font-semibold text-foreground">Direct links</h2>
              <a
                href="mailto:jignesh.vision.17@gmail.com"
                className="flex items-center gap-3 text-sm text-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" />
                jignesh.vision.17@gmail.com
              </a>
              <a
                href="https://github.com/HackyCoder0951"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-foreground hover:text-primary transition-colors"
              >
                <Github className="h-4 w-4" />
                github.com/HackyCoder0951
              </a>
              <a
                href="https://www.linkedin.com/in/jignesh-ameta-621772134/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-foreground hover:text-primary transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                linkedin.com/in/jignesh-ameta-621772134
              </a>
            </div>

            {/* Contact form */}
            <div className="glass-card-hover p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Send a message</h2>
              {FORMSPREE_ID ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    required
                    className="px-3 py-2 rounded-md border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your email"
                    required
                    className="px-3 py-2 rounded-md border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
                  />
                  <textarea
                    name="message"
                    placeholder="Your message"
                    required
                    rows={4}
                    className="px-3 py-2 rounded-md border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 resize-none"
                  />
                  <Button type="submit" variant="default" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Send message"}
                    <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              ) : (
                <p className="text-sm text-muted-foreground">
                  The contact form isn't configured yet — reach out by email or the links instead.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
