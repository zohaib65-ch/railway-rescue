"use client";

import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Region, TractionType } from "@/lib/constants/status";
import { useTranslation } from "@/components/i18n/locale-provider";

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
  const { locale, tr } = useTranslation();
  const dateStr = selectedDate.toLocaleDateString(locale === "de" ? "de-DE" : "en-GB", {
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
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-[#f8fafc] p-3 shadow-sm lg:flex-row lg:flex-wrap lg:items-center">
      <div className="flex w-full items-center justify-between gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 sm:w-auto sm:justify-start">
        <Calendar className="mr-1 h-4 w-4 text-slate-500" />
        <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-600 hover:bg-slate-100" onClick={prevDay} aria-label={tr("filter.previousDay")}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="min-w-[120px] text-center text-sm font-medium text-slate-700 sm:min-w-[140px]">{dateStr}</span>
        <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-600 hover:bg-slate-100" onClick={nextDay} aria-label={tr("filter.nextDay")}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="h-6 w-px bg-slate-200 hidden sm:block" />

      <div className="flex w-full items-center gap-1.5 overflow-x-auto pb-1 lg:w-auto lg:overflow-visible lg:pb-0">
        <span className="hidden text-xs font-medium text-slate-500 md:inline">{tr("filter.region")}:</span>
        {Object.values(Region).map((region) => (
          <button
            key={region}
            onClick={() => toggleRegion(region)}
            className={cn(
              "shrink-0 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
              selectedRegions.includes(region)
                ? "border-[#2b79ff]/40 bg-[#dfeeff] text-[#175ad0]"
                : "border-transparent bg-transparent text-slate-600 hover:bg-slate-100"
            )}
          >
            {tr(`region.${region.toLowerCase().replace("ü", "ue")}`)}
          </button>
        ))}
      </div>

      <div className="h-6 w-px bg-slate-200 hidden sm:block" />

      <div className="flex w-full items-center gap-1.5 overflow-x-auto pb-1 lg:w-auto lg:overflow-visible lg:pb-0">
        <span className="hidden text-xs font-medium text-slate-500 md:inline">{tr("filter.traction")}:</span>
        {Object.values(TractionType).map((traction) => (
          <button
            key={traction}
            onClick={() => toggleTraction(traction)}
            className={cn(
              "shrink-0 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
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
