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

/** Which "I'm hiring for" filter buckets a skill fits — a categorization judgment on real
 * skills, not a claim about specific achievements. */
export type RoleFit = "backend" | "infrastructure" | "devops";

export interface Skill {
  name: string;
  level: number;
  /** Finer sub-category used to group skills within Matrix/Explorer views. */
  group: string;
  roles: RoleFit[];
}

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: Code,
    skills: [
      { name: "C", level: 75, group: "Programming", roles: ["backend"] },
      { name: "SQL", level: 60, group: "Query, shell, markup", roles: ["backend"] },
      { name: "PHP", level: 60, group: "Programming", roles: ["backend"] },
      { name: "Bash/Shell", level: 60, group: "Query, shell, markup", roles: ["infrastructure", "devops"] },
      { name: "TypeScript", level: 60, group: "Programming", roles: ["backend"] },
      { name: "Markdown", level: 60, group: "Query, shell, markup", roles: [] },
      { name: "JavaScript", level: 55, group: "Programming", roles: ["backend"] },
      { name: "Python", level: 50, group: "Programming", roles: ["backend", "devops"] },
    ]
  },
  {
    title: "Backend & Databases",
    icon: Database,
    skills: [
      { name: "MS SQL Server", level: 90, group: "Databases", roles: ["backend", "infrastructure"] },
      { name: "PostgreSQL", level: 85, group: "Databases", roles: ["backend", "infrastructure"] },
      { name: "MySQL", level: 75, group: "Databases", roles: ["backend"] },
      { name: "Django", level: 70, group: "Frameworks & APIs", roles: ["backend"] },
      { name: "FastAPI", level: 65, group: "Frameworks & APIs", roles: ["backend"] },
      { name: "REST APIs", level: 70, group: "Frameworks & APIs", roles: ["backend"] },
      { name: "NestJS", level: 55, group: "Frameworks & APIs", roles: ["backend"] },
      { name: "Redis", level: 55, group: "Databases", roles: ["backend", "devops"] },
      { name: "ReactJS", level: 50, group: "Frontend", roles: ["backend"] },
      { name: "Next.js", level: 50, group: "Frontend", roles: ["backend"] },
      { name: "CodeIgniter", level: 40, group: "Frameworks & APIs", roles: ["backend"] },
      { name: "MongoDB", level: 40, group: "Databases", roles: ["backend"] },
    ]
  },
  {
    title: "OS & Infrastructure",
    icon: Server,
    skills: [
      { name: "Troubleshooting", level: 90, group: "Administration", roles: ["infrastructure", "devops"] },
      { name: "Linux (RHEL/Ubuntu)", level: 75, group: "Operating systems", roles: ["infrastructure", "devops"] },
      { name: "Windows Server", level: 70, group: "Operating systems", roles: ["infrastructure"] },
      { name: "System Administration", level: 70, group: "Administration", roles: ["infrastructure", "devops"] },
      { name: "Nginx", level: 60, group: "Hosting", roles: ["infrastructure", "devops"] },
      { name: "Virtualization", level: 65, group: "Hosting", roles: ["infrastructure", "devops"] },
    ]
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: [
      { name: "Git/GitHub", level: 85, group: "Version control", roles: ["backend", "devops"] },
      { name: "Docker", level: 70, group: "Containers & cloud", roles: ["backend", "infrastructure", "devops"] },
      { name: "Github Actions", level: 60, group: "Pipelines", roles: ["devops"] },
      { name: "GitLab CI", level: 50, group: "Pipelines", roles: ["devops"] },
      { name: "Cloud Fundamentals", level: 45, group: "Containers & cloud", roles: ["devops"] },
      { name: "CI/CD Basics", level: 55, group: "Pipelines", roles: ["devops"] },
    ]
  },
  {
    title: "Observability",
    icon: Activity,
    skills: [
      { name: "Prometheus", level: 55, group: "Metrics & alerts", roles: ["infrastructure", "devops"] },
      { name: "Grafana", level: 55, group: "Metrics & alerts", roles: ["infrastructure", "devops"] },
      { name: "Loki", level: 45, group: "Logs & traces", roles: ["infrastructure", "devops"] },
      { name: "Tempo", level: 40, group: "Logs & traces", roles: ["infrastructure", "devops"] },
      { name: "OpenTelemetry", level: 40, group: "Logs & traces", roles: ["infrastructure", "devops"] },
      { name: "Alertmanager", level: 40, group: "Metrics & alerts", roles: ["infrastructure", "devops"] },
    ]
  },
  {
    title: "Networking & Security",
    icon: Shield,
    skills: [
      { name: "Troubleshooting", level: 85, group: "Fundamentals", roles: ["infrastructure", "devops"] },
      { name: "TCP/IP & DNS", level: 80, group: "Fundamentals", roles: ["infrastructure", "devops"] },
      { name: "Security Implementations", level: 60, group: "Security", roles: ["infrastructure"] },
      { name: "Firewall Config", level: 60, group: "Security", roles: ["infrastructure"] },
      { name: "Routers Config", level: 60, group: "Devices", roles: ["infrastructure"] },
      { name: "Switch Config", level: 60, group: "Devices", roles: ["infrastructure"] },
      { name: "VPN Setup", level: 60, group: "Security", roles: ["infrastructure"] },
    ]
  },
  {
    title: "AI & LLM Tools",
    icon: Bot,
    skills: [
      { name: "Prompt Engineering", level: 65, group: "Working with models", roles: [] },
      { name: "Claude / GPT / Gemini", level: 65, group: "Working with models", roles: [] },
      { name: "AI Coding Agents", level: 60, group: "Building with AI", roles: [] },
      { name: "Groq API", level: 45, group: "Building with AI", roles: [] },
    ]
  },
  {
    title: "Tools & Platforms",
    icon: Terminal,
    skills: [
      { name: "VS Code", level: 90, group: "Everyday tools", roles: [] },
      { name: "Zoho CRM", level: 70, group: "Business suites", roles: [] },
      { name: "AI Models", level: 70, group: "Everyday tools", roles: [] },
      { name: "MS365 Suite", level: 65, group: "Business suites", roles: ["infrastructure"] },
      { name: "PyTest", level: 55, group: "Testing", roles: ["backend"] },
      { name: "Jupyter Notebook", level: 60, group: "Everyday tools", roles: [] },
      { name: "Jest", level: 45, group: "Testing", roles: ["backend"] },
      { name: "Cypress", level: 45, group: "Testing", roles: ["backend"] },
      { name: "Postman", level: 40, group: "Testing", roles: ["backend"] },
    ]
  }
];

