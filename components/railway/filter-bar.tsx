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
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card p-3">
      {/* Date Navigator */}
      <div className="flex items-center gap-1">
        <Calendar className="h-4 w-4 text-muted-foreground mr-1" />
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={prevDay} aria-label="Previous day">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="text-sm font-medium min-w-[140px] text-center">{dateStr}</span>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={nextDay} aria-label="Next day">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="h-6 w-px bg-border hidden sm:block" />

      {/* Region Filter */}
      <div className="flex items-center gap-1.5">
        <span className="text-xs text-muted-foreground font-medium hidden md:inline">Region:</span>
        {Object.values(Region).map((region) => (
          <button
            key={region}
            onClick={() => toggleRegion(region)}
            className={cn(
              "px-2.5 py-1 text-xs font-medium rounded-md border transition-colors",
              selectedRegions.includes(region)
                ? "bg-primary/10 text-primary border-primary/30"
                : "text-muted-foreground border-transparent hover:bg-muted"
            )}
          >
            {region}
          </button>
        ))}
      </div>

      <div className="h-6 w-px bg-border hidden sm:block" />

      {/* Traction Filter */}
      <div className="flex items-center gap-1.5">
        <span className="text-xs text-muted-foreground font-medium hidden md:inline">Traction:</span>
        {Object.values(TractionType).map((traction) => (
          <button
            key={traction}
            onClick={() => toggleTraction(traction)}
            className={cn(
              "px-2.5 py-1 text-xs font-medium rounded-md border transition-colors",
              selectedTraction === traction
                ? "bg-primary/10 text-primary border-primary/30"
                : "text-muted-foreground border-transparent hover:bg-muted"
            )}
          >
            {traction}
          </button>
        ))}
      </div>
    </div>
  );
}
