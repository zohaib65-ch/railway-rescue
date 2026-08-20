"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Train as TrainIcon,
  Search,
  Plus,
  MapPin,
  ArrowRight,
  UserCheck,
  Zap,
  ShieldCheck,
  SlidersHorizontal,
  LayoutGrid,
  List,
  ExternalLink,
  Wrench,
} from "lucide-react";
import { MOCK_TRAIN_REQUESTS } from "@/lib/data/trains";
import { MOCK_BIDS } from "@/lib/data/bids";
import { TrainRequestStatus, RequestType, LocomotiveRequirement, Region } from "@/lib/constants/status";
import { Role } from "@/lib/auth/types";
import { PageHeader } from "@/components/layout/page-header";
import { StatusBadge } from "@/components/status/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "@/components/i18n/locale-provider";
import { TrainsTable } from "@/components/railway/trains-table";

interface TrainsListViewProps {
  userRole?: Role;
}

export function TrainsListView({ userRole }: TrainsListViewProps) {
  const { tr, locale } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [selectedRequestType, setSelectedRequestType] = useState<RequestType>(RequestType.ALL);
  const [selectedLocoReq, setSelectedLocoReq] = useState<LocomotiveRequirement | null>(null);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  // Filter trains
  const filteredTrains = useMemo(() => {
    return MOCK_TRAIN_REQUESTS.filter((train) => {
      // 1. Region filter
      if (selectedRegions.length > 0 && !selectedRegions.includes(train.region)) {
        return false;
      }

      // 2. Main Request Type Filter
      if (
        selectedRequestType !== RequestType.ALL &&
        train.requestType !== selectedRequestType
      ) {
        return false;
      }

      // 3. Locomotive Requirement Filter
      if (
        selectedLocoReq &&
        train.locomotiveRequirement !== selectedLocoReq
      ) {
        return false;
      }

      // 4. Status Filter Tab
      if (selectedStatus !== "ALL" && train.status !== selectedStatus) {
        return false;
      }

      // 5. Search Query
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          train.trainNumber.toLowerCase().includes(q) ||
          train.stationName.toLowerCase().includes(q) ||
          train.operatingPoint.toLowerCase().includes(q) ||
          train.destinationStation.toLowerCase().includes(q) ||
          train.destinationOperatingPoint.toLowerCase().includes(q) ||
          train.publisherCompany.toLowerCase().includes(q) ||
          train.customerReference.toLowerCase().includes(q)
        );
      }

      return true;
    });
  }, [selectedRegions, selectedRequestType, selectedLocoReq, selectedStatus, searchQuery]);

  const toggleRegion = (region: string) => {
    setSelectedRegions((prev) =>
      prev.includes(region) ? prev.filter((r) => r !== region) : [...prev, region]
    );
  };

  const formatDateTime = (isoString?: string) => {
    if (!isoString) return "—";
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString(locale === "de" ? "de-DE" : "en-GB", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return isoString;
    }
  };

  const availableCount = MOCK_TRAIN_REQUESTS.filter((t) => t.status === TrainRequestStatus.AVAILABLE).length;
  const reservationCount = MOCK_TRAIN_REQUESTS.filter((t) => t.status === TrainRequestStatus.IN_RESERVATION).length;
  const assignedCount = MOCK_TRAIN_REQUESTS.filter((t) => t.status === TrainRequestStatus.ASSIGNED).length;

  return (
    <div className="space-y-4 sm:space-y-6 bg-[#edf1f5] p-3.5 sm:p-5 lg:p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title="Stranded Freight Trains Overview"
          description="Active freight train rescue requests, specifications, and bidding coordination"
        />

        {userRole !== Role.WTU_INSPECTOR && (
          <Link href="/app/trains/new" className="w-full sm:w-auto">
            <Button size="sm" className="w-full rounded-lg bg-[#2b79ff] text-white hover:bg-[#1f69ea] sm:w-auto shadow-sm cursor-pointer h-9 sm:h-10 text-xs sm:text-sm font-semibold">
              <Plus className="h-4 w-4 mr-1.5" />
              Publish Train Request
            </Button>
          </Link>
        )}
      </div>

      {/* KPI Counters */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-[#0f1d2e] p-3 sm:px-4 sm:py-3 text-slate-100 shadow-2xs">
          <p className="text-[11px] sm:text-xs font-medium text-slate-300 truncate">Total Requests</p>
          <p className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold">{MOCK_TRAIN_REQUESTS.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-[#0f1d2e] p-3 sm:px-4 sm:py-3 text-slate-100 shadow-2xs">
          <p className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-slate-300 truncate">
            <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#ef4444] shrink-0" /> Available
          </p>
          <p className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold text-red-400">{availableCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-[#0f1d2e] p-3 sm:px-4 sm:py-3 text-slate-100 shadow-2xs">
          <p className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-slate-300 truncate">
            <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#f59e0b] shrink-0" /> In Lock
          </p>
          <p className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold text-orange-400">{reservationCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-[#0f1d2e] p-3 sm:px-4 sm:py-3 text-slate-100 shadow-2xs">
          <p className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-slate-300 truncate">
            <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#22c55e] shrink-0" /> Assigned
          </p>
          <p className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold text-emerald-400">{assignedCount}</p>
        </div>
      </div>

      {/* Filter Control Box */}
      <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 shadow-2xs">
        {/* Top Filter Bar: Search + Status Tabs + Grid/Table Toggle */}
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 w-full lg:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search train nr, DS100, yard, EVU, or ref..."
              className="pl-9 bg-slate-50 border-slate-200 text-xs sm:text-sm h-9 sm:h-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 overflow-x-auto pb-1 sm:pb-0">
            {/* Status Tabs */}
            <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/70 p-1 text-xs shrink-0 overflow-x-auto">
              <button
                type="button"
                onClick={() => setSelectedStatus("ALL")}
                className={`rounded px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                  selectedStatus === "ALL" ? "bg-white text-slate-900 shadow-2xs font-semibold" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                All ({MOCK_TRAIN_REQUESTS.length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedStatus(TrainRequestStatus.AVAILABLE)}
                className={`rounded px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                  selectedStatus === TrainRequestStatus.AVAILABLE ? "bg-white text-red-600 shadow-2xs font-semibold" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Available ({availableCount})
              </button>
              <button
                type="button"
                onClick={() => setSelectedStatus(TrainRequestStatus.IN_RESERVATION)}
                className={`rounded px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                  selectedStatus === TrainRequestStatus.IN_RESERVATION ? "bg-white text-orange-600 shadow-2xs font-semibold" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                In Lock ({reservationCount})
              </button>
              <button
                type="button"
                onClick={() => setSelectedStatus(TrainRequestStatus.ASSIGNED)}
                className={`rounded px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                  selectedStatus === TrainRequestStatus.ASSIGNED ? "bg-white text-emerald-600 shadow-2xs font-semibold" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Assigned ({assignedCount})
              </button>
            </div>

            {/* Grid / Table Toggle */}
            <div className="flex items-center rounded-lg border border-slate-200 bg-slate-100/70 p-1 text-xs shrink-0">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`rounded p-1 transition-colors cursor-pointer ${
                  viewMode === "grid" ? "bg-white text-[#2b79ff] shadow-2xs" : "text-slate-500 hover:text-slate-900"
                }`}
                title="Grid View"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`rounded p-1 transition-colors cursor-pointer ${
                  viewMode === "table" ? "bg-white text-[#2b79ff] shadow-2xs" : "text-slate-500 hover:text-slate-900"
                }`}
                title="Table View"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Secondary Filters: Request Type & Regions */}
        <div className="flex flex-col gap-2.5 pt-2.5 border-t border-slate-100 lg:flex-row lg:items-center lg:justify-between text-xs">
          {/* Requirement Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10.5px] sm:text-[11px] font-bold uppercase text-slate-500 flex items-center gap-1 mr-0.5">
              <SlidersHorizontal className="h-3 w-3" /> Req:
            </span>
            {[
              { val: RequestType.ALL, label: "ALL" },
              { val: RequestType.LOCOMOTIVE_AND_PERSONNEL, label: "LOCO + PERS" },
              { val: RequestType.PERSONNEL_ONLY, label: "PERSONNEL" },
              { val: RequestType.LOCOMOTIVE_ONLY, label: "LOCO ONLY" },
            ].map((opt) => (
              <button
                key={opt.val}
                type="button"
                onClick={() => setSelectedRequestType(opt.val)}
                className={`rounded-md border px-2 sm:px-2.5 py-0.5 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer ${
                  selectedRequestType === opt.val
                    ? "border-[#2b79ff] bg-[#2b79ff] text-white shadow-2xs"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Regions */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10.5px] sm:text-[11px] font-semibold text-slate-500 mr-0.5">Region:</span>
            {Object.values(Region).map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => toggleRegion(region)}
                className={`rounded px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  selectedRegions.includes(region)
                    ? "bg-[#0f172a] text-white font-semibold"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tr(`region.${region.toLowerCase().replace("ü", "ue")}`)}
              </button>
            ))}
            {selectedRegions.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedRegions([])}
                className="text-[10px] text-slate-400 underline hover:text-slate-600 ml-1 cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {filteredTrains.length === 0 ? (
        <EmptyState
          icon={TrainIcon}
          title="No Stranded Trains Match Filters"
          description="Try broadening your search query or clearing requirement filters."
          action={{
            label: "Reset All Filters",
            onClick: () => {
              setSelectedStatus("ALL");
              setSelectedRequestType(RequestType.ALL);
              setSelectedLocoReq(null);
              setSelectedRegions([]);
              setSearchQuery("");
            },
          }}
        />
      ) : viewMode === "grid" ? (
        // ── GRID VIEW ──
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
          {filteredTrains.map((train) => {
            const bidsCount = MOCK_BIDS.filter((b) => b.trainRequestId === train.id).length;
            return (
              <Card key={train.id} className="border-slate-200 bg-white shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between overflow-hidden rounded-xl">
                <CardContent className="p-3.5 sm:p-4 space-y-3">
                  {/* Header: Train Number, EVU, Status */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-base font-bold font-mono text-slate-950">{train.trainNumber}</span>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 border border-slate-200 truncate max-w-[140px] sm:max-w-[180px]">
                          {train.publisherCompany}
                        </span>
                      </div>
                      <p className="text-[10.5px] text-slate-500 font-mono mt-0.5 truncate">Ref: {train.customerReference}</p>
                    </div>
                    <div className="shrink-0 pt-0.5">
                      <StatusBadge status={train.status} />
                    </div>
                  </div>

                  {/* Requirement Badge */}
                  <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-slate-800 truncate">
                      {train.requestType === RequestType.PERSONNEL_ONLY ? (
                        <><UserCheck className="h-3.5 w-3.5 text-blue-600 shrink-0" /> Personnel Only {train.existingLocomotive && `(${train.existingLocomotive})`}</>
                      ) : train.requestType === RequestType.LOCOMOTIVE_ONLY ? (
                        <><Zap className="h-3.5 w-3.5 text-amber-600 shrink-0" /> Locomotive Only ({train.locomotiveRequirement})</>
                      ) : (
                        <><ShieldCheck className="h-3.5 w-3.5 text-purple-600 shrink-0" /> Locomotive + Personnel ({train.locomotiveRequirement})</>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-1 text-[10.5px] text-slate-500 font-mono">
                      <span>Traction: {train.traction}</span>
                      <span>{train.trainLength}m · {train.totalWeight}t · {train.numberOfWagons} wgn</span>
                    </div>
                  </div>

                  {/* Route & Operating Points (Single-line) */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-800 min-w-0">
                    <MapPin className="h-3.5 w-3.5 text-[#2b79ff] shrink-0" />
                    <span className="font-semibold truncate">
                      {train.stationName}{" "}
                      <span className="text-slate-600 font-mono font-bold text-[11px]">
                        [{train.operatingPoint}]
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0 mx-0.5" />
                    <span className="text-slate-600 truncate">
                      {train.destinationStation}{" "}
                      <span className="text-slate-600 font-mono font-bold text-[11px]">
                        [{train.destinationOperatingPoint}]
                      </span>
                    </span>
                  </div>

                  {/* Timings */}
                  <div className="grid grid-cols-2 gap-2 text-[10.5px] sm:text-[11px] border-t border-slate-100 pt-2 font-mono">
                    <div className="min-w-0">
                      <span className="text-slate-400 block text-[9px] uppercase font-sans font-bold truncate">Required ETD</span>
                      <span className="font-semibold text-slate-900 truncate block">{formatDateTime(train.requiredDeparture)}</span>
                    </div>
                    <div className="min-w-0 text-right">
                      <span className="text-slate-400 block text-[9px] uppercase font-sans font-bold truncate">Required ETA</span>
                      <span className="font-semibold text-slate-900 truncate block">{formatDateTime(train.requiredArrival)}</span>
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                    {userRole === Role.WTU_INSPECTOR ? (
                      <Link href="/app/technical-services" className="flex-1">
                        <Button size="sm" className="w-full bg-[#0f172a] text-white hover:bg-slate-800 font-semibold text-xs h-8 sm:h-9 cursor-pointer shadow-2xs">
                          <Wrench className="h-3.5 w-3.5 mr-1.5 text-blue-400" />
                          Technical Services (WTÜ)
                        </Button>
                      </Link>
                    ) : (
                      <Link href={`/app/trains/${train.id}/bids`} className="flex-1">
                        <Button size="sm" className="w-full bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold text-xs h-8 sm:h-9 cursor-pointer shadow-2xs">
                          <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                          View Marketplace & Bids ({bidsCount})
                        </Button>
                      </Link>
                    )}
                    <Link href="/app/dashboard">
                      <Button size="sm" variant="outline" className="border-slate-300 text-slate-700 cursor-pointer h-8 sm:h-9 px-2.5" title="View on map">
                        <MapPin className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <TrainsTable trains={filteredTrains} userRole={userRole} formatDateTime={formatDateTime} />
      )}
    </div>
  );
}
