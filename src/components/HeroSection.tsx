import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowDown, Download, Server, Shield, Cloud, Network, HardDrive, Activity } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRealStats } from "@/lib/stats";
import { roleProfiles } from "@/data/profiles";

const roles = [
  "DevOps & Cloud Engineer",
  "RHCSA Certified",
  "Full Stack Developer",
  "System Administrator",
  "Linux Enthusiast",
  "IT Infra Engineer",
];

const traceIcons = [
  { Icon: Shield, label: "Security" },
  { Icon: Network, label: "Networking" },
  { Icon: Cloud, label: "Cloud" },
  { Icon: HardDrive, label: "Virtualization" },
  { Icon: Activity, label: "Monitoring" },
  { Icon: Server, label: "Servers" },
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

  const trunkX = 300;
  const iconCount = traceIcons.length;
  const iconXs = traceIcons.map((_, i) => (i + 0.5) * (600 / iconCount));

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="relative z-10 container mx-auto px-6 max-w-5xl">
        {/* RACK -> REQUEST headline */}
        <p className="eyebrow mb-4 animate-fade-up">Infrastructure → Application</p>
        <h1 className="animate-fade-up-delay-1 text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[0.9] tracking-tight text-foreground">
          RACK
          <br />
          REQUEST
        </h1>
        <p className="animate-fade-up-delay-1 mt-4 text-muted-foreground text-lg max-w-xl">
          RACK → REQUEST: one engineer owns every layer between.
        </p>

        {/* PCB-trace icon row */}
        <div className="animate-fade-up-delay-2 relative mt-12 mb-16 hidden md:block">
          <svg
            className="absolute inset-0 w-full h-20"
            viewBox="0 0 600 80"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <line x1={trunkX} y1="0" x2={trunkX} y2="30" stroke="hsl(var(--primary))" strokeWidth="2" />
            <line x1={iconXs[0]} y1="30" x2={iconXs[iconCount - 1]} y2="30" stroke="hsl(var(--primary))" strokeWidth="2" />
            {iconXs.map((x, i) => (
              <line key={i} x1={x} y1="30" x2={x} y2="56" stroke="hsl(var(--primary))" strokeWidth="2" />
            ))}
          </svg>
          <div className="relative flex justify-between pt-20">
            {traceIcons.map(({ Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-1.5">
                <div className="p-2.5 rounded-lg border border-border bg-card text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-[11px] text-muted-foreground whitespace-nowrap">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Name + tagline + role chips */}
        <div className="animate-fade-up-delay-2">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Jignesh Ameta</h2>
          <div className="h-8 flex items-center mt-1">
            <span className="font-mono text-lg text-primary">
              {displayText}
              <span className="inline-block w-0.5 h-5 bg-primary ml-1 animate-pulse" />
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {roleProfiles.map((profile) => (
              <Link
                key={profile.id}
                to="/roles"
                className="skill-badge text-xs hover:text-primary"
              >
                {profile.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bio + CTAs | Real data panel */}
        <div className="animate-fade-up-delay-3 grid lg:grid-cols-[1fr_320px] gap-10 mt-10 items-start">
          <div className="space-y-6">
            <p className="text-muted-foreground text-lg leading-relaxed">
              RHCSA-certified engineer working across Linux, Docker, CI/CD, and observability (Prometheus, Grafana,
              Loki, Tempo), with full-stack chops in React, Next.js, NestJS, and Python. Comfortable owning a
              system end-to-end — from provisioning and networking to the application running on it.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="default" size="xl" onClick={() => navigate("/projects")}>
                View My Work
                <ArrowDown className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="xl" asChild>
                <a
                  href="https://drive.google.com/file/d/1gVngjgxjZ2JIHL0zKHWQ2qP0-9YRcjiO/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Developer Profile
                </a>
              </Button>
              <Button variant="outline" size="xl" asChild>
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

          {/* Real data panel — real, derivable numbers only */}
          <div className="glass-card-hover p-6">
            <p className="eyebrow mb-4">Real Data</p>
            <div className="grid grid-cols-2 gap-5">
              <div>
                <p className="text-2xl font-extrabold text-primary">{stats.projectCount}+</p>
                <p className="text-xs text-muted-foreground mt-1">Projects</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-primary">{stats.yearsActive}+</p>
                <p className="text-xs text-muted-foreground mt-1">Years Active</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-primary">{stats.certificationCount}</p>
                <p className="text-xs text-muted-foreground mt-1">Certifications</p>
              </div>
              <div>
                <p className="text-sm font-extrabold text-primary">RHCSA</p>
                <p className="text-xs text-muted-foreground mt-1">Certified</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
