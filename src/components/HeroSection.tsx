import { Button } from "@/components/ui/button";
import { ArrowDown, Download, Server, Shield, Cloud, Network, HardDrive, Activity } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import { getRealStats } from "@/lib/stats";

const roles = [
  "DevOps & Cloud Engineer",
  "RHCSA Certified",
  "Full Stack Developer",
  "System Administrator",
  "Linux Enthusiast",
  "IT Infra Engineer",
];

const satelliteIcons = [
  { Icon: Shield, label: "Security", position: "top-0 left-1/2 -translate-x-1/2" },
  { Icon: Network, label: "Networking", position: "top-1/4 right-0 translate-x-1/4" },
  { Icon: Cloud, label: "Cloud", position: "bottom-1/4 right-0 translate-x-1/4" },
  { Icon: HardDrive, label: "Virtualization", position: "bottom-0 left-1/2 -translate-x-1/2" },
  { Icon: Activity, label: "Monitoring", position: "bottom-1/4 left-0 -translate-x-1/4" },
  { Icon: Server, label: "Servers", position: "top-1/4 left-0 -translate-x-1/4" },
];

const HeroSection = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();
  const stats = getRealStats();

  useEffect(() => {
    const role = roles[currentRole];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < role.length) {
          setDisplayText(role.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentRole((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-24">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/40 to-background" />

      {/* Animated Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-glow delay-1000" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left: Text content */}
          <div className="space-y-8 text-center lg:text-left">
            <p className="animate-fade-up text-muted-foreground text-lg font-medium tracking-wide uppercase">
              Welcome to my portfolio
            </p>

            <h1 className="animate-fade-up-delay-1 text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="block text-foreground">Hi, I'm</span>
              <span className="gradient-text text-glow block mt-3">Jignesh Ameta</span>
            </h1>

            <div className="animate-fade-up-delay-2 h-12 flex items-center justify-center lg:justify-start">
              <span className="font-mono text-xl md:text-2xl text-primary">
                {displayText}
                <span className="inline-block w-0.5 h-6 bg-primary ml-1 animate-pulse" />
              </span>
            </div>

            <p className="animate-fade-up-delay-3 text-muted-foreground text-lg leading-relaxed">
              RHCSA-certified engineer working across Linux, Docker, CI/CD, and observability (Prometheus, Grafana,
              Loki, Tempo), with full-stack chops in React, Next.js, NestJS, and Python. Comfortable owning a
              system end-to-end — from provisioning and networking to the application running on it.
            </p>

            {/* Stats Row — real, derivable numbers only */}
            <div className="animate-fade-up-delay-3 flex flex-wrap gap-4 justify-center lg:justify-start">
              <div className="glass-card-hover px-4 py-3 flex items-center gap-2">
                <span className="text-2xl font-bold text-primary">{stats.projectCount}+</span>
                <span className="text-xs text-muted-foreground">Projects</span>
              </div>
              <div className="glass-card-hover px-4 py-3 flex items-center gap-2">
                <span className="text-2xl font-bold text-primary">{stats.yearsActive}+</span>
                <span className="text-xs text-muted-foreground">Years Active</span>
              </div>
              <div className="glass-card-hover px-4 py-3 flex items-center gap-2">
                <span className="text-2xl font-bold text-primary">{stats.certificationCount}</span>
                <span className="text-xs text-muted-foreground">Certifications</span>
              </div>
              <div className="glass-card-hover px-4 py-3 flex items-center gap-2">
                <span className="text-sm font-bold text-primary">RHCSA</span>
                <span className="text-xs text-muted-foreground">Certified</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="animate-fade-up-delay-4 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button variant="heroOutline" size="xl" onClick={() => navigate("/projects")}>
                My Projects
                <ArrowDown className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a
                  href="https://drive.google.com/file/d/1gVngjgxjZ2JIHL0zKHWQ2qP0-9YRcjiO/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Developer Profile
                </a>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a
                  href="https://drive.google.com/file/d/1eBeZuDvmoXyn4KKEUdH9VQ4_tlpMYSCC/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Infra Profile
                </a>
              </Button>
            </div>
          </div>

          {/* Right: Radial infra illustration */}
          <div className="relative hidden lg:flex items-center justify-center h-[420px] animate-fade-up-delay-2">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 400 400"
              fill="none"
              aria-hidden="true"
            >
              {satelliteIcons.map((_, i) => {
                const angle = (i / satelliteIcons.length) * 2 * Math.PI - Math.PI / 2;
                const x = 200 + Math.cos(angle) * 150;
                const y = 200 + Math.sin(angle) * 150;
                return (
                  <line
                    key={i}
                    x1="200"
                    y1="200"
                    x2={x}
                    y2={y}
                    stroke="hsl(var(--primary))"
                    strokeOpacity="0.25"
                    strokeWidth="1.5"
                  />
                );
              })}
            </svg>

            {/* Center node */}
            <div className="relative z-10 p-6 rounded-2xl bg-primary/15 border border-primary/30 text-primary shadow-lg">
              <Server className="h-10 w-10" />
            </div>

            {/* Satellite nodes */}
            {satelliteIcons.map(({ Icon, label, position }) => (
              <div
                key={label}
                className={`absolute ${position} p-3 rounded-xl bg-secondary/80 backdrop-blur-sm border border-border/50 text-primary flex flex-col items-center gap-1`}
              >
                <Icon className="h-6 w-6" />
                <span className="text-[10px] text-muted-foreground whitespace-nowrap">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
