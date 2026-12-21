export interface ModuleGroup {
  id: string;
  name: string;
  description: string;
  moduleIds: string[];
}

export const moduleGroups: ModuleGroup[] = [
  {
    id: "core-admin",
    name: "Core Administration & Admissions",
    description: "Institutional setup, user permissions, student lifecycle, online admissions CRM and official certificates.",
    moduleIds: ["administration", "students", "admissions-crm", "academics", "certificates"],
  },
  {
    id: "campus-operations",
    name: "Campus Operations & Academics",
    description: "Attendance marking, examinations, student ID studio, library circulation and events/sports.",
    moduleIds: ["attendance", "exams", "id-cards", "library", "events-sports"],
  },
  {
    id: "finance-commerce",
    name: "Finance, School Store & Procurement",
    description: "Counter fee collection, invoicing, school store POS, stock ledger, vendor procurement and fixed assets.",
    moduleIds: ["finance", "inventory", "procurement"],
  },
  {
    id: "residential-staff",
    name: "Residential, Staff & Front Office",
    description: "Hostel rooms, faculty biometric payroll, visitor reception passes and student clinic infirmary.",
    moduleIds: ["hostel", "hr-payroll", "front-office", "health", "alumni"],
  },
  {
    id: "communication-safety",
    name: "Safety, Community & Intelligence",
    description: "GPS fleet bus tracking, multi-channel parent communication, AI analytics and cloud backups.",
    moduleIds: ["transport", "communication", "ai", "platform"],
  },
];
