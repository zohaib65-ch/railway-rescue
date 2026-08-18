"use client";

import { ChevronLeft, ChevronRight, Calendar, SlidersHorizontal, TrainFront } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Region, RequestType, LocomotiveRequirement } from "@/lib/constants/status";
import { useTranslation } from "@/components/i18n/locale-provider";

interface FilterBarProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  selectedRegions: string[];
  onRegionsChange: (regions: string[]) => void;
  selectedRequestType: RequestType;
  onRequestTypeChange: (type: RequestType) => void;
  selectedLocomotiveReq: LocomotiveRequirement | null;
  onLocomotiveReqChange: (req: LocomotiveRequirement | null) => void;
}

export function FilterBar({
  selectedDate,
  onDateChange,
  selectedRegions,
  onRegionsChange,
  selectedRequestType,
  onRequestTypeChange,
  selectedLocomotiveReq,
  onLocomotiveReqChange,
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

  const mainFilterOptions: { value: RequestType; labelEn: string; labelDe: string }[] = [
    { value: RequestType.ALL, labelEn: "ALL", labelDe: "ALLE" },
    { value: RequestType.LOCOMOTIVE_AND_PERSONNEL, labelEn: "LOCOMOTIVE + PERSONNEL", labelDe: "LOK + PERSONAL" },
    { value: RequestType.PERSONNEL_ONLY, labelEn: "PERSONNEL ONLY", labelDe: "NUR PERSONAL" },
    { value: RequestType.LOCOMOTIVE_ONLY, labelEn: "LOCOMOTIVE ONLY", labelDe: "NUR LOKOMOTIVE" },
  ];

  const locoOptions: { value: LocomotiveRequirement; labelEn: string; labelDe: string }[] = [
    { value: LocomotiveRequirement.ELECTRIC, labelEn: "ELECTRIC (15 kV)", labelDe: "ELEKTRISCH (15 kV)" },
    { value: LocomotiveRequirement.DIESEL_VLOK, labelEn: "DIESEL (V-LOK)", labelDe: "DIESEL (V-LOK)" },
    { value: LocomotiveRequirement.DUAL_MODE, labelEn: "DUAL-MODE", labelDe: "DUAL-MODE" },
    { value: LocomotiveRequirement.ANY_SUITABLE, labelEn: "ANY SUITABLE LOCOMOTIVE", labelDe: "JEDE GEEIGNETE LOK" },
  ];

  return (
    <div className="space-y-2.5 rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 shadow-sm">
      {/* Primary Row: Date + Main Type Filters */}
      <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
        {/* Date Selector */}
        <div className="flex items-center justify-between gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 sm:w-auto sm:justify-start shadow-2xs">
          <Calendar className="mr-1 h-3.5 w-3.5 text-slate-500" />
          <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-600 hover:bg-slate-100" onClick={prevDay} aria-label={tr("filter.previousDay")}>
            <ChevronLeft className="h-3.5 w-3.5" />
          </Button>
          <span className="min-w-[120px] text-center text-xs font-semibold text-slate-800 sm:min-w-[130px]">{dateStr}</span>
          <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-600 hover:bg-slate-100" onClick={nextDay} aria-label={tr("filter.nextDay")}>
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="hidden h-5 w-px bg-slate-200 lg:block" />

        {/* Main Requirement Filters (ALL / LOCOMOTIVE + PERSONNEL / PERSONNEL ONLY / LOCOMOTIVE ONLY) */}
        <div className="flex flex-1 flex-wrap items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          <span className="hidden items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-600 sm:inline-flex">
            <SlidersHorizontal className="h-3 w-3 text-slate-500" />
            {tr("filter.main")}:
          </span>
          {mainFilterOptions.map((opt) => {
            const isSelected = selectedRequestType === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => onRequestTypeChange(opt.value)}
                className={cn(
                  "shrink-0 rounded-md border px-2.5 py-1 text-xs font-semibold tracking-wide transition-all shadow-2xs cursor-pointer",
                  isSelected
                    ? "border-[#2b79ff] bg-[#2b79ff] text-white shadow-sm ring-2 ring-[#2b79ff]/20"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                )}
              >
                {locale === "de" ? opt.labelDe : opt.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Secondary Row: Regions + Locomotive Requirements */}
      <div className="flex flex-col gap-2.5 pt-1 border-t border-slate-200/70 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between text-xs">
        {/* Regions */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-500">{tr("filter.region")}:</span>
          {Object.values(Region).map((region) => (
            <button
              key={region}
              onClick={() => toggleRegion(region)}
              className={cn(
                "shrink-0 rounded px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer",
                selectedRegions.includes(region)
                  ? "bg-[#0f172a] text-white"
                  : "bg-slate-200/80 text-slate-700 hover:bg-slate-300"
              )}
            >
              {tr(`region.${region.toLowerCase().replace("ü", "ue")}`)}
            </button>
          ))}
          {selectedRegions.length > 0 && (
            <button
              onClick={() => onRegionsChange([])}
              className="text-[10px] text-slate-400 underline hover:text-slate-600 ml-1 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>

        {/* Locomotive Requirement Filter (shown when applicable) */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
            <TrainFront className="h-3 w-3 text-slate-500" />
            {locale === "de" ? "Lok-Bedarf:" : "Locomotive Req:"}
          </span>
          {locoOptions.map((opt) => {
            const isSelected = selectedLocomotiveReq === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => onLocomotiveReqChange(isSelected ? null : opt.value)}
                className={cn(
                  "shrink-0 rounded px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer",
                  isSelected
                    ? "border border-amber-400 bg-amber-100 text-amber-900 font-semibold"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                )}
              >
                {locale === "de" ? opt.labelDe : opt.labelEn}
              </button>
            );
          })}
          {selectedLocomotiveReq && (
            <button
              onClick={() => onLocomotiveReqChange(null)}
              className="text-[10px] text-slate-400 underline hover:text-slate-600 ml-0.5 cursor-pointer"
            >
              All
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
