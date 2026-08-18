"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Plus,
  Search,
  Train as TrainIcon,
  UserCheck,
  Zap,
  ShieldCheck,
  Lock,
  LayoutDashboard,
  Map,
  Wrench,
} from "lucide-react";
import { MOCK_TRAIN_REQUESTS } from "@/lib/data/trains";
import { MOCK_BIDS } from "@/lib/data/bids";
import { TrainRequestStatus, RequestType } from "@/lib/constants/status";
import { Role } from "@/lib/auth/types";
import { RailwayNetworkMap } from "@/components/map/railway-network-map";
import { FilterBar } from "@/components/railway/filter-bar";
import { TrainCard } from "@/components/railway/train-card";
import { StatusBadge } from "@/components/status/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { usePlatformFilters } from "@/components/layout/platform-filters-provider";
import { useTranslation } from "@/components/i18n/locale-provider";

export function DashboardView({ userRole }: { userRole?: Role }) {
  const { tr } = useTranslation();
  const searchParams = useSearchParams();
  const isNetworkOnlyView = searchParams.get("view") === "network";

  const {
    date: selectedDate,
    setDate: setSelectedDate,
    regions: selectedRegions,
    setRegions: setSelectedRegions,
    requestType: selectedRequestType,
    setRequestType: setSelectedRequestType,
    locomotiveRequirement: selectedLocoReq,
    setLocomotiveRequirement: setSelectedLocoReq,
    requestFilter,
  } = usePlatformFilters();

  const [selectedTrainId, setSelectedTrainId] = useState<string | null>("TR-001");
  const [searchQuery, setSearchQuery] = useState("");
  // Demo Role Toggle: Publisher vs Competing EVU (To test bid privacy requested by client)
  const [isPublisherRole, setIsPublisherRole] = useState(false);

  // Filter trains
  const filteredTrains = useMemo(() => {
    return MOCK_TRAIN_REQUESTS.filter((train) => {
      // 1. Region filter
      if (selectedRegions.length > 0 && !selectedRegions.includes(train.region)) {
        return false;
      }

      // 2. Main Request Type Filter (ALL / LOCOMOTIVE + PERSONNEL / PERSONNEL ONLY / LOCOMOTIVE ONLY)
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

      // 4. Status Filter from Topbar
      if (
        requestFilter === "takeover" &&
        ![TrainRequestStatus.AVAILABLE, TrainRequestStatus.IN_RESERVATION].includes(train.status)
      ) {
        return false;
      }
      if (requestFilter === "assigned" && train.status !== TrainRequestStatus.ASSIGNED) {
        return false;
      }
      if (requestFilter === "service" && train.status !== TrainRequestStatus.AVAILABLE) {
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
          (train.existingLocomotive && train.existingLocomotive.toLowerCase().includes(q))
        );
      }

      return true;
    });
  }, [selectedRegions, selectedRequestType, selectedLocoReq, searchQuery, requestFilter]);

  const selectedTrain = selectedTrainId
    ? filteredTrains.find((t) => t.id === selectedTrainId) || null
    : null;
  const trainBids = selectedTrain ? MOCK_BIDS.filter((b) => b.trainRequestId === selectedTrain.id) : [];

  // Stats
  const availableCount = MOCK_TRAIN_REQUESTS.filter((t) => t.status === TrainRequestStatus.AVAILABLE).length;
  const reservationCount = MOCK_TRAIN_REQUESTS.filter((t) => t.status === TrainRequestStatus.IN_RESERVATION).length;
  const assignedCount = MOCK_TRAIN_REQUESTS.filter((t) => t.status === TrainRequestStatus.ASSIGNED).length;

  const formatDateTime = (isoString?: string) => {
    if (!isoString) return "—";
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString("de-DE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="space-y-5 bg-[#edf1f5] p-4 sm:p-5 lg:p-6">
      {/* Top Header & View Controls Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title={isNetworkOnlyView ? "DB InfraGO Real Network Map (GIS View)" : tr("dashboard.title")}
          description={isNetworkOnlyView ? "Full-screen GIS layer with 15kV catenary data, operating points & active rescue markers" : "Real DB InfraGO Network & Stranded Freight Train Rescue"}
        />

        <div className="flex flex-wrap items-center gap-2">
          {/* Layout Mode Switcher */}
          <div className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white p-1 text-xs shadow-2xs">
            <Link
              href="/app/dashboard"
              className={`flex items-center gap-1.5 rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                !isNetworkOnlyView ? "bg-[#0f172a] text-white" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Split Dashboard
            </Link>
            <Link
              href="/app/dashboard?view=network"
              className={`flex items-center gap-1.5 rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                isNetworkOnlyView ? "bg-[#2563eb] text-white" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Map className="h-3.5 w-3.5" />
              Full Map View
            </Link>
          </div>

          {/* Role Simulation Switcher for Client Review */}
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs shadow-2xs">
            <span className="font-semibold text-slate-500">Role:</span>
            <button
              type="button"
              onClick={() => setIsPublisherRole(false)}
              className={`rounded px-2 py-0.5 font-medium transition-colors cursor-pointer ${
                !isPublisherRole ? "bg-[#0f172a] text-white" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Bidder
            </button>
            <button
              type="button"
              onClick={() => setIsPublisherRole(true)}
              className={`rounded px-2 py-0.5 font-medium transition-colors cursor-pointer ${
                isPublisherRole ? "bg-[#2563eb] text-white" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              DB Cargo
            </button>
          </div>

          {userRole === Role.WTU_INSPECTOR ? (
            <Link href="/app/technical-services">
              <Button size="sm" className="w-full rounded-md bg-[#0f172a] text-white hover:bg-slate-800 sm:w-auto shadow-sm">
                <Wrench className="h-4 w-4 mr-1" />
                Technical Services (WTÜ)
              </Button>
            </Link>
          ) : (
            <Link href="/app/trains/new">
              <Button size="sm" className="w-full rounded-md bg-[#2b79ff] text-white hover:bg-[#1f69ea] sm:w-auto shadow-sm">
                <Plus className="h-4 w-4 mr-1" />
                {tr("dashboard.publish")}
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* KPI Stats Cards (Visible in both views) */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-[#0f1d2e] px-4 py-3 text-slate-100 shadow-sm">
          <p className="text-xs font-medium text-slate-300">{tr("dashboard.total")}</p>
          <p className="mt-2 text-3xl font-bold">{MOCK_TRAIN_REQUESTS.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-[#0f1d2e] px-4 py-3 text-slate-100 shadow-sm">
          <p className="flex items-center gap-2 text-xs font-medium text-slate-300">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" /> {tr("status.available")}
          </p>
          <p className="mt-2 text-3xl font-bold text-red-400">{availableCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-[#0f1d2e] px-4 py-3 text-slate-100 shadow-sm">
          <p className="flex items-center gap-2 text-xs font-medium text-slate-300">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" /> {tr("status.reservation")}
          </p>
          <p className="mt-2 text-3xl font-bold text-orange-400">{reservationCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-[#0f1d2e] px-4 py-3 text-slate-100 shadow-sm">
          <p className="flex items-center gap-2 text-xs font-medium text-slate-300">
            <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" /> {tr("status.assigned")}
          </p>
          <p className="mt-2 text-3xl font-bold text-emerald-400">{assignedCount}</p>
        </div>
      </div>

      {/* Main Filter Bar (ALL / LOCO + PERSONNEL / PERSONNEL ONLY / LOCO ONLY) */}
      <FilterBar
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        selectedRegions={selectedRegions}
        onRegionsChange={setSelectedRegions}
        selectedRequestType={selectedRequestType}
        onRequestTypeChange={setSelectedRequestType}
        selectedLocomotiveReq={selectedLocoReq}
        onLocomotiveReqChange={setSelectedLocoReq}
      />

      {/* ──────────── CONDITIONAL VIEW LAYOUT ──────────── */}
      {isNetworkOnlyView ? (
        // ── FULL-WIDTH NETWORK MAP VIEW (?view=network) ──
        <div className="space-y-4">
          <RailwayNetworkMap
            trains={filteredTrains}
            selectedTrainId={selectedTrain?.id}
            onTrainSelect={setSelectedTrainId}
            filteredRegions={selectedRegions.length > 0 ? selectedRegions : undefined}
            className="min-h-[620px]"
          />

          {/* Bottom active trains ticker bar */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <TrainIcon className="h-4 w-4 text-[#2b79ff]" />
                Active Stranded Trains in Network ({filteredTrains.length})
              </h4>
              <span className="text-[11px] text-slate-500">Click any train to center and trace route</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2.5">
              {filteredTrains.map((train) => {
                const isSelected = selectedTrain?.id === train.id;
                return (
                  <button
                    key={train.id}
                    type="button"
                    onClick={() => setSelectedTrainId(train.id)}
                    className={`rounded-lg border p-2.5 text-left transition-all text-xs cursor-pointer ${
                      isSelected
                        ? "border-[#2b79ff] bg-[#f0f6ff] ring-2 ring-[#2b79ff]/25"
                        : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-slate-900">{train.trainNumber}</span>
                      <StatusBadge status={train.status} />
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 truncate">
                      {train.operatingPoint} → {train.destinationOperatingPoint}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5 truncate">{train.publisherCompany}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        // ── SPLIT DASHBOARD VIEW (Default /app/dashboard) ──
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Train List (2 cols on large screens) */}
          <div className="lg:col-span-2 space-y-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search train nr, DS100, freight yard, or EVU..."
                className="pl-10 bg-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* List of Train Cards */}
            <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
              {filteredTrains.length === 0 ? (
                <EmptyState
                  icon={TrainIcon}
                  title={tr("dashboard.noTrains")}
                  description="No freight train requests match your current filters."
                  action={{
                    label: tr("dashboard.clearFilters"),
                    onClick: () => {
                      setSelectedRegions([]);
                      setSelectedRequestType(RequestType.ALL);
                      setSelectedLocoReq(null);
                      setSearchQuery("");
                    },
                  }}
                />
              ) : (
                filteredTrains.map((train) => (
                  <TrainCard
                    key={train.id}
                    train={train}
                    isSelected={selectedTrain?.id === train.id}
                    isPublisher={isPublisherRole}
                    onClick={() => setSelectedTrainId(train.id)}
                  />
                ))
              )}
            </div>
          </div>

          {/* Real DB InfraGO Map + Details (3 cols on large screens) */}
          <div className="lg:col-span-3 space-y-4">
            <RailwayNetworkMap
              trains={filteredTrains}
              selectedTrainId={selectedTrain?.id}
              onTrainSelect={setSelectedTrainId}
              filteredRegions={selectedRegions.length > 0 ? selectedRegions : undefined}
            />

            {/* Detailed Inspector for Selected Train */}
            {selectedTrain && (
              <Card className="border-slate-200 shadow-sm bg-white">
                <CardHeader className="pb-3 border-b border-slate-100">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <TrainIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-base font-bold font-mono text-slate-950">
                          {selectedTrain.trainNumber} · {selectedTrain.publisherCompany}
                        </CardTitle>
                        <p className="text-xs text-slate-500 font-medium">
                          Reference: <span className="font-mono text-slate-700">{selectedTrain.customerReference}</span>
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={selectedTrain.status} />
                  </div>
                </CardHeader>

                <CardContent className="pt-4 space-y-4">
                  {/* Request Type Banner */}
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Requirement</span>
                        <div className="mt-0.5 flex items-center gap-1.5 font-bold text-slate-800">
                          {selectedTrain.requestType === RequestType.PERSONNEL_ONLY ? (
                            <><UserCheck className="h-4 w-4 text-blue-600" /> Personnel Only {selectedTrain.existingLocomotive && `(Existing: ${selectedTrain.existingLocomotive})`}</>
                          ) : selectedTrain.requestType === RequestType.LOCOMOTIVE_ONLY ? (
                            <><Zap className="h-4 w-4 text-amber-600" /> Locomotive Only ({selectedTrain.locomotiveRequirement})</>
                          ) : (
                            <><ShieldCheck className="h-4 w-4 text-purple-600" /> Locomotive + Personnel ({selectedTrain.locomotiveRequirement})</>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Traction Supply</span>
                        <span className="font-semibold text-slate-700">{selectedTrain.traction}</span>
                      </div>
                    </div>
                  </div>

                  {/* Operating Points (DS100) & Route */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-lg border border-slate-200 p-3 text-xs bg-white">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Location / DS100</span>
                      <p className="font-semibold text-slate-900 mt-0.5">{selectedTrain.stationName}</p>
                      <p className="text-slate-500 font-mono text-[11px]">Operating Point: <strong>{selectedTrain.operatingPoint}</strong></p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Destination / DS100</span>
                      <p className="font-semibold text-slate-900 mt-0.5">{selectedTrain.destinationStation}</p>
                      <p className="text-slate-500 font-mono text-[11px]">Operating Point: <strong>{selectedTrain.destinationOperatingPoint}</strong></p>
                    </div>
                  </div>

                  {/* Timings Grid: ETD & ETA + Parking Windows */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                    <div className="rounded-md border border-slate-200 bg-slate-50/50 p-2">
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">Req. Departure (ETD)</span>
                      <p className="font-bold text-slate-900 font-mono mt-0.5">{formatDateTime(selectedTrain.requiredDeparture)}</p>
                    </div>
                    <div className="rounded-md border border-slate-200 bg-slate-50/50 p-2">
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">Req. Arrival (ETA)</span>
                      <p className="font-bold text-slate-900 font-mono mt-0.5">{formatDateTime(selectedTrain.requiredArrival)}</p>
                    </div>
                    <div className="rounded-md border border-slate-200 bg-slate-50/50 p-2">
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">Parked From</span>
                      <p className="font-semibold text-slate-800 font-mono mt-0.5">{formatDateTime(selectedTrain.parkedFrom)}</p>
                    </div>
                    <div className="rounded-md border border-slate-200 bg-slate-50/50 p-2">
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">Parked Until</span>
                      <p className="font-semibold text-slate-800 font-mono mt-0.5">{formatDateTime(selectedTrain.expectedParkedUntil)}</p>
                    </div>
                  </div>

                  {/* Train Technical Specs */}
                  <div className="grid grid-cols-3 gap-2 text-center text-xs border-y border-slate-100 py-2.5">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Train Length</span>
                      <span className="font-bold text-slate-800">{selectedTrain.trainLength} m</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Total Weight</span>
                      <span className="font-bold text-slate-800">{selectedTrain.totalWeight} t</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Wagons</span>
                      <span className="font-bold text-slate-800">{selectedTrain.numberOfWagons}</span>
                    </div>
                  </div>

                  {/* Bids Section — Privacy Aware */}
                  {isPublisherRole ? (
                    // PUBLISHER VIEW: Sees incoming bids & competitor counts
                    <div className="pt-2 border-t border-slate-100">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-bold text-slate-800">
                          Incoming Takeover Bids ({trainBids.length})
                        </p>
                        <span className="text-[10px] text-primary font-medium">Publisher Access Active</span>
                      </div>

                      {trainBids.length > 0 ? (
                        <div className="space-y-2">
                          {trainBids.slice(0, 3).map((bid) => (
                            <div key={bid.id} className="flex flex-wrap items-center justify-between gap-2 text-xs rounded-md bg-slate-50 border border-slate-200 px-3 py-2">
                              <div>
                                <p className="font-bold text-slate-900">{bid.bidderCompany} <span className="font-mono text-slate-500 font-normal">[{bid.bidderEvuCode}]</span></p>
                                <p className="text-[11px] text-slate-500">{bid.locomotiveDetails} · ETA: {bid.driverEta}</p>
                              </div>
                              <p className="font-bold text-primary font-mono text-sm">{formatCurrency(bid.priceOffer)}</p>
                            </div>
                          ))}
                          <Link href={`/app/trains/${selectedTrain.id}/bids`}>
                            <Button variant="outline" size="sm" className="w-full mt-2 text-xs font-semibold">
                              Review All Offers ({trainBids.length})
                            </Button>
                          </Link>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-500 italic py-1">No bids submitted yet for this stranded train.</p>
                      )}
                    </div>
                  ) : (
                    // COMPETING EVU VIEW: Bid count and competitor names are sealed
                    <div className="rounded-lg border border-blue-100 bg-blue-50/50 p-3 text-xs">
                      <div className="flex items-center gap-2 text-blue-900 font-semibold mb-1">
                        <Lock className="h-3.5 w-3.5 text-blue-600" />
                        Sealed Bidding Marketplace
                      </div>
                      <p className="text-slate-600 text-[11px]">
                        Competitor bids are confidential and protected by competition law. Submit your commercial and operational takeover bid directly to {selectedTrain.publisherCompany}.
                      </p>
                    </div>
                  )}

                  {/* Bottom Call-to-Actions */}
                  <div className="pt-2 flex flex-col gap-2 sm:flex-row">
                    <Link href={`/app/trains/${selectedTrain.id}/bids`} className="flex-1">
                      <Button size="sm" className="w-full bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold">
                        {isPublisherRole ? "Manage & Accept Bids" : tr("dashboard.placeBid")}
                      </Button>
                    </Link>
                    <Link href={`/app/technical-services?train=${selectedTrain.id}`} className="sm:w-auto">
                      <Button variant="outline" size="sm" className="w-full border-slate-300 text-slate-700">
                        {tr("dashboard.requestService")}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
