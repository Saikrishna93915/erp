import type { ScreenshotEntry } from "../types/featureExplorer.types";

/**
 * Screenshot Registry
 * 
 * To add real ERP screenshots:
 * 1. Place the screenshot image inside: public/features-explorer/screenshots/<role>/<filename>.png
 * 2. Register the entry below with moduleId, sectionId, and image path.
 * 
 * If no image is mapped or found for a section, the system automatically falls back
 * to high-fidelity Interactive Demo Previews with zero code changes required!
 */
export const screenshotRegistry: ScreenshotEntry[] = [
  // Examples for future uploads:
  {
    moduleId: "administration",
    sectionId: "school-dashboard",
    roleId: "admin",
    image: "/media/Images/Smart School Management Dashboard.png",
    title: "School Administration Control Centre",
    description: "Real-time summary of campus admissions, today's attendance, fee collections, and active alerts.",
    caption: "Executive dashboard view for School Admin and Correspondent.",
  },
  {
    moduleId: "students",
    sectionId: "student-profiles",
    roleId: "admin",
    image: "/media/Images/School Automation Features Dashboard.png",
    title: "Student 360° Profile & Academic History",
    description: "Unified record containing student demographics, parent details, attendance summary, and exam performance.",
  },
  {
    moduleId: "id-cards",
    sectionId: "id-visual-designer",
    roleId: "admin",
    image: "/media/Images/Futuristic School Portal Network.png",
    title: "Interactive Student ID Card Designer",
    description: "Drag-and-drop template designer with dynamic field tags, QR verification barcodes, and batch print.",
  },
  {
    moduleId: "inventory",
    sectionId: "inv-pos-counter",
    roleId: "inventory",
    image: "/media/Images/Desktop&Mobile.png",
    title: "Store Counter Point of Sale (POS)",
    description: "Fast barcode item search, student admission lookup, multi-item cart, UPI/Cash, and 80mm receipt print.",
  },
];

export function findScreenshots(moduleId: string, sectionId?: string, roleId?: string): ScreenshotEntry[] {
  return screenshotRegistry.filter((entry) => {
    const matchModule = entry.moduleId === moduleId;
    const matchSection = !sectionId || entry.sectionId === sectionId;
    const matchRole = !roleId || roleId === "all" || !entry.roleId || entry.roleId === roleId;
    return matchModule && matchSection && matchRole;
  });
}
