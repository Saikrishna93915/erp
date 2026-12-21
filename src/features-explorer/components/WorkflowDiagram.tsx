import { useState } from "react";
import { ArrowRight, GitBranch, Sparkles } from "lucide-react";
import { educationalWorkflows } from "../data/workflows";
import { cn } from "@/lib/utils";

interface WorkflowDiagramProps {
  onSelectModuleAndSection: (moduleId: string, sectionId: string) => void;
}

export function WorkflowDiagram({ onSelectModuleAndSection }: WorkflowDiagramProps) {
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string>(
    educationalWorkflows[0]?.id || "academic-journey"
  );

  const activeWorkflow =
    educationalWorkflows.find((w) => w.id === selectedWorkflowId) ||
    educationalWorkflows[0];

  return (
    <div className="w-full rounded-2xl border border-ink/10 bg-white p-5 lg:p-7 shadow-xs">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-ink/10 pb-4 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-700">
            <GitBranch className="h-4 w-4" />
            <span>Integrated School Operations</span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-navy-950 mt-0.5">
            How IEP Schools ERP Modules Work Together
          </h3>
          <p className="text-xs text-ink/65 mt-0.5">
            Click any step to inspect the exact module screen and operational workflow.
          </p>
        </div>

        {/* Workflow Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-ink/10 bg-ink/[0.03] p-1">
          {educationalWorkflows.map((wf) => (
            <button
              key={wf.id}
              type="button"
              onClick={() => setSelectedWorkflowId(wf.id)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-bold transition",
                selectedWorkflowId === wf.id
                  ? "bg-violet-700 text-white shadow-xs"
                  : "text-navy-700 hover:text-navy-950 hover:bg-white"
              )}
            >
              {wf.title}
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs text-ink/70 font-semibold mb-3 flex items-center gap-1.5">
        <Sparkles className="h-3.5 w-3.5 text-violet-600" />
        <span>{activeWorkflow.tagline}</span>
      </div>

      {/* Horizontal Step Timeline on Desktop / Stacked on Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {activeWorkflow.steps.map((step) => (
          <button
            key={step.id}
            type="button"
            onClick={() => onSelectModuleAndSection(step.moduleId, step.sectionId)}
            className="group relative flex flex-col justify-between rounded-xl border border-ink/10 bg-[#FAFAFC] p-3.5 text-left transition hover:border-violet-500 hover:bg-violet-50/50 hover:shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-700 text-white text-[11px] font-extrabold shadow-2xs">
                  {step.stepNumber}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-violet-700 bg-violet-100/70 px-1.5 py-0.5 rounded">
                  {step.moduleId}
                </span>
              </div>

              <h4 className="text-xs font-bold text-navy-900 group-hover:text-violet-700 transition">
                {step.title}
              </h4>
              <p className="mt-1 text-[11px] leading-relaxed text-ink/70 line-clamp-3">
                {step.description}
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-ink/[0.06] pt-2 text-[10px] font-semibold text-violet-700 group-hover:text-violet-900">
              <span>Inspect Screen</span>
              <ArrowRight className="h-3 w-3 transform group-hover:translate-x-1 transition" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
