import { useTheme } from "@/hooks/useTheme";
import { useSkillsExplorer } from "./useSkillsExplorer";
import SkillsHeader from "./SkillsHeader";
import SkillsMapView from "./SkillsMapView";
import SkillsMatrixView from "./SkillsMatrixView";
import SkillsExplorerView from "./SkillsExplorerView";

const SkillsSection = () => {
  const { theme } = useTheme();
  const explorer = useSkillsExplorer();

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <SkillsHeader
          view={explorer.view}
          setView={explorer.setView}
          role={explorer.role}
          setRole={explorer.setRole}
          query={explorer.query}
          setQuery={explorer.setQuery}
          resultText={explorer.resultText}
          isLevelActive={explorer.isLevelActive}
          toggleLevel={explorer.toggleLevel}
        />

        {explorer.view === "map" && (
          <SkillsMapView
            categories={explorer.categories}
            hits={explorer.hits}
            total={explorer.total}
            theme={theme}
            detail={explorer.detail}
          />
        )}
        {explorer.view === "explorer" && (
          <SkillsExplorerView categories={explorer.categories} theme={theme} detail={explorer.detail} />
        )}
      </div>

      {explorer.view === "matrix" && (
        <div className="relative z-10">
          <SkillsMatrixView categories={explorer.categories} theme={theme} />
        </div>
      )}
    </section>
  );
};

export default SkillsSection;
