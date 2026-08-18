"use client";

import { createContext, useContext, useState } from "react";
import { RequestType, LocomotiveRequirement } from "@/lib/constants/status";

export type RequestFilter = "all" | "takeover" | "service" | "assigned";

type PlatformFilters = {
  date: Date;
  setDate: (date: Date) => void;
  regions: string[];
  setRegions: (regions: string[]) => void;
  requestType: RequestType;
  setRequestType: (type: RequestType) => void;
  locomotiveRequirement: LocomotiveRequirement | null;
  setLocomotiveRequirement: (req: LocomotiveRequirement | null) => void;
  requestFilter: RequestFilter;
  setRequestFilter: (filter: RequestFilter) => void;
};

const PlatformFiltersContext = createContext<PlatformFilters | null>(null);

export function PlatformFiltersProvider({ children }: { children: React.ReactNode }) {
  const [date, setDate] = useState(() => new Date());
  const [regions, setRegions] = useState<string[]>([]);
  const [requestType, setRequestType] = useState<RequestType>(RequestType.ALL);
  const [locomotiveRequirement, setLocomotiveRequirement] = useState<LocomotiveRequirement | null>(null);
  const [requestFilter, setRequestFilter] = useState<RequestFilter>("all");

  return (
    <PlatformFiltersContext.Provider
      value={{
        date,
        setDate,
        regions,
        setRegions,
        requestType,
        setRequestType,
        locomotiveRequirement,
        setLocomotiveRequirement,
        requestFilter,
        setRequestFilter,
      }}
    >
      {children}
    </PlatformFiltersContext.Provider>
  );
}

export function usePlatformFilters() {
  const context = useContext(PlatformFiltersContext);
  if (!context) throw new Error("usePlatformFilters must be used inside PlatformFiltersProvider");
  return context;
}
