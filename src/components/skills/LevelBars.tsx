import type { LevelTier } from "@/data/skills";

interface LevelBarsProps {
  tier: LevelTier;
  className?: string;
}

/** The 3-segment proficiency indicator used everywhere in the Skills section instead of a
 * numeric percentage. */
const LevelBars = ({ tier, className = "" }: LevelBarsProps) => (
  <span className={`inline-flex flex-col gap-[2px] w-[11px] ${className}`} role="img" aria-label={["", "Beginner", "Intermediate", "Advanced"][tier]}>
    {[1, 2, 3].map((i) => (
      <i
        key={i}
        aria-hidden="true"
        className="h-[5px] rounded-[1px] border border-current"
        style={{ background: i <= tier ? "currentColor" : "transparent" }}
      />
    ))}
  </span>
);

export default LevelBars;
