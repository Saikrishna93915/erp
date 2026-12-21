import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import { explorerModules } from "../data/modules";
import { searchFeatures } from "../utils/featureSearch";
import type {
  Availability,
  ExplorerModule,
  ExplorerSection,
} from "../types/featureExplorer.types";

/**
 * Extracts the target module ID from either query params (?module=xyz or ?mod=xyz)
 * or location hash (#module-xyz, #module_xyz, #module xyz, or #xyz).
 */
function resolveModuleFromUrl(searchParams: URLSearchParams, hash: string): string {
  // 1. Check query parameter ?module=xyz or ?mod=xyz
  const queryMod = searchParams.get("module") || searchParams.get("mod");
  if (queryMod) {
    const q = queryMod.trim().toLowerCase();
    const match = explorerModules.find((m) =>
      m.id.toLowerCase() === q ||
      m.name.toLowerCase() === q ||
      m.id.toLowerCase().replace(/[-_ ]/g, "") === q.replace(/[-_ ]/g, "")
    );
    if (match) return match.id;
  }

  // 2. Check hash (#module-xyz, #module_xyz, #module xyz, #xyz)
  if (hash) {
    const cleanHash = decodeURIComponent(hash).replace(/^#/, "").trim().toLowerCase();
    if (cleanHash && cleanHash !== "interactive-explorer-panel" && cleanHash !== "all-modules") {
      const stripped = cleanHash.replace(/^module[-_ ]*/, "");
      const match = explorerModules.find((m) =>
        m.id.toLowerCase() === stripped ||
        m.name.toLowerCase() === stripped ||
        m.id.toLowerCase().replace(/[-_ ]/g, "") === stripped.replace(/[-_ ]/g, "")
      );
      if (match) return match.id;
    }
  }

  return "";
}

export function useFeatureExplorer() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  // Read initial params from URL
  const initialModuleId = resolveModuleFromUrl(searchParams, location.hash) || explorerModules[0]?.id || "administration";
  const initialSectionId = searchParams.get("section") || "";
  const initialRoleId = searchParams.get("role") || "all";
  const initialStatus = (searchParams.get("status") as Availability | "all") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [activeModuleId, setActiveModuleId] = useState<string>(initialModuleId);
  const [activeSectionId, setActiveSectionId] = useState<string>(initialSectionId);
  const [selectedRole, setSelectedRole] = useState<string>(initialRoleId);
  const [selectedStatus, setSelectedStatus] = useState<"all" | Availability>(initialStatus);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);

  // Sync state changes with URL query parameters
  const updateUrl = useCallback(
    (moduleId: string, sectionId: string, role: string, status: string, q: string) => {
      const nextParams = new URLSearchParams();
      if (moduleId) nextParams.set("module", moduleId);
      if (sectionId) nextParams.set("section", sectionId);
      if (role && role !== "all") nextParams.set("role", role);
      if (status && status !== "all") nextParams.set("status", status);
      if (q.trim()) nextParams.set("q", q.trim());
      setSearchParams(nextParams, { replace: true });
    },
    [setSearchParams]
  );

  const scrollTimersRef = useRef<NodeJS.Timeout[]>([]);

  // Robust smooth scroll helper to bring the 3-panel explorer into view below sticky navbar
  const scrollToExplorer = useCallback((_targetModId?: string) => {
    // Clear any previous scroll retries
    scrollTimersRef.current.forEach(clearTimeout);
    scrollTimersRef.current = [];

    const performScroll = () => {
      const target = document.getElementById("interactive-explorer-panel");

      if (target) {
        const yOffset = -90; // offset for sticky navbar height (~68px) + breathing room
        const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    };

    // Staggered retries to account for initial layout, image loading,
    // and mobile drawer exit transition (300ms)
    performScroll();
    const t1 = setTimeout(performScroll, 120);
    const t2 = setTimeout(performScroll, 350);
    const t3 = setTimeout(performScroll, 600);
    scrollTimersRef.current = [t1, t2, t3];
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      scrollTimersRef.current.forEach(clearTimeout);
    };
  }, []);

  // Computed search and filtered results
  const searchResults = useMemo(() => {
    return searchFeatures(explorerModules, {
      query: searchQuery,
      status: selectedStatus,
      roleId: selectedRole,
    });
  }, [searchQuery, selectedStatus, selectedRole]);

  // Active module resolved object
  const activeModule: ExplorerModule = useMemo(() => {
    const found = explorerModules.find((m) => m.id === activeModuleId);
    return found || explorerModules[0];
  }, [activeModuleId]);

  // Active section resolved object
  const activeSection: ExplorerSection = useMemo(() => {
    if (activeSectionId) {
      const found = activeModule.sections.find((s) => s.id === activeSectionId);
      if (found) return found;
    }
    return activeModule.sections[0] || ({} as ExplorerSection);
  }, [activeModule, activeSectionId]);

  // Ensure activeSectionId is set when activeModule changes
  useEffect(() => {
    if (!activeSectionId || !activeModule.sections.some((s) => s.id === activeSectionId)) {
      if (activeModule.sections[0]) {
        setActiveSectionId(activeModule.sections[0].id);
      }
    }
  }, [activeModule, activeSectionId]);

  // Watch URL changes (e.g. from navbar clicks, direct links, or mobile drawer selections)
  const lastProcessedUrlRef = useRef<string>("");
  useEffect(() => {
    const currentUrlSig = `${location.pathname}?${location.search}${location.hash}`;
    if (lastProcessedUrlRef.current === currentUrlSig) return;
    lastProcessedUrlRef.current = currentUrlSig;

    const matchedModId = resolveModuleFromUrl(searchParams, location.hash);
    if (matchedModId) {
      setActiveModuleId(matchedModId);
      const targetMod = explorerModules.find((m) => m.id === matchedModId);
      const targetSec = searchParams.get("section") || targetMod?.sections[0]?.id || "";
      if (targetSec) {
        setActiveSectionId(targetSec);
      }
      // Smooth scroll down to the explorer area with staggered retries
      scrollToExplorer(matchedModId);
    } else if (
      location.hash === "#interactive-explorer-panel" ||
      location.hash.startsWith("#module")
    ) {
      scrollToExplorer();
    }
  }, [location.pathname, location.search, location.hash, searchParams, scrollToExplorer]);

  // Listen to instant custom events from navbar or external links
  useEffect(() => {
    const onSelectModuleEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ moduleId: string; sectionId?: string }>;
      const targetId = customEvent.detail?.moduleId;
      if (targetId) {
        const targetMod = explorerModules.find((m) => m.id === targetId);
        if (targetMod) {
          setActiveModuleId(targetId);
          const firstSection = customEvent.detail?.sectionId || targetMod.sections[0]?.id || "";
          setActiveSectionId(firstSection);
          updateUrl(targetId, firstSection, selectedRole, selectedStatus, searchQuery);
          scrollToExplorer(targetId);
        }
      }
    };

    window.addEventListener("iep:select-module", onSelectModuleEvent);
    return () => window.removeEventListener("iep:select-module", onSelectModuleEvent);
  }, [selectedRole, selectedStatus, searchQuery, updateUrl, scrollToExplorer]);

  // Handlers
  const selectModule = useCallback(
    (moduleId: string) => {
      setActiveModuleId(moduleId);
      const targetMod = explorerModules.find((m) => m.id === moduleId);
      const firstSectionId = targetMod?.sections[0]?.id || "";
      setActiveSectionId(firstSectionId);
      updateUrl(moduleId, firstSectionId, selectedRole, selectedStatus, searchQuery);
    },
    [selectedRole, selectedStatus, searchQuery, updateUrl]
  );

  const selectSection = useCallback(
    (sectionId: string) => {
      setActiveSectionId(sectionId);
      updateUrl(activeModuleId, sectionId, selectedRole, selectedStatus, searchQuery);
    },
    [activeModuleId, selectedRole, selectedStatus, searchQuery, updateUrl]
  );

  const selectRole = useCallback(
    (roleId: string) => {
      setSelectedRole(roleId);
      updateUrl(activeModuleId, activeSectionId, roleId, selectedStatus, searchQuery);
    },
    [activeModuleId, activeSectionId, selectedStatus, searchQuery, updateUrl]
  );

  const selectStatus = useCallback(
    (status: "all" | Availability) => {
      setSelectedStatus(status);
      updateUrl(activeModuleId, activeSectionId, selectedRole, status, searchQuery);
    },
    [activeModuleId, activeSectionId, selectedRole, searchQuery, updateUrl]
  );

  const handleSearchChange = useCallback(
    (q: string) => {
      setSearchQuery(q);
      updateUrl(activeModuleId, activeSectionId, selectedRole, selectedStatus, q);
    },
    [activeModuleId, activeSectionId, selectedRole, selectedStatus, updateUrl]
  );

  const clearFilters = useCallback(() => {
    setSelectedRole("all");
    setSelectedStatus("all");
    setSearchQuery("");
    updateUrl(activeModuleId, activeSectionId, "all", "all", "");
  }, [activeModuleId, activeSectionId, updateUrl]);

  return {
    modules: explorerModules,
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
    scrollToExplorer,
  };
}
