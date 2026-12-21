# IEP Schools ERP — Interactive Features Explorer Documentation

## Overview

The **Interactive Features Explorer** is a product-experience module built inside the official IEP Schools ERP website (`iep-schools-website`). It provides an interactive showcase of all **13 core ERP modules** and **81+ verified capability sections**, allowing school owners, principals, administrators, teachers, accountants, and parents to explore the system without logging in or accessing private student records.

---

## 1. Directory Structure

All Explorer code is organized under `src/features-explorer/`:

```
src/features-explorer/
├── types/
│   └── featureExplorer.types.ts     # TypeScript models for modules, sections, roles, screenshots, workflows
├── data/
│   ├── modules.ts                  # 13 verified ERP modules & enriched capability sections
│   ├── roles.ts                    # 9 verified ERP user roles with icons and badges
│   ├── permissions.ts              # Role capabilities, permissions summaries, and isolation notes
│   ├── navigation.ts               # Module category groups
│   ├── screenshots.ts              # Centralized screenshot registry & lookup helper
│   └── workflows.ts                # Cross-module operational workflow diagrams
├── utils/
│   ├── featureSearch.ts            # Multi-field search algorithm (modules, sections, tasks, roles)
│   └── featurePermissions.ts       # Role filtering and section authorization helpers
├── hooks/
│   └── useFeatureExplorer.ts       # State management and URL query param synchronization
└── components/
    ├── FeaturesExplorer.tsx        # Master orchestrator component
    ├── RoleSelector.tsx            # Role filter pill bar
    ├── SearchFeatures.tsx          # Real-time search input with status toggles
    ├── ModuleOverview.tsx          # 13 clickable module overview cards
    ├── ModuleNavigation.tsx        # Left panel: Module tree & nested sections
    ├── CapabilityList.tsx          # Center panel: What it does, who uses it, actionable tasks
    ├── FeaturePreview.tsx          # Right panel: Screenshot or interactive demo mockup
    ├── ScreenshotGallery.tsx       # Thumbnail switcher and fullscreen lightbox zoom
    └── WorkflowDiagram.tsx         # Visual interactive workflow timeline
```

---

## 2. Core Interactive Features

### 2.1 Three-Panel Explorer Layout
* **Left Panel (Navigation):** Shows all 13 modules and expands to show verified nested sections with active indicators.
* **Center Panel (Capabilities & Tasks):** Displays the section breadcrumb, title, "what it does" summary, target users/stakeholders, actionable task list, role badges, administrative value notes, and quick links to related modules.
* **Right Panel (Screen Preview):** Shows either:
  1. A verified live screen capture if registered in `screenshots.ts` (with fullscreen lightbox).
  2. An interactive, high-fidelity demo mockup (Dashboard, Registry Table, ID Card Designer, Store POS Counter, Fleet GPS Telemetry, or AI Performance Advisory) clearly labeled as demonstration preview.

### 2.2 Role-Based Exploration
Visitors can filter the explorer by 9 verified roles:
1. **Administrator**
2. **Principal / Owner**
3. **Teacher / Faculty**
4. **Student**
5. **Parent / Guardian**
6. **Accountant / Cashier**
7. **Librarian**
8. **Transport / Fleet Staff**
9. **Storekeeper / Inventory Staff**

Selecting a role dynamically filters the modules, sections, and operational tasks to only show what is accessible to that role in the ERP.

### 2.3 Cross-Module Educational Workflows
Interactive visual timelines illustrating how different modules connect:
* **Student Academic Lifecycle:** Admissions → ID Card Studio → Class Timetable → Daily Attendance → Exams & Grading.
* **Tuition Fees & Campus Store:** Fee Master → Counter Collection → Store Procurement (GRN) → POS Sale → Audits.
* **Campus Safety & Communication:** Bus Route Mapping → Live GPS Telemetry → WhatsApp Broadcasts → AI Advisory.

Clicking any workflow step immediately focuses that module and section in the 3-panel explorer.

### 2.4 URL Query Parameter Synchronization
The explorer keeps browser URLs in sync (`/features?module=id-cards&section=id-visual-designer&role=admin`). Users can bookmark or share direct links, and browser back/forward buttons work seamlessly.

---

## 3. How to Upload & Register Real ERP Screenshots

The project owner can easily attach real ERP screenshots without modifying React components:

1. Save your screenshot image file (PNG or WebP) inside:
   ```
   public/features-explorer/screenshots/<role>/<filename>.png
   ```
   *(e.g., `public/features-explorer/screenshots/admin/school-dashboard.png`)*

2. Open `src/features-explorer/data/screenshots.ts` and add an entry to `screenshotRegistry`:
   ```ts
   {
     moduleId: "administration",
     sectionId: "school-dashboard",
     roleId: "admin",
     image: "/features-explorer/screenshots/admin/school-dashboard.png",
     title: "School Administration Control Centre",
     description: "Real-time summary of campus admissions, today's attendance, fee collections, and active alerts.",
     caption: "Executive dashboard view for School Admin and Correspondent.",
   }
   ```

3. When a screenshot is registered, the explorer automatically switches from the interactive demo mockup to the real screenshot gallery with full-screen zoom and thumbnail navigation.
