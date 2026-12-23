import { getCategoryTint } from "@/data/skills";
import LevelBars from "./LevelBars";
import type { RenderedCategory } from "./useSkillsExplorer";

interface SkillsMapViewProps {
  categories: RenderedCategory[];
  hits: number;
  total: number;
  theme: "light" | "dark";
  detail: {
    category: string;
    tintIndex: number;
    name: string;
    tier: 1 | 2 | 3;
    tierLabel: string;
    fitsText: string;
    openExplorer: () => void;
    peers: { name: string; select: () => void }[];
  };
}

const HEX_POS = [
  { left: 258, top: 0 },
  { left: 439, top: 53 },
  { left: 514, top: 182 },
  { left: 439, top: 311 },
  { left: 258, top: 364 },
  { left: 77, top: 311 },
  { left: 2, top: 182 },
  { left: 77, top: 53 },
];

const EDGE_ENDPOINTS = [
  [320, 68],
  [501, 121],
  [576, 250],
  [501, 379],
  [320, 432],
  [139, 379],
  [64, 250],
  [139, 121],
];

const SkillsMapView = ({ categories, hits, total, theme, detail }: SkillsMapViewProps) => {
  const detailTint = getCategoryTint(detail.tintIndex, theme);

  return (
    <div className="flex flex-wrap items-center justify-between gap-8">
      <div className="skill-map" role="group" aria-label="Skill map">
        <svg
          aria-hidden="true"
          width="640"
          height="500"
          viewBox="0 0 640 500"
          style={{ position: "absolute", inset: 0 }}
        >
          {categories.map((cat, i) => (
            <line
              key={cat.title}
              x1={320}
              y1={250}
              x2={EDGE_ENDPOINTS[i][0]}
              y2={EDGE_ENDPOINTS[i][1]}
              stroke="hsl(var(--foreground))"
              strokeOpacity={0.35}
              strokeWidth={cat.edgeWeight}
            />
          ))}
        </svg>
        <div className="skill-hub">
          <div className="text-4xl font-extrabold leading-none">{hits}</div>
          <div className="font-mono text-xs mt-1">of {total} skills</div>
        </div>
        {categories.map((cat, i) => {
          const tint = getCategoryTint(i, theme);
          return (
            <button
              key={cat.title}
              type="button"
              className="skill-hex"
              aria-pressed={cat.isSelected}
              onClick={cat.select}
              style={{ left: HEX_POS[i].left, top: HEX_POS[i].top, background: tint.bg, color: tint.fg }}
            >
              <span>
                <span className="font-bold text-sm leading-tight">{cat.title}</span>
                <span className="font-mono text-xs">{cat.matchLabel}</span>
              </span>
            </button>
          );
        })}
      </div>

      <article
        className="flex-1 min-w-[320px] min-h-[420px] flex flex-col p-7 rounded-md"
        style={{ background: detailTint.bg, color: detailTint.fg }}
        aria-live="polite"
      >
        <div className="font-mono text-sm">{detail.category}</div>
        <h3 className="text-4xl font-extrabold tracking-tight my-3">{detail.name}</h3>
        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
          <span className="inline-flex items-center gap-2">
            <LevelBars tier={detail.tier} />
            {detail.tierLabel}
          </span>
          <span>{detail.fitsText}</span>
        </div>
        <button
          type="button"
          onClick={detail.openExplorer}
          className="self-start mt-5 inline-flex items-center text-sm font-semibold underline underline-offset-4"
        >
          See everything about it
        </button>
        <div className="mt-auto pt-6">
          <div className="font-mono text-xs mb-2 opacity-80">Goes with</div>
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

export default SkillsMapView;
