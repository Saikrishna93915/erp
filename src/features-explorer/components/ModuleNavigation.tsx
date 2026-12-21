import { ChevronRight, Layers } from "lucide-react";
import type { ExplorerModule, ExplorerSection } from "../types/featureExplorer.types";
import { cn } from "@/lib/utils";

interface ModuleNavigationProps {
  modules: ExplorerModule[];
  activeModuleId: string;
  activeSectionId: string;
  onSelectModule: (moduleId: string) => void;
  onSelectSection: (sectionId: string) => void;
  selectedRole: string;
}

export function ModuleNavigation({
  modules,
  activeModuleId,
  activeSectionId,
  onSelectModule,
  onSelectSection,
  selectedRole,
}: ModuleNavigationProps) {
  return (
    <aside className="w-full lg:w-72 xl:w-80 shrink-0 rounded-2xl border border-ink/10 bg-white p-3 shadow-xs">
      <div className="flex items-center justify-between border-b border-ink/10 pb-3 px-2">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-violet-600" />
          <span className="text-xs font-bold uppercase tracking-wider text-navy-900">
            ERP Modules & Options
          </span>
        </div>
        <span className="text-[11px] font-semibold text-ink/50">
          {modules.length} Modules
        </span>
      </div>

      <nav className="mt-2 space-y-1.5 max-h-[620px] overflow-y-auto pr-1 text-sm custom-scrollbar">
        {modules.map((mod) => {
          const Icon = mod.icon;
          const isModActive = mod.id === activeModuleId;

          // Filter sections if role is selected
          const visibleSections: ExplorerSection[] = selectedRole === "all"
            ? mod.sections
            : mod.sections.filter((s) => s.roles.includes(selectedRole));

          if (selectedRole !== "all" && visibleSections.length === 0) {
            return null;
          }

          return (
            <div key={mod.id} className="rounded-xl overflow-hidden transition">
              {/* Module Accordion Header */}
              <button
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className={cn(
                  "flex w-full items-center justify-between px-3 py-2 text-left rounded-xl transition text-xs font-bold",
                  isModActive
                    ? "bg-violet-700 text-white shadow-xs"
                    : "text-navy-900 hover:bg-violet-50/70"
                )}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      isModActive ? "text-white" : "text-violet-600"
                    )}
                  />
                  <span className="truncate">{mod.name}</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.2 text-[10px] font-semibold",
                      isModActive
                        ? "bg-white/20 text-white"
                        : "bg-ink/[0.05] text-ink/60"
                    )}
                  >
                    {visibleSections.length}
                  </span>
                  <ChevronRight
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      isModActive ? "rotate-90 text-white" : "text-ink/40"
                    )}
                  />
                </div>
              </button>

              {/* Sub-sections tree (visible when module is active) */}
              {isModActive && visibleSections.length > 0 && (
                <div className="mt-1 ml-4 pl-2 border-l-2 border-violet-200 space-y-0.5 py-1">
                  {visibleSections.map((sec) => {
                    const isSecActive = sec.id === activeSectionId;
                    const SecIcon = sec.icon;

                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => onSelectSection(sec.id)}
                        className={cn(
                          "flex w-full items-center justify-between px-2.5 py-1.5 rounded-lg text-left text-xs transition",
                          isSecActive
                            ? "bg-violet-100/90 text-violet-900 font-bold shadow-2xs"
                            : "text-navy-800 hover:bg-violet-50 hover:text-violet-700 font-medium"
                        )}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <SecIcon
                            className={cn(
                              "h-3.5 w-3.5 shrink-0",
                              isSecActive ? "text-violet-700" : "text-ink/40"
                            )}
                          />
                          <span className="truncate">{sec.name}</span>
                        </div>
                        {sec.availability !== "available" && (
                          <span className="shrink-0 text-[9px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-1 rounded">
                            {sec.availability}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
