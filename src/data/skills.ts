import {
  Code,
  Database,
  Server,
  Cloud,
  Shield,
  Terminal,
  Cpu,
  GitBranch,
  Lock,
  Globe,
  Bot,
  Sparkles,
  Activity,
  Bell,
  LucideIcon,
} from "lucide-react";
import {
  SiPython,
  SiPostgresql,
  SiDjango,
  SiFastapi,
  SiNestjs,
  SiNextdotjs,
  SiRedis,
  SiNginx,
  SiMysql,
  SiGnubash,
  SiJavascript,
  SiTypescript,
  SiMarkdown,
  SiC,
  SiPhp,
  SiLinux,
  SiVirtualbox,
  SiDocker,
  SiGithub,
  SiGitlab,
  SiAnsible,
  SiJupyter,
  SiPostman,
  SiZoho,
  SiGithubactions,
  SiPrometheus,
  SiGrafana,
  SiOpentelemetry,
  SiOpenai,
  SiJest,
  SiCypress,
  SiPytest,
} from "react-icons/si";

type IconComp = LucideIcon | typeof SiLinux;

export const skillIconMap: Record<string, IconComp> = {
  Python: SiPython,
  SQL: Database,
  "Bash/Shell": SiGnubash,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Markdown: SiMarkdown,
  C: SiC,
  PHP: SiPhp,
  PostgreSQL: SiPostgresql,
  "MS SQL Server": Database,
  Django: SiDjango,
  FastAPI: SiFastapi,
  NestJS: SiNestjs,
  "Next.js": SiNextdotjs,
  Redis: SiRedis,
  Nginx: SiNginx,
  MySQL: SiMysql,
  "REST APIs": Code,
  ReactJS: SiJavascript,
  NodeJS: SiJavascript,
  MongoDB: Database,
  CodeIgniter: SiPhp,
  "Linux (RHEL/Ubuntu)": SiLinux,
  "Windows Server": Server,
  "System Administration": Server,
  Virtualization: SiVirtualbox,
  Troubleshooting: Terminal,
  Docker: SiDocker,
  "Git/GitHub": SiGithub,
  "GitLab CI": SiGitlab,
  "CI/CD Basics": GitBranch,
  "Cloud Fundamentals": Cloud,
  Ansible: SiAnsible,
  "Github Actions": SiGithubactions,
  Prometheus: SiPrometheus,
  Grafana: SiGrafana,
  Loki: Activity,
  Tempo: Activity,
  OpenTelemetry: SiOpentelemetry,
  Alertmanager: Bell,
  "TCP/IP & DNS": Globe,
  "Security Implementations": Lock,
  "Routers Config": Shield,
  "Switch Config": Shield,
  "Firewall Config": Shield,
  "VPN Setup": Shield,
  "VS Code": Cpu,
  "Jupyter Notebook": SiJupyter,
  Postman: SiPostman,
  "AI Models": Cpu,
  "Prompt Engineering": Sparkles,
  "Claude / GPT / Gemini": SiOpenai,
  "AI Coding Agents": Bot,
  "Groq API": Sparkles,
  "Zoho CRM": SiZoho,
  "MS365 Suite": Cpu,
  PyTest: SiPytest,
  Jest: SiJest,
  Cypress: SiCypress,
};

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: { name: string; level: number }[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: Code,
    skills: [
      { name: "C", level: 75 },
      { name: "SQL", level: 60 },
      { name: "PHP", level: 60 },
      { name: "Bash/Shell", level: 60 },
      { name: "TypeScript", level: 60 },
      { name: "Markdown", level: 60 },
      { name: "JavaScript", level: 55 },
      { name: "Python", level: 50 },
    ]
  },
  {
    title: "Backend & Databases",
    icon: Database,
    skills: [
      { name: "MS SQL Server", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 75 },
      { name: "Django", level: 70 },
      { name: "FastAPI", level: 65 },
      { name: "REST APIs", level: 70 },
      { name: "NestJS", level: 55 },
      { name: "Redis", level: 55 },
      { name: "ReactJS", level: 50 },
      { name: "Next.js", level: 50 },
      { name: "CodeIgniter", level: 40 },
      { name: "MongoDB", level: 40 },
    ]
  },
  {
    title: "OS & Infrastructure",
    icon: Server,
    skills: [
      { name: "Troubleshooting", level: 90 },
      { name: "Linux (RHEL/Ubuntu)", level: 75 },
      { name: "Windows Server", level: 70 },
      { name: "System Administration", level: 70 },
      { name: "Nginx", level: 60 },
      { name: "Virtualization", level: 65 },
    ]
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: [
      { name: "Git/GitHub", level: 85 },
      { name: "Docker", level: 70 },
      { name: "Github Actions", level: 60 },
      { name: "GitLab CI", level: 50 },
      { name: "Cloud Fundamentals", level: 45 },
      { name: "CI/CD Basics", level: 55 },
    ]
  },
  {
    title: "Observability",
    icon: Activity,
    skills: [
      { name: "Prometheus", level: 55 },
      { name: "Grafana", level: 55 },
      { name: "Loki", level: 45 },
      { name: "Tempo", level: 40 },
      { name: "OpenTelemetry", level: 40 },
      { name: "Alertmanager", level: 40 },
    ]
  },
  {
    title: "Networking & Security",
    icon: Shield,
    skills: [
      { name: "Troubleshooting", level: 85 },
      { name: "TCP/IP & DNS", level: 80 },
      { name: "Security Implementations", level: 60 },
      { name: "Firewall Config", level: 60 },
      { name: "Routers Config", level: 60 },
      { name: "Switch Config", level: 60 },
      { name: "VPN Setup", level: 60 },
    ]
  },
  {
    title: "AI & LLM Tools",
    icon: Bot,
    skills: [
      { name: "Prompt Engineering", level: 65 },
      { name: "Claude / GPT / Gemini", level: 65 },
      { name: "AI Coding Agents", level: 60 },
      { name: "Groq API", level: 45 },
    ]
  },
  {
    title: "Tools & Platforms",
    icon: Terminal,
    skills: [
      { name: "VS Code", level: 90 },
      { name: "Zoho CRM", level: 70 },
      { name: "AI Models", level: 70 },
      { name: "MS365 Suite", level: 65 },
      { name: "PyTest", level: 55 },
      { name: "Jupyter Notebook", level: 60 },
      { name: "Jest", level: 45 },
      { name: "Cypress", level: 45 },
      { name: "Postman", level: 40 },
    ]
  }
];

