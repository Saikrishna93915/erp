import {
  CheckCircle2,
  Users,
  Info,
  ShieldCheck,
  ArrowRight,
  ListChecks,
  ExternalLink,
} from "lucide-react";
import type { ExplorerModule, ExplorerSection } from "../types/featureExplorer.types";
import { explorerRoles } from "../data/roles";
import { cn } from "@/lib/utils";

interface CapabilityListProps {
  module: ExplorerModule;
  section: ExplorerSection;
  onSelectModule: (moduleId: string) => void;
  onSelectSection: (sectionId: string) => void;
}

export function CapabilityList({
  module,
  section,
  onSelectModule,
}: CapabilityListProps) {
  const Icon = section.icon || module.icon;

  // Filter roles that have access to this section
  const authorizedRoles = explorerRoles.filter((role) =>
    section.roles?.includes(role.id)
  );

  return (
    <div className="flex-1 rounded-2xl border border-ink/10 bg-white p-5 lg:p-6 shadow-xs flex flex-col justify-between">
      <div>
        {/* Module Breadcrumb & Status */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-3 mb-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-ink/60">
            <span>{module.name}</span>
            <span>/</span>
            <span className="text-violet-700 font-bold">{section.name}</span>
          </div>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
              section.availability === "available"
                ? "bg-emerald-100 text-emerald-800"
                : "bg-amber-100 text-amber-800"
            )}
          >
            {section.availability}
          </span>
        </div>

        {/* Section Header */}
        <div className="flex items-start gap-3.5 mb-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-700 text-white shadow-sm">
            <Icon className="h-6 w-6" />
          </span>
          <div>
            <h3 className="text-lg lg:text-xl font-extrabold text-navy-950">
              {section.name}
            </h3>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-ink/75 font-medium">
              {section.what}
            </p>
          </div>
        </div>

        {/* Stakeholders / Who Uses It */}
        <div className="rounded-xl bg-violet-50/60 border border-violet-100 p-3.5 mb-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-900 mb-1.5">
            <Users className="h-3.5 w-3.5 text-violet-700" />
            <span>Target Users & Roles</span>
          </div>
          <p className="text-xs text-navy-900 leading-snug font-medium mb-2.5">
            {section.who}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {authorizedRoles.map((role) => {
              const RoleIcon = role.icon;
              return (
                <span
                  key={role.id}
                  className="inline-flex items-center gap-1 rounded-md bg-white border border-violet-200/80 px-2 py-0.5 text-[11px] font-semibold text-navy-800 shadow-2xs"
                >
                  <RoleIcon className="h-3 w-3 text-violet-600" />
                  {role.shortTitle}
                </span>
              );
            })}
          </div>
        </div>

        {/* Tasks You Can Perform */}
        <div className="mb-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-900 mb-2">
            <ListChecks className="h-3.5 w-3.5 text-violet-600" />
            <span>Operational Tasks You Can Perform</span>
          </div>
          <ul className="space-y-2">
            {section.tasks.map((task, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-navy-800 leading-relaxed font-medium"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Operational Help & Value Note */}
        {section.help && (
          <div className="rounded-xl border border-ink/10 bg-ink/[0.02] p-3 mb-4 text-xs text-ink/80 flex items-start gap-2">
            <Info className="h-4 w-4 shrink-0 text-violet-600 mt-0.5" />
            <div>
              <span className="font-bold text-navy-950">Administrative Benefit: </span>
              {section.help}
            </div>
          </div>
        )}

        {/* Technical or Governance Note */}
        {section.note && (
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 mb-4 text-xs text-amber-900 flex items-start gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
            <div>
              <span className="font-bold">Governance & Isolation: </span>
              {section.note}
            </div>
          </div>
        )}
      </div>

      {/* Footer / Related Modules Jump */}
      <div className="pt-4 border-t border-ink/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-ink/60">Related Modules:</span>
          {section.relatedModuleIds?.map((relModId) => (
            <button
              key={relModId}
              type="button"
              onClick={() => onSelectModule(relModId)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:text-violet-900 hover:underline capitalize"
            >
              <span>{relModId}</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          ))}
        </div>

        <a
          href="/contact?topic=demo"
          className="inline-flex items-center gap-1.5 rounded-lg bg-violet-700 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-violet-800 transition"
        >
          <span>Schedule Live Demo</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
