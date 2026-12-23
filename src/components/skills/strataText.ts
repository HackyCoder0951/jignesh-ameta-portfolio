import type { CSSProperties } from "react";

/** Strata design-system type scale — one entry per row of its type table, values copied
 * verbatim from `tokens.css` (font family/size/line-height/weight/letter-spacing). The 4
 * large display sizes clamp down on narrow viewports, capped at the spec's exact px value. */
export const textStyle: Record<string, CSSProperties> = {
  sectionTitle: {
    fontFamily: "var(--st-font-archivo-72)",
    fontSize: "clamp(2.25rem, 5vw + 1rem, 76px)",
    lineHeight: 0.98,
    fontWeight: 800,
    letterSpacing: "-0.02em",
  },
  panelTitle: {
    fontFamily: "var(--st-font-archivo-72)",
    fontSize: "clamp(2rem, 5vw + 1rem, 68px)",
    lineHeight: 0.98,
    fontWeight: 800,
    letterSpacing: "-0.02em",
  },
  hubNumber: {
    fontFamily: "var(--st-font-archivo-72)",
    fontSize: "clamp(2rem, 4vw + 1rem, 50px)",
    lineHeight: 0.95,
    fontWeight: 800,
  },
  cardTitle: {
    fontFamily: "var(--st-font-archivo-72)",
    fontSize: "clamp(1.75rem, 4vw + 1rem, 46px)",
    lineHeight: 1,
    fontWeight: 800,
    letterSpacing: "-0.015em",
  },
  skill: {
    fontFamily: "var(--st-font-archivo-72)",
    fontSize: 24,
    lineHeight: 1.2,
    fontWeight: 750,
    letterSpacing: "-0.01em",
  },
  skillRow: {
    fontFamily: "var(--st-font-archivo-76)",
    fontSize: 21,
    lineHeight: 1.4,
    fontWeight: 750,
  },
  layerName: {
    fontFamily: "var(--st-font-archivo-80)",
    fontSize: 20,
    lineHeight: 1.4,
    fontWeight: 700,
  },
  hexagon: {
    fontFamily: "var(--st-font-archivo-78)",
    fontSize: 17,
    lineHeight: 1.1,
    fontWeight: 700,
  },
  chipLabel: {
    fontFamily: "var(--st-font-archivo-85)",
    fontSize: 16,
    lineHeight: 1.4,
    fontWeight: 600,
  },
  lead: {
    fontFamily: "var(--st-font-archivo)",
    fontSize: 20,
    lineHeight: 1.4,
    fontWeight: 600,
  },
  control: {
    fontFamily: "var(--st-font-archivo)",
    fontSize: 18,
    lineHeight: 1.4,
    fontWeight: 650,
  },
  body: {
    fontFamily: "var(--st-font-archivo)",
    fontSize: 18,
    lineHeight: 1.5,
    fontWeight: 400,
  },
  bodyStrong: {
    fontFamily: "var(--st-font-archivo)",
    fontSize: 18,
    lineHeight: 1.4,
    fontWeight: 600,
  },
  step: {
    fontFamily: "var(--st-font-archivo)",
    fontSize: 17,
    lineHeight: 1.4,
    fontWeight: 700,
  },
  stepOff: {
    fontFamily: "var(--st-font-archivo)",
    fontSize: 17,
    lineHeight: 1.4,
    fontWeight: 400,
  },
  command: {
    fontFamily: "var(--st-font-mono)",
    fontSize: 17,
    lineHeight: 1.4,
    fontWeight: 500,
  },
  layerHeading: {
    fontFamily: "var(--st-font-mono)",
    fontSize: 16,
    lineHeight: 1.5,
    fontWeight: 500,
  },
  panelHeading: {
    fontFamily: "var(--st-font-mono)",
    fontSize: 15,
    lineHeight: 1.5,
    fontWeight: 500,
  },
  meta: {
    fontFamily: "var(--st-font-mono)",
    fontSize: 15,
    lineHeight: 1.5,
    fontWeight: 400,
  },
  count: {
    fontFamily: "var(--st-font-mono)",
    fontSize: 14,
    lineHeight: 1.5,
    fontWeight: 400,
  },
};
