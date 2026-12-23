import { getCategoryTint, levelLabels } from "@/data/skills";
import SkillButton from "./SkillButton";
import { textStyle } from "./strataText";
import type { RenderedCategory } from "./useSkillsExplorer";

interface SkillsExplorerViewProps {
  categories: RenderedCategory[];
  detail: {
    category: string;
    tintIndex: number;
    group: string;
    name: string;
    tier: 1 | 2 | 3;
    fitsText: string;
    peers: { name: string; select: () => void }[];
  };
}

const TIERS: { tier: 1 | 2 | 3; name: string }[] = [
  { tier: 1, name: levelLabels[1] },
  { tier: 2, name: levelLabels[2] },
  { tier: 3, name: levelLabels[3] },
];

const SkillsExplorerView = ({ categories, detail }: SkillsExplorerViewProps) => {
  const detailTint = getCategoryTint(detail.tintIndex);

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-[minmax(0,372px)_minmax(0,1fr)]"
      style={{ borderRadius: "var(--st-radius-6)", overflow: "clip" }}
    >
      <div>
        {categories.map((cat, i) => {
          const tint = getCategoryTint(i);
          return (
            <div key={cat.title} style={{ background: tint.bg, color: tint.fg }}>
              <button
                type="button"
                aria-expanded={cat.isSelected}
                onClick={cat.select}
                className="w-full flex items-center justify-between st-skill-btn"
                style={{ ...textStyle.layerName, minHeight: "var(--st-row-height)", gap: "var(--st-space-12)", padding: "0 var(--st-space-24)", border: 0, background: "none", color: "inherit", textAlign: "left" }}
              >
                {cat.title}
                <small style={{ ...textStyle.count, fontWeight: 400 }}>{cat.matchLabel}</small>
              </button>
              {cat.isSelected && (
                <ul className="m-0 list-none" style={{ padding: "0 var(--st-space-24) var(--st-space-18)" }}>
                  {cat.skills.map((skill) => (
                    <li key={skill.name} style={{ minHeight: 40 }}>
                      <SkillButton skill={skill} tint={tint} variant="skillRow" />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      <article
        className="flex flex-col min-w-0"
        style={{
          boxSizing: "border-box",
          gap: "var(--st-space-32)",
          padding: "var(--st-space-36) var(--st-space-44)",
          background: detailTint.bg,
          color: detailTint.fg,
        }}
        aria-live="polite"
      >
        <div>
          <div style={textStyle.meta}>
            {detail.category} / {detail.group}
          </div>
          <h3 style={{ ...textStyle.panelTitle, margin: "8px 0 10px" }}>{detail.name}</h3>
          <p style={{ ...textStyle.lead, margin: 0 }}>{detail.fitsText}</p>
        </div>

        <div role="img" aria-label={`Level: ${levelLabels[detail.tier]}`} className="flex" style={{ gap: "var(--st-space-8)" }}>
          {TIERS.map((t) => {
            const reached = t.tier <= detail.tier;
            return (
              <div
                key={t.tier}
                style={{
                  ...(reached ? textStyle.step : textStyle.stepOff),
                  flex: "1 1 0",
                  paddingTop: reached ? "var(--st-space-10)" : "18.5px",
                  borderTop: reached ? "var(--st-step-bar) solid currentColor" : "var(--st-border-chip) solid currentColor",
                }}
              >
                {t.name}
              </div>
            );
          })}
        </div>

        <div className="mt-auto">
          <h4 style={{ ...textStyle.panelHeading, margin: "0 0 var(--st-space-12)" }}>Goes with</h4>
          <div className="flex flex-wrap" style={{ gap: "var(--st-space-8)" }}>
            {detail.peers.slice(0, 5).map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={p.select}
                style={{
                  ...textStyle.chipLabel,
                  minHeight: "var(--st-target)",
                  padding: "0 var(--st-space-13)",
                  border: "var(--st-border-chip) solid currentColor",
                  borderRadius: "var(--st-radius-6)",
                  background: "none",
                  color: detailTint.fg,
                }}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

export default SkillsExplorerView;
