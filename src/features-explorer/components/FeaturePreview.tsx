import {
  Laptop,
  Sparkles,
  QrCode,
  MapPin,
  Printer,
  FileSpreadsheet,
} from "lucide-react";
import type { ExplorerModule, ExplorerSection } from "../types/featureExplorer.types";
import { findScreenshots } from "../data/screenshots";
import { ScreenshotGallery } from "./ScreenshotGallery";

interface FeaturePreviewProps {
  module: ExplorerModule;
  section: ExplorerSection;
  selectedRole: string;
}

export function FeaturePreview({
  module,
  section,
  selectedRole,
}: FeaturePreviewProps) {
  const screenshots = findScreenshots(module.id, section.id, selectedRole);

  // If real screenshot is mapped in registry, show gallery with zoom
  if (screenshots.length > 0) {
    return (
      <div className="w-full lg:w-[380px] xl:w-[440px] shrink-0 rounded-2xl border border-ink/10 bg-white p-4 shadow-xs flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-ink/10 pb-2.5 mb-3">
            <div className="flex items-center gap-2">
              <Laptop className="h-4 w-4 text-violet-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-navy-900">
                Verified Screen Capture
              </span>
            </div>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              Live Capture
            </span>
          </div>

          <ScreenshotGallery screenshots={screenshots} />
        </div>

        <div className="mt-4 pt-3 border-t border-ink/10 text-center">
          <p className="text-[11px] text-ink/60 font-medium">
            Live ERP interface capture from the authenticated portal.
          </p>
        </div>
      </div>
    );
  }

  // Otherwise, render an Interactive Demo Mockup with realistic demo data
  return (
    <div className="w-full lg:w-[380px] xl:w-[440px] shrink-0 rounded-2xl border border-ink/10 bg-white p-4 shadow-xs flex flex-col justify-between">
      <div>
        {/* Mockup Browser Window Header */}
        <div className="flex items-center justify-between border-b border-ink/10 pb-2.5 mb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 text-[10px] font-mono font-medium text-ink/50 truncate max-w-[170px]">
              sch.iepsolutions.in/{module.id}/{section.id}
            </span>
          </div>
          <span className="text-[9px] font-bold uppercase tracking-wider text-violet-700 bg-violet-50 px-2 py-0.5 rounded-full border border-violet-200">
            Interactive Demo
          </span>
        </div>

        {/* Dynamic Demo Mockup Screen based on preview archetype */}
        <div className="rounded-xl border border-ink/10 bg-[#F9F9FC] p-3 text-navy-950 font-sans shadow-2xs">
          {section.previewType === "pos" || module.id === "inventory" ? (
            <PosMockup />
          ) : section.previewType === "designer" || module.id === "id-cards" ? (
            <IdCardDesignerMockup />
          ) : section.previewType === "tracking" || module.id === "transport" ? (
            <GpsTrackingMockup />
          ) : section.previewType === "dashboard" || module.id === "administration" ? (
            <DashboardMockup section={section} />
          ) : section.previewType === "analytics" || module.id === "ai" || module.id === "exams" ? (
            <AnalyticsMockup />
          ) : (
            <TableMockup section={section} />
          )}
        </div>
      </div>

      {/* Verification Notice */}
      <div className="mt-3 pt-2.5 border-t border-ink/10 flex items-center justify-between text-[10px] text-ink/60">
        <span className="flex items-center gap-1 font-semibold text-violet-700">
          <Sparkles className="h-3 w-3" />
          Fictional demonstration layout
        </span>
        <span>Upload screenshots in screenshots.ts</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   ARCHETYPAL DEMO MOCKUPS (Fictional, verified layout structures)
   ───────────────────────────────────────────────────────────── */

function DashboardMockup({ section }: { section: ExplorerSection }) {
  return (
    <div className="space-y-2 text-xs">
      <div className="flex items-center justify-between pb-1.5 border-b border-ink/10">
        <div>
          <span className="font-extrabold text-navy-900 block text-[11px]">{section.name}</span>
          <span className="text-[9px] text-ink/50">Campus Operations Overview</span>
        </div>
        <span className="rounded bg-violet-600 px-2 py-0.5 text-[9px] font-bold text-white">Live</span>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 gap-1.5">
        <div className="rounded-lg bg-white p-2 border border-ink/5 shadow-3xs">
          <span className="text-[9px] text-ink/60 font-semibold block">Total Students</span>
          <span className="text-sm font-extrabold text-navy-950">1,248</span>
          <span className="text-[9px] text-emerald-600 font-bold block mt-0.5">↑ 98.4% Present</span>
        </div>
        <div className="rounded-lg bg-white p-2 border border-ink/5 shadow-3xs">
          <span className="text-[9px] text-ink/60 font-semibold block">Today's Fee</span>
          <span className="text-sm font-extrabold text-navy-950">₹ 84,500</span>
          <span className="text-[9px] text-violet-600 font-bold block mt-0.5">14 Receipts Cleared</span>
        </div>
      </div>

      {/* Activity Signals */}
      <div className="rounded-lg bg-white p-2 border border-ink/5 shadow-3xs space-y-1.5">
        <span className="text-[10px] font-bold text-navy-900 block">Recent Operational Logs</span>
        <div className="flex items-center justify-between text-[10px] text-ink/75">
          <span>Fee counter daybook closed</span>
          <span className="text-[9px] text-ink/40">10:45 AM</span>
        </div>
        <div className="flex items-center justify-between text-[10px] text-ink/75">
          <span>Grade 10 Attendance finalized</span>
          <span className="text-[9px] text-ink/40">09:15 AM</span>
        </div>
      </div>
    </div>
  );
}

function TableMockup({ section }: { section: ExplorerSection }) {
  return (
    <div className="space-y-2 text-xs">
      <div className="flex items-center justify-between pb-1.5 border-b border-ink/10">
        <div className="flex items-center gap-1.5">
          <FileSpreadsheet className="h-3.5 w-3.5 text-violet-600" />
          <span className="font-extrabold text-navy-900 text-[11px]">{section.name} Registry</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="rounded bg-white border border-ink/15 px-1.5 py-0.5 text-[9px] text-ink/70">Export CSV</span>
          <span className="rounded bg-violet-700 px-1.5 py-0.5 text-[9px] font-bold text-white">+ New</span>
        </div>
      </div>

      {/* Simulated Table */}
      <div className="rounded-lg bg-white border border-ink/10 overflow-hidden text-[10px]">
        <div className="grid grid-cols-3 bg-violet-50/70 p-1.5 font-bold text-violet-950 border-b border-ink/10">
          <span>Item / Name</span>
          <span>Status</span>
          <span className="text-right">Action</span>
        </div>
        <div className="divide-y divide-ink/5">
          <div className="grid grid-cols-3 p-1.5 items-center">
            <span className="font-semibold text-navy-900 truncate">Admission #2026-081</span>
            <span className="text-emerald-700 font-bold">Verified</span>
            <span className="text-right text-violet-700 font-semibold cursor-pointer">View</span>
          </div>
          <div className="grid grid-cols-3 p-1.5 items-center">
            <span className="font-semibold text-navy-900 truncate">Admission #2026-082</span>
            <span className="text-amber-700 font-bold">Pending KYC</span>
            <span className="text-right text-violet-700 font-semibold cursor-pointer">Review</span>
          </div>
          <div className="grid grid-cols-3 p-1.5 items-center">
            <span className="font-semibold text-navy-900 truncate">Admission #2026-083</span>
            <span className="text-emerald-700 font-bold">Verified</span>
            <span className="text-right text-violet-700 font-semibold cursor-pointer">View</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function IdCardDesignerMockup() {
  return (
    <div className="space-y-2 text-xs">
      <div className="flex items-center justify-between pb-1.5 border-b border-ink/10">
        <span className="font-extrabold text-navy-900 text-[11px]">ID Card Studio & Designer</span>
        <span className="text-[9px] font-bold text-violet-700 bg-violet-100 px-1.5 py-0.5 rounded">CR80 (PVC)</span>
      </div>

      {/* Interactive Card Canvas Preview */}
      <div className="rounded-xl bg-gradient-to-br from-violet-900 to-navy-950 p-3 text-white shadow-md relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/20 pb-1.5 mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-violet-300">IEP Public School</span>
          <span className="text-[8px] text-white/70">2026-27</span>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="h-11 w-11 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center text-[8px] text-white/80 shrink-0">
            Photo
          </div>
          <div className="text-[9px] space-y-0.5 min-w-0">
            <p className="font-bold text-white truncate">Aditya Verma</p>
            <p className="text-white/70 text-[8px]">Class: 10-A | Roll: 24</p>
            <p className="text-white/70 text-[8px]">Blood: O+ | Bus: R-12</p>
          </div>
          <div className="ml-auto shrink-0 bg-white p-1 rounded">
            <QrCode className="h-6 w-6 text-navy-950" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-ink/70 pt-1">
        <span>Batch: 124 Cards Selected</span>
        <span className="font-bold text-violet-700 cursor-pointer">Generate PDF Export →</span>
      </div>
    </div>
  );
}

function PosMockup() {
  return (
    <div className="space-y-2 text-xs">
      <div className="flex items-center justify-between pb-1.5 border-b border-ink/10">
        <span className="font-extrabold text-navy-900 text-[11px]">Store POS Counter</span>
        <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">Drawer Active</span>
      </div>

      {/* Cart Summary */}
      <div className="rounded-lg bg-white p-2 border border-ink/10 space-y-1.5 text-[10px]">
        <div className="flex items-center justify-between text-ink/60 border-b border-ink/5 pb-1">
          <span>Student: Rahul Sharma (ADM-402)</span>
          <span className="font-bold text-violet-700">Class 8-B</span>
        </div>
        <div className="flex justify-between items-center font-medium">
          <span>School Uniform (Navy - Size 32) × 2</span>
          <span className="font-bold text-navy-900">₹ 1,200</span>
        </div>
        <div className="flex justify-between items-center font-medium">
          <span>Annual School Diary & Belt × 1</span>
          <span className="font-bold text-navy-900">₹ 350</span>
        </div>
        <div className="pt-1.5 border-t border-ink/10 flex justify-between items-center font-extrabold text-navy-950 text-[11px]">
          <span>Total Payable</span>
          <span>₹ 1,550</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5 text-[10px]">
        <button type="button" className="rounded-lg bg-emerald-600 text-white font-bold py-1.5 text-center">
          Cash Paid (₹ 1,550)
        </button>
        <button type="button" className="rounded-lg bg-violet-700 text-white font-bold py-1.5 text-center flex items-center justify-center gap-1">
          <Printer className="h-3 w-3" />
          Print 80mm
        </button>
      </div>
    </div>
  );
}

function GpsTrackingMockup() {
  return (
    <div className="space-y-2 text-xs">
      <div className="flex items-center justify-between pb-1.5 border-b border-ink/10">
        <span className="font-extrabold text-navy-900 text-[11px]">Live Fleet GPS Telemetry</span>
        <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">GPS Online</span>
      </div>

      {/* Map Simulation */}
      <div className="h-28 rounded-lg bg-emerald-950/10 border border-emerald-500/20 relative overflow-hidden flex flex-col justify-between p-2">
        <div className="flex items-center justify-between text-[9px] font-bold text-navy-900">
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3 text-rose-600 animate-pulse" />
            Bus #04 (Route: North Campus)
          </span>
          <span className="text-emerald-700 font-extrabold">34 km/h</span>
        </div>

        <div className="rounded bg-white/90 backdrop-blur-xs p-1.5 text-[9px] text-navy-900 border border-ink/10 shadow-3xs">
          <span className="font-bold block">Next Stop: Ashok Nagar Junction</span>
          <span className="text-ink/60">Estimated arrival: in 6 mins (8 passengers)</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-ink/70">
        <span>Driver: Rajesh Kumar</span>
        <span className="font-bold text-violet-700 cursor-pointer">View Route Stops →</span>
      </div>
    </div>
  );
}

function AnalyticsMockup() {
  return (
    <div className="space-y-2 text-xs">
      <div className="flex items-center justify-between pb-1.5 border-b border-ink/10">
        <span className="font-extrabold text-navy-900 text-[11px]">AI Performance Advisory</span>
        <span className="text-[9px] font-bold text-violet-700 bg-violet-100 px-1.5 py-0.5 rounded">AI Engine</span>
      </div>

      <div className="rounded-lg bg-white p-2 border border-ink/10 space-y-1.5 text-[10px]">
        <span className="font-bold text-navy-950 block">Subject Trend Analysis (Term 1 vs Term 2)</span>
        <div className="space-y-1">
          <div>
            <div className="flex justify-between text-[9px] font-semibold text-ink/70">
              <span>Mathematics & Sciences</span>
              <span className="text-emerald-600 font-bold">+ 12.4%</span>
            </div>
            <div className="h-1.5 w-full bg-ink/10 rounded-full overflow-hidden mt-0.5">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: "84%" }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[9px] font-semibold text-ink/70">
              <span>Languages & Literature</span>
              <span className="text-violet-600 font-bold">+ 8.1%</span>
            </div>
            <div className="h-1.5 w-full bg-ink/10 rounded-full overflow-hidden mt-0.5">
              <div className="h-full bg-violet-600 rounded-full" style={{ width: "76%" }} />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-violet-50/70 p-2 border border-violet-100 text-[9px] text-violet-950">
        <span className="font-bold block">Automated Teacher Remark:</span>
        <p className="text-ink/80 italic mt-0.5">
          "Shows consistent progress in quantitative reasoning. Recommend additional practice for geometry proofs."
        </p>
      </div>
    </div>
  );
}
