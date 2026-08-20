"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Train as TrainIcon,
  ListFilter,
  Map,
  Wrench,
} from "lucide-react";
import { MOCK_TRAIN_REQUESTS } from "@/lib/data/trains";
import { TrainRequestStatus, RequestType } from "@/lib/constants/status";
import { Role } from "@/lib/auth/types";
import { RailwayNetworkMap } from "@/components/map/railway-network-map";
import { FilterBar } from "@/components/railway/filter-bar";
import { TrainCard } from "@/components/railway/train-card";
import { EmptyState } from "@/components/feedback/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePlatformFilters } from "@/components/layout/platform-filters-provider";
import { useTranslation } from "@/components/i18n/locale-provider";

type DashboardTab = "requests" | "map";

export function DashboardView({ userRole }: { userRole?: Role }) {
  const { tr } = useTranslation();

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

  const [activeTab, setActiveTab] = useState<DashboardTab>("requests");
  const [selectedTrainId, setSelectedTrainId] = useState<string | null>(null);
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

  // Stats
  const availableCount = MOCK_TRAIN_REQUESTS.filter((t) => t.status === TrainRequestStatus.AVAILABLE).length;
  const reservationCount = MOCK_TRAIN_REQUESTS.filter((t) => t.status === TrainRequestStatus.IN_RESERVATION).length;
  const assignedCount = MOCK_TRAIN_REQUESTS.filter((t) => t.status === TrainRequestStatus.ASSIGNED).length;

  return (
    <div className="space-y-5 bg-[#edf1f5] p-4 sm:p-5 lg:p-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title={tr("dashboard.title")}
          description="Real DB InfraGO Network & Stranded Freight Train Rescue"
        />

        <div className="flex flex-wrap items-center gap-2">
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

      {/* KPI Stats Cards */}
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

      {/* ──────────── REQUESTS / MAP TAB SWITCHER ──────────── */}
      <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm w-fit">
        <button
          type="button"
          onClick={() => setActiveTab("requests")}
          className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
            activeTab === "requests"
              ? "bg-[#0f172a] text-white shadow-md"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <ListFilter className="h-4 w-4" />
          REQUESTS
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
            activeTab === "requests" ? "bg-white/20 text-white" : "bg-slate-200 text-slate-600"
          }`}>
            {filteredTrains.length}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("map")}
          className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
            activeTab === "map"
              ? "bg-[#2563eb] text-white shadow-md"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <Map className="h-4 w-4" />
          MAP
        </button>
      </div>

      {/* ──────────── TAB CONTENT ──────────── */}
      {activeTab === "requests" ? (
        /* ── REQUESTS TAB ── */
        <div className="space-y-4">
          {/* Search Input */}
          <div className="relative max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search train nr, DS100, freight yard, or EVU..."
              className="pl-10 bg-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Train Request Cards */}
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
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredTrains.map((train) => (
                <TrainCard
                  key={train.id}
                  train={train}
                  isSelected={selectedTrain?.id === train.id}
                  isPublisher={isPublisherRole}
                  userRole={userRole}
                  onClick={() => setSelectedTrainId(train.id)}
                  linkToDetail
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        /* ── MAP TAB ── */
        <div className="space-y-4">
          <RailwayNetworkMap
            trains={filteredTrains}
            selectedTrainId={selectedTrain?.id}
            onTrainSelect={setSelectedTrainId}
            filteredRegions={selectedRegions.length > 0 ? selectedRegions : undefined}
            className="min-h-[620px]"
          />
        </div>
      )}
    </div>
  );
}
