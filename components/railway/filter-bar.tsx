"use client";

import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Region, TractionType } from "@/lib/constants/status";

interface FilterBarProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  selectedRegions: string[];
  onRegionsChange: (regions: string[]) => void;
  selectedTraction: string | null;
  onTractionChange: (traction: string | null) => void;
}

export function FilterBar({
  selectedDate,
  onDateChange,
  selectedRegions,
  onRegionsChange,
  selectedTraction,
  onTractionChange,
}: FilterBarProps) {
  const dateStr = selectedDate.toLocaleDateString("de-DE", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const prevDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() - 1);
    onDateChange(d);
  };

  const nextDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + 1);
    onDateChange(d);
  };

  const toggleRegion = (region: string) => {
    if (selectedRegions.includes(region)) {
      onRegionsChange(selectedRegions.filter((r) => r !== region));
    } else {
      onRegionsChange([...selectedRegions, region]);
    }
  };

  const toggleTraction = (traction: string) => {
    onTractionChange(selectedTraction === traction ? null : traction);
  };

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-[#f8fafc] p-3 shadow-sm">
      <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5">
        <Calendar className="mr-1 h-4 w-4 text-slate-500" />
        <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-600 hover:bg-slate-100" onClick={prevDay} aria-label="Previous day">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="min-w-[140px] text-center text-sm font-medium text-slate-700">{dateStr}</span>
        <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-600 hover:bg-slate-100" onClick={nextDay} aria-label="Next day">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="h-6 w-px bg-slate-200 hidden sm:block" />

      <div className="flex items-center gap-1.5">
        <span className="hidden text-xs font-medium text-slate-500 md:inline">Region:</span>
        {Object.values(Region).map((region) => (
          <button
            key={region}
            onClick={() => toggleRegion(region)}
            className={cn(
              "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
              selectedRegions.includes(region)
                ? "border-[#2b79ff]/40 bg-[#dfeeff] text-[#175ad0]"
                : "border-transparent bg-transparent text-slate-600 hover:bg-slate-100"
            )}
          >
            {region}
          </button>
        ))}
      </div>

      <div className="h-6 w-px bg-slate-200 hidden sm:block" />

      <div className="flex items-center gap-1.5">
        <span className="hidden text-xs font-medium text-slate-500 md:inline">Traction:</span>
        {Object.values(TractionType).map((traction) => (
          <button
            key={traction}
            onClick={() => toggleTraction(traction)}
            className={cn(
              "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
              selectedTraction === traction
                ? "border-[#2b79ff]/40 bg-[#dfeeff] text-[#175ad0]"
                : "border-transparent bg-transparent text-slate-600 hover:bg-slate-100"
            )}
          >
            {traction}
          </button>
        ))}
      </div>
    </div>
  );
}
