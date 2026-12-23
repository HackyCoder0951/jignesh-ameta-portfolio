import { getCategoryTint } from "@/data/skills";
import SkillButton from "./SkillButton";
import { textStyle } from "./strataText";
import type { RenderedCategory } from "./useSkillsExplorer";

interface SkillsMatrixViewProps {
  categories: RenderedCategory[];
}

/** The only two wave paths given in the Strata export (`components/Layer/preview.html`),
 * used in turn for every band transition — copied verbatim, not invented. */
const WAVES = [
  "M0 30C200 4 420 8 640 20S1060 34 1280 10V40H0Z",
  "M0 12C240 34 420 30 660 16S1080 4 1280 24V40H0Z",
];

const SkillsMatrixView = ({ categories }: SkillsMatrixViewProps) => {
  return (
    <div style={{ borderRadius: "var(--st-radius-6)", overflow: "hidden" }}>
      {categories.map((cat, i) => {
        const tint = getCategoryTint(i);
        return (
          <div
            key={cat.title}
            className="relative flex flex-wrap items-center"
            style={{
              boxSizing: "border-box",
              gap: "var(--st-space-8) var(--st-space-28)",
              padding: "var(--st-space-18) 0 var(--st-space-38) var(--st-space-20)",
              background: tint.bg,
              color: tint.fg,
            }}
          >
            {i > 0 && (
              <svg
                aria-hidden="true"
                viewBox="0 0 1280 40"
                preserveAspectRatio="none"
                className="absolute left-0 -top-[27px] w-full h-[31px] block"
              >
                <path d={WAVES[i % WAVES.length]} fill={tint.bg} />
              </svg>
            )}
            <h3 style={{ ...textStyle.layerHeading, flex: "1 1 220px", margin: 0 }}>
              {cat.title}
              <span style={{ ...textStyle.count, display: "block" }}>{cat.matchLabel}</span>
            </h3>
            <div
              className="grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] items-center"
              style={{ flex: "999 1 560px", minWidth: 0, gap: `0 var(--st-space-20)` }}
            >
              {cat.groups.map((group) => (
                <div key={group.name} className="contents">
                  <h4 style={{ ...textStyle.meta, margin: 0 }}>{group.name}</h4>
                  <ul
                    className="flex flex-wrap items-center justify-between list-none"
                    style={{ margin: 0, padding: "var(--st-space-5) 0", gap: "var(--st-space-7) var(--st-space-20)" }}
                  >
                    {group.skills.map((skill) => (
                      <li key={skill.name}>
                        <SkillButton skill={skill} tint={tint} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SkillsMatrixView;