/** Display order used by the Skills-section views (Map/Matrix/Explorer) — lightest/most
 * generic categories first, ending on the deepest specialist skills, matching the Flowstep
 * mockup's intentional light-to-dark narrative. Independent of the authoring order above so
 * the raw data can stay grouped however's most readable to edit. */
export const categoryDisplayOrder = [
  "Tools & Platforms",
  "AI & LLM Tools",
  "Programming Languages",
  "Backend & Databases",
  "DevOps & Cloud",
  "Observability",
  "OS & Infrastructure",
  "Networking & Security",
];

export const orderedSkillCategories: SkillCategory[] = categoryDisplayOrder.map(
  (title) => skillCategories.find((category) => category.title === title)!
);

export type LevelTier = 1 | 2 | 3;

export const levelLabels: Record<LevelTier, string> = {
  1: "Beginner",
  2: "Intermediate",
  3: "Advanced",
};

/** Buckets a 0-100 level into the same 3-tier scale used across the site. */
export function levelTier(level: number): LevelTier {
  if (level <= 40) return 1;
  if (level <= 70) return 2;
  return 3;
}

export function roleLabel(role: RoleFit): string {
  return { backend: "Backend", infrastructure: "Infrastructure", devops: "DevOps" }[role];
}

/** Sequential same-hue tint ramp (brand red, hue 358) across the 8 categories — used by the
 * Map view to show match density. Not a rainbow of different hues per category; every step is
 * the same accent hue, only lightness changes, mirroring the 3-tier level bar's existing use of
 * color as a semantic (not decorative) signal. */
const LIGHT_TINT_L = [90, 82, 74, 64, 52, 42, 32, 22];
const DARK_TINT_L = [20, 28, 36, 44, 52, 60, 68, 76];

export function getCategoryTint(index: number, theme: "light" | "dark") {
  const l = (theme === "dark" ? DARK_TINT_L : LIGHT_TINT_L)[index % 8];
  const sat = theme === "dark" ? 75 : 70;
  return {
    bg: `hsl(358 ${sat}% ${l}%)`,
    fg: l > 55 ? "hsl(0 0% 10%)" : "hsl(0 0% 100%)",
  };
}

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
