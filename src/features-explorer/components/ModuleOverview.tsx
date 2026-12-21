import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ExplorerModule } from "../types/featureExplorer.types";
import { cn } from "@/lib/utils";

interface ModuleOverviewProps {
  modules: ExplorerModule[];
  activeModuleId: string;
  onSelectModule: (moduleId: string) => void;
}

export function ModuleOverview({
  modules,
  activeModuleId,
  onSelectModule,
}: ModuleOverviewProps) {
  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 mb-4">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-violet-700">
            IEP Schools ERP Ecosystem
          </h2>
          <p className="text-base sm:text-lg font-bold text-navy-950">
            Explore All 22 Production Modules
          </p>
        </div>
        <span className="text-xs text-ink/60 font-medium">
          Click any module to inspect sections & screen previews
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
        {modules.map((mod, index) => {
          const Icon = mod.icon;
          const isActive = mod.id === activeModuleId;

          return (
            <motion.button
              key={mod.id}
              id={`module-${mod.id}`}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.025, 0.4), duration: 0.35, ease: "easeOut" }}
              whileHover={{ y: -3, transition: { duration: 0.15 } }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectModule(mod.id)}
              className={cn(
                "group relative flex flex-col justify-between rounded-2xl p-3.5 text-left transition-all border scroll-mt-24",
                isActive
                  ? "border-violet-600 bg-violet-50/95 shadow-md ring-2 ring-violet-500/50 shadow-violet-500/10 scale-[1.02]"
                  : "border-ink/10 bg-white hover:border-violet-300 hover:shadow-sm hover:bg-violet-50/20"
              )}
            >
              <div className="flex items-start justify-between">
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-xl transition",
                    isActive
                      ? "bg-violet-700 text-white shadow-xs"
                      : "bg-violet-100/70 text-violet-700 group-hover:bg-violet-700 group-hover:text-white"
                  )}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span
                  className={cn(
                    "text-[10px] font-bold px-1.5 py-0.5 rounded-md transition",
                    isActive
                      ? "text-violet-800 bg-violet-200/80 ring-1 ring-violet-400/50"
                      : "text-ink/50 bg-ink/[0.04]"
                  )}
                >
                  {isActive ? "Active" : `${mod.sections.length} sec`}
                </span>
              </div>

              <div className="mt-2.5">
                <h3 className="text-xs font-bold leading-tight text-navy-900 group-hover:text-violet-700 line-clamp-1">
                  {mod.name}
                </h3>
                <p className="mt-1 text-[11px] leading-snug text-ink/65 line-clamp-2">
                  {mod.tagline}
                </p>
              </div>

              <div className="mt-2.5 flex items-center justify-between border-t border-ink/[0.06] pt-2 text-[10px] font-semibold text-violet-700">
                <span className="capitalize">{mod.availability}</span>
                <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
