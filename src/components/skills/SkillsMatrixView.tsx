import { getCategoryTint } from "@/data/skills";
import LevelBars from "./LevelBars";
import type { RenderedCategory } from "./useSkillsExplorer";

interface SkillsMatrixViewProps {
  categories: RenderedCategory[];
  theme: "light" | "dark";
}

const WAVES = [
  "M0 30C200 4 420 8 640 20S1060 34 1280 10V40H0Z",
  "M0 12C240 34 420 30 660 16S1080 4 1280 24V40H0Z",
  "M0 22C160 6 380 2 620 18S1000 38 1280 14V40H0Z",
];

const SkillsMatrixView = ({ categories, theme }: SkillsMatrixViewProps) => {
  return (
    <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen">
      {categories.map((cat, i) => {
        const tint = getCategoryTint(i, theme);
        return (
          <div key={cat.title} className="relative px-[5%] py-9" style={{ background: tint.bg, color: tint.fg }}>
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
            <h3 className="font-mono text-base mb-5">
              {cat.title} <span className="opacity-70">{cat.matchLabel}</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] gap-x-5 gap-y-3 items-center">
              {cat.groups.map((group) => (
                <div key={group.name} className="contents">
                  <h4 className="font-mono text-sm opacity-80 m-0">{group.name}</h4>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 m-0 p-0 list-none py-1 items-center">
                    {group.skills.map((skill) => (
                      <li key={skill.name}>
                        <button
                          type="button"
                          onClick={skill.select}
                          aria-pressed={skill.isSelected}
                          className={`inline-flex items-center gap-2 font-bold text-lg whitespace-nowrap ${skill.state === "off" ? "opacity-40" : ""} ${skill.state === "hit" ? "underline underline-offset-4" : ""} hover:underline underline-offset-4`}
                        >
                          <LevelBars tier={skill.tier} />
                          {skill.name}
                        </button>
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
