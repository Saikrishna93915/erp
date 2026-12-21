import { motion } from "framer-motion";
import { useFeatureExplorer } from "../hooks/useFeatureExplorer";
import { RoleSelector } from "./RoleSelector";
import { SearchFeatures } from "./SearchFeatures";
import { ModuleOverview } from "./ModuleOverview";
import { ModuleNavigation } from "./ModuleNavigation";
import { CapabilityList } from "./CapabilityList";
import { FeaturePreview } from "./FeaturePreview";
import { WorkflowDiagram } from "./WorkflowDiagram";
import { Reveal } from "@/components/ui/Reveal";
import { AlertCircle } from "lucide-react";

export function FeaturesExplorer() {
  const {
    modules,
    searchResults,
    activeModule,
    activeSection,
    selectedRole,
    selectedStatus,
    searchQuery,
    selectModule,
    selectSection,
    selectRole,
    selectStatus,
    handleSearchChange,
    clearFilters,
  } = useFeatureExplorer();

  const totalMatches = searchResults.reduce(
    (sum, item) => sum + item.totalMatches,
    0
  );

  const handleSelectModuleAndScroll = (modId: string) => {
    selectModule(modId);
    // Smooth scroll down to the 3-panel explorer
    setTimeout(() => {
      const explorerEl = document.getElementById("interactive-explorer-panel");
      if (explorerEl) {
        const yOffset = -90;
        const y = explorerEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 60);
  };

  const handleSelectModuleAndSection = (modId: string, secId: string) => {
    selectModule(modId);
    selectSection(secId);
    // Smooth scroll down to the 3-panel explorer
    setTimeout(() => {
      const explorerEl = document.getElementById("interactive-explorer-panel");
      if (explorerEl) {
        const yOffset = -90;
        const y = explorerEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 60);
  };

  return (
    <div className="space-y-8 w-full">
      {/* Search and Role Filter Bar */}
      <Reveal delay={40}>
        <div className="rounded-2xl border border-ink/10 bg-white p-4 lg:p-5 shadow-xs space-y-4">
          <SearchFeatures
            query={searchQuery}
            onQueryChange={handleSearchChange}
            status={selectedStatus}
            onStatusChange={selectStatus}
            totalMatches={totalMatches}
          />
          <div className="border-t border-ink/10 pt-3">
            <RoleSelector
              selectedRole={selectedRole}
              onSelectRole={selectRole}
            />
          </div>
        </div>
      </Reveal>

      {/* 22 Module Cards Grid (Clickable with entrance animation) */}
      <Reveal delay={80}>
        <ModuleOverview
          modules={modules}
          activeModuleId={activeModule.id}
          onSelectModule={handleSelectModuleAndScroll}
        />
      </Reveal>

      {/* 3-Panel Interactive Explorer Anchor */}
      <div id="interactive-explorer-panel" className="scroll-mt-24">
        <Reveal delay={120}>
          {totalMatches === 0 ? (
            <div className="rounded-2xl border border-dashed border-ink/20 bg-white p-10 text-center">
              <AlertCircle className="mx-auto h-8 w-8 text-ink/40 mb-2" />
              <h3 className="text-sm font-bold text-navy-950">
                No matching ERP capabilities found
              </h3>
              <p className="text-xs text-ink/60 mt-1 max-w-sm mx-auto">
                We couldn't find any section matching "{searchQuery}" under the selected role and status filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-3 inline-flex items-center rounded-lg bg-violet-700 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-violet-800 transition"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-4 items-stretch">
              {/* LEFT PANEL: Module & Section Navigation */}
              <ModuleNavigation
                modules={searchResults.map((sr) => sr.module)}
                activeModuleId={activeModule.id}
                activeSectionId={activeSection.id}
                onSelectModule={selectModule}
                onSelectSection={selectSection}
                selectedRole={selectedRole}
              />

              {/* CENTER PANEL: Active Section Details & Tasks with cross-fade animation */}
              <motion.div
                key={`cap-${activeModule.id}-${activeSection.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="flex-1 min-w-0 flex flex-col"
              >
                <CapabilityList
                  module={activeModule}
                  section={activeSection}
                  onSelectModule={selectModule}
                  onSelectSection={selectSection}
                />
              </motion.div>

              {/* RIGHT PANEL: Screen Capture or Interactive Demo Mockup with cross-fade animation */}
              <motion.div
                key={`prev-${activeModule.id}-${activeSection.id}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="w-full lg:w-[380px] xl:w-[440px] shrink-0 flex flex-col"
              >
                <FeaturePreview
                  module={activeModule}
                  section={activeSection}
                  selectedRole={selectedRole}
                />
              </motion.div>
            </div>
          )}
        </Reveal>
      </div>

      {/* SECTION 12: Integrated Workflows Diagram */}
      <Reveal delay={160}>
        <WorkflowDiagram
          onSelectModuleAndSection={handleSelectModuleAndSection}
        />
      </Reveal>
    </div>
  );
}
