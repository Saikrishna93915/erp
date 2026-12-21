import { roleCapabilitySummaries } from "../data/permissions";
import type { ExplorerModule, ExplorerSection } from "../types/featureExplorer.types";

export function getRoleSummary(roleId: string) {
  return roleCapabilitySummaries[roleId] ?? null;
}

export function isSectionAllowedForRole(section: ExplorerSection, roleId: string): boolean {
  if (roleId === "all" || roleId === "admin") return true;
  return section.roles.includes(roleId);
}

export function isModuleAllowedForRole(module: ExplorerModule, roleId: string): boolean {
  if (roleId === "all" || roleId === "admin") return true;
  const summary = roleCapabilitySummaries[roleId];
  if (summary && summary.allowedModuleIds.includes(module.id)) return true;
  return module.sections.some((sec) => sec.roles.includes(roleId));
}
