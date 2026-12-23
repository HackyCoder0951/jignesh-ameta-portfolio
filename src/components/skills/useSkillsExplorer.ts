import { useMemo, useState } from "react";
import {
  orderedSkillCategories as skillCategories,
  levelLabels,
  levelTier,
  roleLabel,
  type RoleFit,
  type LevelTier,
} from "@/data/skills";

export type ViewMode = "map" | "matrix" | "explorer";

interface Selection {
  catIndex: number;
  skillIndex: number;
}

export interface RenderedSkill {
  name: string;
  group: string;
  level: number;
  tier: LevelTier;
  roles: RoleFit[];
  state: "on" | "off" | "hit";
  isSelected: boolean;
  select: () => void;
}

export interface RenderedCategory {
  title: string;
  icon: (typeof skillCategories)[number]["icon"];
  tintIndex: number;
  skills: RenderedSkill[];
  groups: { name: string; skills: RenderedSkill[] }[];
  matchCount: number;
  total: number;
  matchLabel: string;
  edgeWeight: number;
  isSelected: boolean;
  select: () => void;
}

const fitsText = (roles: RoleFit[]) => {
  if (roles.length === 0) return "Useful in any role";
  const labels = roles.map(roleLabel);
  const joined =
    labels.length === 1
      ? labels[0]
      : `${labels.slice(0, -1).join(", ")} and ${labels[labels.length - 1]}`;
  return `Fits ${joined}`;
};

export function useSkillsExplorer() {
  const [view, setView] = useState<ViewMode>("map");
  const [role, setRole] = useState<RoleFit | "">("");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Selection>({ catIndex: 6, skillIndex: 0 });

  const term = query.trim().toLowerCase();

  const result = useMemo(() => {
    let hits = 0;
    let adv = 0;
    let total = 0;

    const categories: RenderedCategory[] = skillCategories.map((cat, catIndex) => {
      const inCatName = term.length > 0 && cat.title.toLowerCase().includes(term);
      let n = 0;

      const skills: RenderedSkill[] = cat.skills.map((skill, skillIndex) => {
        const tier = levelTier(skill.level);
        const tierLabel = levelLabels[tier].toLowerCase();
        const on = term
          ? inCatName || skill.name.toLowerCase().includes(term) || tierLabel === term
          : role
            ? skill.roles.includes(role)
            : true;
        if (on) {
          n += 1;
          if (tier === 3) adv += 1;
        }
        return {
          name: skill.name,
          group: skill.group,
          level: skill.level,
          tier,
          roles: skill.roles,
          state: !on ? "off" : term ? "hit" : "on",
          isSelected: selected.catIndex === catIndex && selected.skillIndex === skillIndex,
          select: () => {
            setSelected({ catIndex, skillIndex });
            if (view === "matrix") setView("explorer");
          },
        };
      });

      total += cat.skills.length;
      hits += n;

      const groupNames = [...new Set(cat.skills.map((s) => s.group))];
      const groups = groupNames.map((name) => ({
        name,
        skills: skills.filter((s) => s.group === name),
      }));

      return {
        title: cat.title,
        icon: cat.icon,
        tintIndex: catIndex,
        skills,
        groups,
        matchCount: n,
        total: cat.skills.length,
        matchLabel: `${n}/${cat.skills.length}`,
        edgeWeight: n ? 2 + Math.round((8 * n) / cat.skills.length) : 1,
        isSelected: selected.catIndex === catIndex,
        select: () => setSelected({ catIndex, skillIndex: 0 }),
      };
    });

    return { categories, hits, adv, total };
  }, [term, role, selected, view]);

  const resultText = term
    ? result.hits
      ? `${result.hits} skill${result.hits === 1 ? "" : "s"} match "${query.trim()}"`
      : `Nothing matches "${query.trim()}". Try "linux" or "sql".`
    : role
      ? `${result.hits} of ${result.total} skills fit ${roleLabel(role)} work, ${result.adv} of them advanced`
      : `Showing all ${result.total} skills`;

  const isLevelActive = (tier: LevelTier) => term === levelLabels[tier].toLowerCase();
  const toggleLevel = (tier: LevelTier) => {
    const word = levelLabels[tier].toLowerCase();
    setQuery(term === word ? "" : word);
  };

  const selectedCategory = skillCategories[selected.catIndex];
  const selectedSkill = selectedCategory.skills[selected.skillIndex];
  const peers = selectedCategory.skills
    .map((s, skillIndex) => ({ name: s.name, group: s.group, skillIndex }))
    .filter((p) => p.skillIndex !== selected.skillIndex)
    .sort((a, b) => Number(b.group === selectedSkill.group) - Number(a.group === selectedSkill.group));

  const detail = {
    category: selectedCategory.title,
    tintIndex: selected.catIndex,
    group: selectedSkill.group,
    name: selectedSkill.name,
    level: selectedSkill.level,
    tier: levelTier(selectedSkill.level),
    tierLabel: levelLabels[levelTier(selectedSkill.level)],
    fitsText: fitsText(selectedSkill.roles),
    peers: peers.map((p) => ({
      name: p.name,
      select: () => setSelected({ catIndex: selected.catIndex, skillIndex: p.skillIndex }),
    })),
    openExplorer: () => setView("explorer"),
  };

  return {
    view,
    setView,
    role,
    setRole,
    query,
    setQuery,
    isLevelActive,
    toggleLevel,
    resultText,
    categories: result.categories,
    hits: result.hits,
    total: result.total,
    selected,
    detail,
  };
}