export const getSkillLevel = (percentage: number): { label: string; color: string; barColor: string } => {
  if (percentage <= 40) {
    return { label: "Beginner", color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30", barColor: "from-yellow-500 to-yellow-400" };
  } else if (percentage <= 70) {
    return { label: "Intermediate", color: "bg-blue-500/20 text-blue-400 border-blue-500/30", barColor: "from-blue-500 to-blue-400" };
  } else {
    return { label: "Advanced", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", barColor: "from-emerald-500 to-emerald-400" };
  }
};

export const categoryAccents = [
  "from-teal-500/20 to-teal-500/5 text-teal-400 border-teal-500/30",
  "from-purple-500/20 to-purple-500/5 text-purple-400 border-purple-500/30",
  "from-sky-500/20 to-sky-500/5 text-sky-400 border-sky-500/30",
  "from-amber-500/20 to-amber-500/5 text-amber-400 border-amber-500/30",
  "from-rose-500/20 to-rose-500/5 text-rose-400 border-rose-500/30",
  "from-indigo-500/20 to-indigo-500/5 text-indigo-400 border-indigo-500/30",
  "from-emerald-500/20 to-emerald-500/5 text-emerald-400 border-emerald-500/30",
  "from-fuchsia-500/20 to-fuchsia-500/5 text-fuchsia-400 border-fuchsia-500/30",
];

export interface CategoryAverage {
  title: string;
  average: number;
}

/** Averages each category's skill levels — feeds the radar chart so it stays in sync with the skill data above. */
export function getCategoryAverages(): CategoryAverage[] {
  return skillCategories.map((category) => ({
    title: category.title,
    average: Math.round(
      category.skills.reduce((sum, skill) => sum + skill.level, 0) / category.skills.length
    ),
  }));
}
