import { getCategoryTint, levelLabels } from "@/data/skills";
import LevelBars from "./LevelBars";
import type { RenderedCategory } from "./useSkillsExplorer";

interface SkillsExplorerViewProps {
  categories: RenderedCategory[];
  theme: "light" | "dark";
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

const SkillsExplorerView = ({ categories, theme, detail }: SkillsExplorerViewProps) => {
  const detailTint = getCategoryTint(detail.tintIndex, theme);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[minmax(0,372px)_minmax(0,1fr)] rounded-md overflow-hidden">
      <div>
        {categories.map((cat, i) => {
          const tint = getCategoryTint(i, theme);
          return (
            <div key={cat.title} style={{ background: tint.bg, color: tint.fg }}>
              <button
                type="button"
                aria-expanded={cat.isSelected}
                onClick={cat.select}
                className="w-full min-h-[58px] flex items-center justify-between gap-3 px-6 font-bold text-lg hover:underline underline-offset-4"
              >
                {cat.title}
                <small className="font-mono text-sm font-normal">{cat.matchLabel}</small>
              </button>
              {cat.isSelected && (
                <ul className="m-0 px-6 pb-4 list-none">
                  {cat.skills.map((skill) => (
                    <li key={skill.name}>
                      <button
                        type="button"
                        onClick={skill.select}
                        aria-pressed={skill.isSelected}
                        className={`inline-flex items-center gap-2 min-h-[40px] font-bold text-lg ${skill.state === "off" ? "opacity-40" : ""} hover:underline underline-offset-4`}
                      >
                        <LevelBars tier={skill.tier} />
                        {skill.name}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      <article
        className="flex flex-col gap-8 p-9 min-w-0"
        style={{ background: detailTint.bg, color: detailTint.fg }}
        aria-live="polite"
      >
        <div>
          <div className="font-mono text-sm">
            {detail.category} / {detail.group}
          </div>
          <h3 className="text-5xl font-extrabold tracking-tight my-3">{detail.name}</h3>
          <p className="text-lg font-semibold m-0">{detail.fitsText}</p>
        </div>

        <div role="img" aria-label={`Level: ${levelLabels[detail.tier]}`} className="flex gap-2">
          {TIERS.map((t) => (
            <div
              key={t.tier}
              className={`flex-1 pt-3 text-sm font-bold border-t-[10px] ${t.tier > detail.tier ? "opacity-40" : ""}`}
              style={{ borderColor: detailTint.fg }}
            >
              {t.name}
            </div>
          ))}
        </div>

        <div className="mt-auto">
          <h4 className="font-mono text-sm mb-3 opacity-80">Goes with</h4>
          <div className="flex flex-wrap gap-2">
            {detail.peers.slice(0, 5).map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={p.select}
                className="min-h-[36px] px-3 rounded-md border text-sm font-medium"
                style={{ borderColor: detailTint.fg, color: detailTint.fg }}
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
