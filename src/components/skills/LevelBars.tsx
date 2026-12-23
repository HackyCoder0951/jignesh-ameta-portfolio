import type { LevelTier } from "@/data/skills";

interface LevelBarsProps {
  tier: LevelTier;
  className?: string;
  /** Set true when the level name is written right beside the mark (LevelFilter, LevelScale),
   * per the LevelMark spec: role="img"+aria-label when standalone, aria-hidden otherwise. */
  nameBeside?: boolean;
}

/** The 3-segment proficiency indicator used everywhere in the Skills section instead of a
 * numeric percentage — Strata's LevelMark. */
const LevelBars = ({ tier, className = "", nameBeside = false }: LevelBarsProps) => (
  <span
    className={`inline-flex flex-col flex-none ${className}`}
    style={{ gap: "var(--st-space-2)", width: 11, marginRight: "var(--st-space-7)" }}
    {...(nameBeside ? { "aria-hidden": true } : { role: "img", "aria-label": ["", "Beginner", "Intermediate", "Advanced"][tier] })}
  >
    {[1, 2, 3].map((i) => (
      <i
        key={i}
        aria-hidden="true"
        style={{
          height: 5,
          boxSizing: "border-box",
          borderRadius: "var(--st-radius-1)",
          border: "var(--st-border-thin) solid currentColor",
          background: i <= tier ? "currentColor" : "transparent",
        }}
      />
    ))}
  </span>
);

export default LevelBars;
