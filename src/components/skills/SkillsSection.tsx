import { useSkillsExplorer } from "./useSkillsExplorer";
import SkillsHeader from "./SkillsHeader";
import SkillsMapView from "./SkillsMapView";
import SkillsMatrixView from "./SkillsMatrixView";
import SkillsExplorerView from "./SkillsExplorerView";

const SkillsSection = () => {
  const explorer = useSkillsExplorer();

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="relative z-10" style={{ padding: "0 var(--st-gutter)" }}>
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
            detail={explorer.detail}
          />
        )}
        {explorer.view === "explorer" && (
          <SkillsExplorerView categories={explorer.categories} detail={explorer.detail} />
        )}
      </div>

      {explorer.view === "matrix" && (
        <div className="relative z-10">
          <SkillsMatrixView categories={explorer.categories} />
        </div>
      )}
    </section>
  );
};

export default SkillsSection;
