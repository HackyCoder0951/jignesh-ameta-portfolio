import { skillCategories, skillIconMap, getSkillLevel, categoryAccents } from "@/data/skills";
import SkillsRadarChart from "./SkillsRadarChart";

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-heading gradient-text">Skills & Expertise</h2>
          <p className="section-subheading mx-auto">
            A comprehensive toolkit built through hands-on experience in system administration,
            backend development, and infrastructure management.
          </p>
        </div>

        {/* Radar Chart Summary */}
        <div className="max-w-xl mx-auto mb-16">
          <SkillsRadarChart />
        </div>

        {/* Skills Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const accent = categoryAccents[index % categoryAccents.length];
            const [fromClass, toClass, textClass, borderClass] = accent.split(" ");
            return (
              <div
                key={category.title}
                className={`glass-card-hover p-5 bg-gradient-to-b ${fromClass} ${toClass} border ${borderClass}`}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-xl bg-background/50 ${textClass}`}>
                    <category.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
                </div>

                {/* Skills as progress bars */}
                <div className="space-y-4">
                  {category.skills.map((skill) => {
                    const Icon = skillIconMap[skill.name];
                    const skillLevel = getSkillLevel(skill.level);
                    return (
                      <div key={skill.name} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            {Icon && <Icon className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />}
                            <span className="text-foreground font-medium text-sm truncate">{skill.name}</span>
                          </div>
                          <span className="text-xs text-muted-foreground flex-shrink-0">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-background/60 overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${skillLevel.barColor}`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
