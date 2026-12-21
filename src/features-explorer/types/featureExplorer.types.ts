import type { LucideIcon } from "lucide-react";
import type { Availability } from "@/content/types";

export type { Availability };

export interface ExplorerRole {
  id: string;
  name: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
  badgeTone: "violet" | "indigo" | "emerald" | "amber" | "sky" | "rose" | "teal";
}

export interface SectionTask {
  id: string;
  title: string;
  description?: string;
}

export interface ExplorerSection {
  id: string;
  moduleId: string;
  name: string;
  icon: LucideIcon;
  availability: Availability;
  what: string;
  who: string;
  help: string;
  tasks: string[];
  roles: string[];
  note?: string;
  relatedModuleIds?: string[];
  previewType?: "dashboard" | "table" | "form" | "designer" | "pos" | "tracking" | "analytics";
}

export interface ExplorerModule {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  availability: Availability;
  sections: ExplorerSection[];
  roles: string[];
}

export interface ScreenshotEntry {
  moduleId: string;
  sectionId: string;
  roleId?: string;
  image: string;
  title: string;
  description: string;
  caption?: string;
}

export interface WorkflowStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  moduleId: string;
  sectionId: string;
  roleId: string;
}

export interface WorkflowDiagramItem {
  id: string;
  title: string;
  tagline: string;
  steps: WorkflowStep[];
}

export interface FeatureSearchParams {
  query: string;
  status: "all" | Availability;
  roleId: string | "all";
  moduleId?: string;
}
