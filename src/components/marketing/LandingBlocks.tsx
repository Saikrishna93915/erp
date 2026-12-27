import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** White icon card used across the landing pages. */
export function IconCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <div className="group flex h-full flex-col rounded-3xl border border-purple-100/80 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-card-hover">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-purple-50 text-purple-600 ring-1 ring-purple-100 transition-colors duration-300 group-hover:bg-[#6738F5] group-hover:text-white">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-lg font-extrabold text-navy-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{children}</p>
    </div>
  );
}

export interface Step {
  icon: LucideIcon;
  title: string;
  text: string;
}

export function StepCards({ steps }: { steps: Step[] }) {
  return (
    <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="flex flex-col rounded-3xl border border-purple-100 bg-white p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <span aria-hidden="true" className="text-2xl font-black text-purple-600/40">{index + 1}</span>
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-purple-50 text-purple-600 ring-1 ring-purple-100">
              <step.icon className="h-5 w-5" />
            </span>
          </div>
          <h3 className="mt-4 text-base font-extrabold text-navy-900">{step.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Three-column table: row label, our highlighted column, then the other option. */
export function CompareTable({ label, ours, theirs, rows }: { label: string; ours: ReactNode; theirs: ReactNode; rows: ReactNode[][] }) {
  return (
    <div className="mt-12 overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-soft">
      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr className="border-b border-purple-100 bg-purple-50/70 align-top text-xs font-extrabold text-navy-900 sm:text-sm">
            <th scope="col" className="px-3 py-4 sm:px-6">{label}</th>
            <th scope="col" className="bg-purple-100/70 px-3 py-4 text-purple-900 sm:px-6">{ours}</th>
            <th scope="col" className="px-3 py-4 sm:px-6">{theirs}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, row) => (
            <tr key={row} className="border-b border-slate-100 align-top text-xs leading-5 last:border-0 sm:text-sm sm:leading-6">
              {cells.map((cell, column) =>
                column === 0 ? (
                  <th key={column} scope="row" className="break-words px-3 py-4 font-bold text-navy-900 sm:px-6">{cell}</th>
                ) : (
                  <td key={column} className={cn("break-words px-3 py-4 sm:px-6", column === 1 ? "bg-purple-50/40 font-semibold text-purple-800" : "text-slate-600")}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
