import type { CSSProperties } from "react";
import LevelBars from "./LevelBars";
import { textStyle } from "./strataText";
import type { RenderedSkill } from "./useSkillsExplorer";

interface SkillButtonProps {
  skill: RenderedSkill;
  tint: { bg: string; fg: string; faded: string };
  /** `skill` inside a Matrix layer, `skillRow` inside the open Explorer layer. */
  variant?: "skill" | "skillRow";
}

/** Strata's Skill component: level mark + name, colored by match state — never faded for a
 * low level, only for not fitting the current role/search ("is-faded"); a search match gets
 * the inverted-pill "is-hit" treatment instead of an underline. */
const SkillButton = ({ skill, tint, variant = "skill" }: SkillButtonProps) => {
  const style: CSSProperties = {
    ...textStyle[variant],
    display: "inline-flex",
    alignItems: "center",
    padding: 0,
    border: 0,
    background: "none",
    textAlign: "left",
    whiteSpace: "nowrap",
    cursor: "pointer",
    color: skill.state === "off" ? tint.faded : tint.fg,
  };
  if (skill.state === "hit") {
    style.color = tint.bg;
    style.background = tint.fg;
    style.boxShadow = `0 0 0 5px ${tint.fg}`;
    style.borderRadius = "var(--st-radius-1)";
  }

  return (
    <button type="button" onClick={skill.select} aria-pressed={skill.isSelected} className="st-skill-btn" style={style}>
      <LevelBars tier={skill.tier} />
      {skill.name}
    </button>
  );
};

export default SkillButton;
