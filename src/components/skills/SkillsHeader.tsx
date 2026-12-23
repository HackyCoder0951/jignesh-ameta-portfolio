import { Search } from "lucide-react";
import type { RoleFit, LevelTier } from "@/data/skills";
import type { ViewMode } from "./useSkillsExplorer";

const VIEWS: { id: ViewMode; name: string }[] = [
  { id: "map", name: "Map" },
  { id: "matrix", name: "Matrix" },
  { id: "explorer", name: "Explorer" },
];

const ROLES: { id: RoleFit | ""; name: string }[] = [
  { id: "backend", name: "Backend" },
  { id: "infrastructure", name: "Infrastructure" },
  { id: "devops", name: "DevOps" },
  { id: "", name: "Anything" },
];

const LEVELS: { tier: LevelTier; name: string }[] = [
  { tier: 3, name: "Advanced" },
  { tier: 2, name: "Intermediate" },
  { tier: 1, name: "Beginner" },
];

interface SkillsHeaderProps {
  view: ViewMode;
  setView: (v: ViewMode) => void;
  role: RoleFit | "";
  setRole: (r: RoleFit | "") => void;
  query: string;
  setQuery: (q: string) => void;
  resultText: string;
  isLevelActive: (tier: LevelTier) => boolean;
  toggleLevel: (tier: LevelTier) => void;
}

const segmentBtn =
  "flex-1 min-h-[44px] px-4 text-sm font-semibold border-r border-border last:border-r-0 transition-colors";

const SkillsHeader = ({
  view,
  setView,
  role,
  setRole,
  query,
  setQuery,
  resultText,
  isLevelActive,
  toggleLevel,
}: SkillsHeaderProps) => {
  return (
    <div className="mb-10">
      <div className="flex flex-wrap items-center justify-between gap-6 mb-8">
        <div>
          <p className="eyebrow mb-3">Skills</p>
          <h2 className="section-heading gradient-text mb-0">Skills, explored</h2>
        </div>
        <div className="flex border border-border rounded-md overflow-hidden">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setView(v.id)}
              className={`${segmentBtn} ${view === v.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {v.name}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm font-medium text-foreground mb-2">I'm hiring for</p>
      <div className="flex flex-wrap items-stretch border border-border rounded-md overflow-hidden mb-4">
        {ROLES.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRole(r.id)}
            className={`${segmentBtn} ${role === r.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            {r.name}
          </button>
        ))}
        <div className="flex items-center gap-2 flex-[3_1_280px] min-h-[44px] px-4 font-mono text-sm">
          <Search className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" aria-hidden="true" />
          <label htmlFor="skill-search" className="text-muted-foreground whitespace-nowrap">
            grep -i
          </label>
          <input
            id="skill-search"
            type="text"
            autoComplete="off"
            spellCheck={false}
            placeholder="a skill, like sql"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 min-w-0 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
        <p aria-live="polite">{resultText}</p>
        <div role="group" aria-label="Filter by level" className="flex flex-wrap gap-1">
          {LEVELS.map((l) => (
            <button
              key={l.tier}
              type="button"
              onClick={() => toggleLevel(l.tier)}
              aria-pressed={isLevelActive(l.tier)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded ${isLevelActive(l.tier) ? "bg-primary text-primary-foreground" : "hover:text-foreground"}`}
            >
              <span className="inline-flex flex-col gap-[2px] w-2.5">
                {[1, 2, 3].map((i) => (
                  <i
                    key={i}
                    className="h-[4px] rounded-[1px] border border-current"
                    style={{ background: i <= l.tier ? "currentColor" : "transparent" }}
                  />
                ))}
              </span>
              {l.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillsHeader;
