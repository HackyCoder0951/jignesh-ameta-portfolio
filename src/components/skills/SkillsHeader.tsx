import type { CSSProperties } from "react";
import { Search } from "lucide-react";
import type { RoleFit, LevelTier } from "@/data/skills";
import type { ViewMode } from "./useSkillsExplorer";
import { textStyle } from "./strataText";
import LevelBars from "./LevelBars";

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

/** Strata `st-bar` frame: border-frame (2px) solid line, border-thin (1px) dividers between
 * buttons, selected option filled with accent. Shared by ViewSwitch and the AskBar's role row. */
const barClass = "flex flex-wrap items-stretch";
const barStyle = {
  border: "var(--st-border-frame) solid var(--st-line)",
  borderRadius: "var(--st-radius-6)",
  overflow: "clip" as const,
};
const barButton = (pressed: boolean, isLast: boolean): CSSProperties => ({
  ...textStyle.control,
  flex: "1 1 auto",
  minHeight: "var(--st-control-height)",
  padding: "0 var(--st-space-20)",
  borderRight: isLast ? 0 : "var(--st-border-thin) solid var(--st-line)",
  background: pressed ? "var(--st-accent)" : "none",
  color: pressed ? "var(--st-on-accent)" : "hsl(var(--foreground))",
  cursor: "pointer",
});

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
          <h2 style={textStyle.sectionTitle} className="m-0">
            Skills, explored
          </h2>
        </div>
        <div className={barClass} style={barStyle} role="group" aria-label="View">
          {VIEWS.map((v, i) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setView(v.id)}
              aria-pressed={view === v.id}
              style={barButton(view === v.id, i === VIEWS.length - 1)}
            >
              {v.name}
            </button>
          ))}
        </div>
      </div>

      <p style={{ ...textStyle.lead, marginBottom: "var(--st-space-12)" }}>I&apos;m hiring for</p>
      <div className={barClass} style={{ ...barStyle, marginBottom: "var(--st-space-16)" }}>
        {ROLES.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRole(r.id)}
            aria-pressed={role === r.id}
            style={barButton(role === r.id, false)}
          >
            {r.name}
          </button>
        ))}
        <div
          className="flex items-center min-w-0"
          style={{
            flex: "3 1 380px",
            gap: "var(--st-space-10)",
            minHeight: "var(--st-control-height)",
            padding: "0 var(--st-space-18)",
          }}
        >
          <Search className="h-3.5 w-3.5 flex-shrink-0" style={{ color: "hsl(var(--muted-foreground))" }} aria-hidden="true" />
          <label htmlFor="skill-search" style={{ ...textStyle.command, color: "hsl(var(--muted-foreground))", whiteSpace: "nowrap" }}>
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
            style={{ ...textStyle.command, flex: "1 1 60px", minWidth: 0, minHeight: "var(--st-target)", padding: 0, border: 0, outline: 0, background: "none", color: "hsl(var(--foreground))" }}
            className="placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" style={{ ...textStyle.meta, color: "hsl(var(--muted-foreground))" }}>
          {resultText}
        </p>
        <div role="group" aria-label="Filter by level" className="flex flex-wrap" style={{ gap: "var(--st-space-4)" }}>
          {LEVELS.map((l) => {
            const pressed = isLevelActive(l.tier);
            return (
              <button
                key={l.tier}
                type="button"
                onClick={() => toggleLevel(l.tier)}
                aria-pressed={pressed}
                className="inline-flex items-center"
                style={{
                  ...textStyle.meta,
                  minHeight: "var(--st-target)",
                  padding: "0 var(--st-space-10)",
                  borderRadius: "var(--st-radius-4)",
                  background: pressed ? "var(--st-accent)" : "none",
                  color: pressed ? "var(--st-on-accent)" : "hsl(var(--muted-foreground))",
                }}
              >
                <LevelBars tier={l.tier} nameBeside />
                {l.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SkillsHeader;
