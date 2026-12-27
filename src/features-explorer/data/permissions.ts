export interface RoleCapabilitySummary {
  roleId: string;
  roleTitle: string;
  allowedModuleIds: string[];
  keyCapabilities: string[];
  restrictedNotice?: string;
}

export const roleCapabilitySummaries: Record<string, RoleCapabilitySummary> = {
  admin: {
    roleId: "admin",
    roleTitle: "Administrator",
    allowedModuleIds: [
      "administration",
      "students",
      "academics",
      "attendance",
      "exams",
      "finance",
      "id-cards",
      "inventory",
      "transport",
      "communication",
      "ai",
      "library",
      "platform",
    ],
    keyCapabilities: [
      "Manage all campus settings, staff user accounts, and role permissions",
      "Oversee admissions, fee ledgers, and academic calendar configuration",
      "Issue batch Student ID cards and verify tamper-proof QR codes",
      "Review campus-wide audit trails and export government compliance data",
    ],
  },
  principal: {
    roleId: "principal",
    roleTitle: "Principal / School Owner",
    allowedModuleIds: [
      "administration",
      "students",
      "academics",
      "attendance",
      "exams",
      "finance",
      "transport",
      "communication",
      "ai",
      "platform",
    ],
    keyCapabilities: [
      "School-wide operational indicators, teacher assignments, and timetable master",
      "Track at-risk students, examination results, and class performance trends",
      "Authorize broadcast announcements, circulars, and emergency school alerts",
      "Review high-level fee collection analytics without daily cash drawer entries",
    ],
  },
  teacher: {
    roleId: "teacher",
    roleTitle: "Teacher / Faculty",
    allowedModuleIds: [
      "academics",
      "attendance",
      "exams",
      "communication",
      "ai",
    ],
    keyCapabilities: [
      "Mark daily student attendance for assigned class sections",
      "Enter subject marks, continuous assessments, and term report cards",
      "Upload study materials, homework assignments, and lesson plans",
      "Send parent messages and request parent-teacher meetings",
    ],
    restrictedNotice: "Teachers cannot modify school fee structures, system settings, or other classes' records.",
  },
  student: {
    roleId: "student",
    roleTitle: "Student",
    allowedModuleIds: [
      "academics",
      "attendance",
      "exams",
      "library",
      "communication",
    ],
    keyCapabilities: [
      "View personalized class timetable, teacher syllabus notes, and homework",
      "Track attendance percentage and exam schedule timetable",
      "Download term report cards and academic achievement certificates",
      "Browse digital library catalog and track borrowed books",
    ],
    restrictedNotice: "Read-only access to individual records; cannot view other students' grades or attendance.",
  },
  parent: {
    roleId: "parent",
    roleTitle: "Parent / Guardian",
    allowedModuleIds: [
      "attendance",
      "exams",
      "finance",
      "transport",
      "communication",
      "ai",
    ],
    keyCapabilities: [
      "Receive real-time FCM push & Socket.IO alerts for attendance, bus boarding, and Driver SOS events",
      "Track live bus trips and route status across active school commutes",
      "Review term fee balances, report cards, timetables, and downloadable PDF receipts",
      "Use the floating Ask AI assistant & Admin-governed teacher messaging",
    ],
    restrictedNotice: "Dedicated mobile app and parent portal access; isolated to own registered children.",
  },
  accountant: {
    roleId: "accountant",
    roleTitle: "Accountant / Cashier",
    allowedModuleIds: [
      "finance",
      "students",
      "platform",
    ],
    keyCapabilities: [
      "Counter cash, cheque, and UPI fee collections with instant GST receipt print",
      "Configure term fee heads, discounts, scholarships, and transport fees",
      "Generate defaulter lists, overdue fee notices, and daybook closing summaries",
      "Strict financial audit records preventing retroactive ledger modification",
    ],
    restrictedNotice: "Restricted from altering academic grading, attendance marks, or teacher schedules.",
  },
  librarian: {
    roleId: "librarian",
    roleTitle: "Librarian",
    allowedModuleIds: [
      "library",
      "students",
    ],
    keyCapabilities: [
      "Maintain master book registry with ISBN search, rack numbers, and barcodes",
      "Issue and return books by scanning student ID card QR barcodes",
      "Calculate overdue book fines and view student borrowing histories",
    ],
    restrictedNotice: "Access limited strictly to Library and Student Directory search.",
  },
  transport: {
    roleId: "transport",
    roleTitle: "Transport / Fleet Staff",
    allowedModuleIds: [
      "transport",
      "students",
      "communication",
    ],
    keyCapabilities: [
      "Complete pre-trip vehicle safety checklists, expiry tracking, and fuel logs",
      "Stream persistent Android background GPS telemetry with offline ping recovery",
      "Mark student boarding/drop attendance and notify linked parents in one tap",
      "Trigger One-Tap Emergency SOS alerts with GPS coordinates and camera photo evidence",
    ],
    restrictedNotice: "Access limited strictly to Transport and Student Passenger Rosters.",
  },
  inventory: {
    roleId: "inventory",
    roleTitle: "Storekeeper / Inventory Staff",
    allowedModuleIds: [
      "inventory",
      "students",
      "finance",
    ],
    keyCapabilities: [
      "Operate counter Point of Sale (POS) for school uniforms, books, and stationery",
      "Maintain stock quantities, size variants, minimum alert thresholds, and SKUs",
      "Issue supplier Purchase Orders (PO) and inward Goods Received Notes (GRN)",
      "Strictly isolated from school tuition fees to maintain accounting integrity",
    ],
    restrictedNotice: "Dedicated Store & Stock portal access; merchandise sales are separated from student tuition ledgers.",
  },
};
