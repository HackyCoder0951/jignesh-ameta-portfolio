import { getCategoryTint } from "@/data/skills";
import LevelBars from "./LevelBars";
import { textStyle } from "./strataText";
import type { RenderedCategory } from "./useSkillsExplorer";

interface SkillsMapViewProps {
  categories: RenderedCategory[];
  hits: number;
  total: number;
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

const SkillsMapView = ({ categories, hits, total, detail }: SkillsMapViewProps) => {
  const detailTint = getCategoryTint(detail.tintIndex);

  return (
    <div className="flex flex-wrap items-start justify-between" style={{ gap: "var(--st-space-40)" }}>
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
          <div style={textStyle.hubNumber}>{hits}</div>
          <div style={{ ...textStyle.count, marginTop: 4 }}>of {total} skills</div>
        </div>
        {categories.map((cat, i) => {
          const tint = getCategoryTint(i);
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
                <span style={textStyle.hexagon}>{cat.title}</span>
                <small style={textStyle.count}>{cat.matchLabel}</small>
              </span>
            </button>
          );
        })}
      </div>

      <article
        className="flex-1 flex flex-col"
        style={{
          minWidth: 320,
          minHeight: 500,
          boxSizing: "border-box",
          padding: "var(--st-space-28) var(--st-space-32)",
          borderRadius: "var(--st-radius-6)",
          background: detailTint.bg,
          color: detailTint.fg,
        }}
        aria-live="polite"
      >
        <div style={textStyle.meta}>{detail.category}</div>
        <h3 style={{ ...textStyle.cardTitle, margin: "6px 0 14px" }}>{detail.name}</h3>
        <div className="flex flex-wrap items-center" style={{ ...textStyle.bodyStrong, gap: "6px 22px" }}>
          <span className="inline-flex items-center">
            <LevelBars tier={detail.tier} />
            {detail.tierLabel}
          </span>
          <span>{detail.fitsText}</span>
        </div>
        <a
          href="#explorer"
          onClick={(e) => {
            e.preventDefault();
            detail.openExplorer();
          }}
          className="self-start"
          style={{
            ...textStyle.bodyStrong,
            marginTop: "var(--st-space-20)",
            minHeight: "var(--st-target)",
            display: "inline-flex",
            alignItems: "center",
            textDecoration: "underline",
            textUnderlineOffset: "4px",
          }}
        >
          See everything about it
        </a>
        <div className="mt-auto" style={{ paddingTop: 22 }}>
          <div style={{ ...textStyle.count, marginBottom: "var(--st-space-10)" }}>Goes with</div>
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

export default SkillsMapView;
