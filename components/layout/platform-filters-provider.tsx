"use client";

import { createContext, useContext, useState } from "react";

export type RequestFilter = "all" | "takeover" | "service" | "assigned";
type PlatformFilters = {
  date: Date;
  setDate: (date: Date) => void;
  regions: string[];
  setRegions: (regions: string[]) => void;
  traction: string | null;
  setTraction: (traction: string | null) => void;
  requestFilter: RequestFilter;
  setRequestFilter: (filter: RequestFilter) => void;
};
const PlatformFiltersContext = createContext<PlatformFilters | null>(null);

export function PlatformFiltersProvider({ children }: { children: React.ReactNode }) {
  const [date, setDate] = useState(() => new Date());
  const [regions, setRegions] = useState<string[]>([]);
  const [traction, setTraction] = useState<string | null>(null);
  const [requestFilter, setRequestFilter] = useState<RequestFilter>("all");
  return <PlatformFiltersContext.Provider value={{ date, setDate, regions, setRegions, traction, setTraction, requestFilter, setRequestFilter }}>{children}</PlatformFiltersContext.Provider>;
}

export function usePlatformFilters() {
  const context = useContext(PlatformFiltersContext);
  if (!context) throw new Error("usePlatformFilters must be used inside PlatformFiltersProvider");
  return context;
}
