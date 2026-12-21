import type { ExplorerModule, ExplorerSection, FeatureSearchParams } from "../types/featureExplorer.types";

export interface SearchMatchResult {
  module: ExplorerModule;
  sections: ExplorerSection[];
  totalMatches: number;
}

export function searchFeatures(
  modules: ExplorerModule[],
  params: FeatureSearchParams
): SearchMatchResult[] {
  const queryClean = params.query.trim().toLowerCase();
  const targetRole = params.roleId;
  const targetStatus = params.status;
  const targetModuleId = params.moduleId;

  return modules
    .map((mod) => {
      // Filter by target module if specified
      if (targetModuleId && mod.id !== targetModuleId) {
        return null;
      }

      // Filter module sections
      const matchingSections = mod.sections.filter((sec) => {
        // Status filter
        if (targetStatus !== "all" && sec.availability !== targetStatus) {
          return false;
        }

        // Role filter
        if (targetRole !== "all" && !sec.roles.includes(targetRole)) {
          return false;
        }

        // Query search
        if (!queryClean) {
          return true;
        }

        const searchableText = [
          mod.name,
          mod.tagline,
          sec.name,
          sec.what,
          sec.who,
          sec.help,
          sec.tasks.join(" "),
          sec.roles.join(" "),
        ]
          .join(" ")
          .toLowerCase();

        return searchableText.includes(queryClean);
      });

      if (matchingSections.length === 0) {
        return null;
      }

      return {
        module: mod,
        sections: matchingSections,
        totalMatches: matchingSections.length,
      };
    })
    .filter((res): res is SearchMatchResult => res !== null);
}
