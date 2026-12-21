import { UserCheck } from "lucide-react";
import { explorerRoles } from "../data/roles";
import { cn } from "@/lib/utils";

interface RoleSelectorProps {
  selectedRole: string;
  onSelectRole: (roleId: string) => void;
}

export function RoleSelector({ selectedRole, onSelectRole }: RoleSelectorProps) {
  return (
    <div className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-3">
        <div className="flex items-center gap-2">
          <UserCheck className="h-4 w-4 text-violet-600" />
          <span className="text-xs font-bold uppercase tracking-wider text-navy-900">
            Explore By Stakeholder Role
          </span>
          <span className="text-xs text-ink/60">
            (Filter capabilities accessible to this role)
          </span>
        </div>
        {selectedRole !== "all" && (
          <button
            onClick={() => onSelectRole("all")}
            className="text-xs font-semibold text-violet-600 hover:text-violet-800 underline self-start sm:self-auto"
          >
            Reset to All Roles
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onSelectRole("all")}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all border",
            selectedRole === "all"
              ? "bg-violet-700 text-white border-violet-700 shadow-sm"
              : "bg-white text-navy-800 border-ink/15 hover:border-violet-300 hover:bg-violet-50/50"
          )}
        >
          <span>All Capabilities</span>
        </button>

        {explorerRoles.map((role) => {
          const Icon = role.icon;
          const isSelected = selectedRole === role.id;

          return (
            <button
              key={role.id}
              type="button"
              onClick={() => onSelectRole(role.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all border",
                isSelected
                  ? "bg-violet-700 text-white border-violet-700 shadow-sm ring-2 ring-violet-200"
                  : "bg-white text-navy-800 border-ink/15 hover:border-violet-300 hover:bg-violet-50/50"
              )}
              title={role.description}
            >
              <Icon className={cn("h-3.5 w-3.5", isSelected ? "text-white" : "text-violet-600")} />
              <span>{role.shortTitle}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
