import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Availability } from "../types/featureExplorer.types";
import { cn } from "@/lib/utils";

interface SearchFeaturesProps {
  query: string;
  onQueryChange: (q: string) => void;
  status: "all" | Availability;
  onStatusChange: (status: "all" | Availability) => void;
  totalMatches: number;
}

const statusOptions: Array<{ label: string; value: "all" | Availability }> = [
  { label: "All Status", value: "all" },
  { label: "Available", value: "available" },
  { label: "Beta", value: "beta" },
  { label: "Upcoming", value: "upcoming" },
];

export function SearchFeatures({
  query,
  onQueryChange,
  status,
  onStatusChange,
  totalMatches,
}: SearchFeaturesProps) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between w-full">
      {/* Search Input */}
      <div className="relative flex-1 max-w-lg">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink/40 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search ERP modules, sections, features, tasks (e.g., attendance, fees, POS, ID card)..."
          className="w-full rounded-xl border border-ink/15 bg-white pl-10 pr-9 py-2 text-xs md:text-sm text-navy-950 placeholder:text-ink/40 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-200 transition"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40 hover:text-navy-900"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Status Filter Buttons & Count */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5 rounded-xl border border-ink/10 bg-white/80 p-1 shadow-xs">
          <SlidersHorizontal className="h-3.5 w-3.5 text-ink/40 ml-1.5 hidden sm:inline" />
          {statusOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onStatusChange(opt.value)}
              className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-semibold transition",
                status === opt.value
                  ? "bg-violet-700 text-white shadow-xs"
                  : "text-navy-700 hover:text-navy-950 hover:bg-ink/[0.04]"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <span className="rounded-full bg-violet-100/80 px-2.5 py-1 text-xs font-bold text-violet-800">
          {totalMatches} capabilities
        </span>
      </div>
    </div>
  );
}
