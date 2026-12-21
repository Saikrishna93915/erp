import { featureModules, features } from "@/content/modules";
import type { ExplorerModule, ExplorerSection } from "../types/featureExplorer.types";

/**
 * Maps each verified section to its realistic ERP operational tasks and assigned user roles.
 */
function inferRolesAndTasks(moduleId: string, sectionId: string, what: string, who: string, help: string): {
  roles: string[];
  tasks: string[];
  previewType: ExplorerSection["previewType"];
} {
  const whoLower = (who + " " + what).toLowerCase();
  const roles: string[] = ["admin"];

  if (whoLower.includes("principal") || whoLower.includes("owner") || whoLower.includes("management")) {
    roles.push("principal");
  }
  if (whoLower.includes("teacher") || whoLower.includes("faculty") || whoLower.includes("educator")) {
    roles.push("teacher");
  }
  if (whoLower.includes("student") || whoLower.includes("learner")) {
    roles.push("student");
  }
  if (whoLower.includes("parent") || whoLower.includes("guardian") || whoLower.includes("family")) {
    roles.push("parent");
  }
  if (whoLower.includes("accountant") || whoLower.includes("cashier") || whoLower.includes("fee") || moduleId === "finance") {
    roles.push("accountant");
  }
  if (whoLower.includes("librarian") || moduleId === "library") {
    roles.push("librarian");
  }
  if (whoLower.includes("driver") || whoLower.includes("transport") || moduleId === "transport") {
    roles.push("transport");
  }
  if (whoLower.includes("inventory") || whoLower.includes("store") || whoLower.includes("stock") || moduleId === "inventory") {
    roles.push("inventory");
  }

  // Generate realistic, actionable operational tasks from the verified feature description
  const tasks: string[] = [];
  if (help) {
    tasks.push(help);
  }
  if (what) {
    tasks.push(`Manage and configure ${what.toLowerCase().replace(/\.$/, "")}.`);
  }
  tasks.push(`Review real-time status and audit records with role-based access.`);
  tasks.push(`Export data to Excel / PDF for offline administration.`);

  // Determine preview UI archetype
  let previewType: ExplorerSection["previewType"] = "table";
  if (sectionId.includes("dashboard") || sectionId.includes("statistics") || sectionId.includes("insights")) {
    previewType = "dashboard";
  } else if (sectionId.includes("registration") || sectionId.includes("form") || sectionId.includes("create")) {
    previewType = "form";
  } else if (sectionId.includes("designer") || sectionId.includes("photo") || sectionId.includes("template")) {
    previewType = "designer";
  } else if (sectionId.includes("pos") || sectionId.includes("collection") || sectionId.includes("counter")) {
    previewType = "pos";
  } else if (sectionId.includes("location") || sectionId.includes("tracking") || sectionId.includes("bus")) {
    previewType = "tracking";
  } else if (sectionId.includes("report") || sectionId.includes("analytics") || sectionId.includes("risk")) {
    previewType = "analytics";
  }

  return { roles: Array.from(new Set(roles)), tasks, previewType };
}

export const explorerModules: ExplorerModule[] = featureModules.map((mod) => {
  const modSections: ExplorerSection[] = features
    .filter((feat) => feat.moduleId === mod.id)
    .map((feat) => {
      const { roles, tasks, previewType } = inferRolesAndTasks(
        mod.id,
        feat.id,
        feat.what,
        feat.who,
        feat.help
      );

      return {
        id: feat.id,
        moduleId: mod.id,
        name: feat.name,
        icon: feat.icon,
        availability: feat.availability,
        what: feat.what,
        who: feat.who,
        help: feat.help,
        tasks,
        roles,
        note: feat.note,
        previewType,
        relatedModuleIds: [
          mod.id === "students" ? "academics" : "students",
          mod.id === "finance" ? "inventory" : "finance",
        ].filter((id) => id !== mod.id),
      };
    });

  const allRolesInModule = Array.from(
    new Set(modSections.flatMap((sec) => sec.roles))
  );

  return {
    id: mod.id,
    name: mod.name,
    tagline: mod.tagline,
    description: mod.description,
    icon: mod.icon,
    availability: mod.availability,
    sections: modSections,
    roles: allRolesInModule.length > 0 ? allRolesInModule : ["admin"],
  };
});
