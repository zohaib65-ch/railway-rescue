"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Plus, Search, Train as TrainIcon } from "lucide-react";
import { MOCK_TRAIN_REQUESTS } from "@/lib/data/trains";
import { MOCK_BIDS } from "@/lib/data/bids";
import { TrainRequestStatus } from "@/lib/constants/status";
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

export function DashboardView() {
  const { tr } = useTranslation();
  const { date: selectedDate, setDate: setSelectedDate, regions: selectedRegions, setRegions: setSelectedRegions, traction: selectedTraction, setTraction: setSelectedTraction, requestFilter } = usePlatformFilters();
  const [selectedTrainId, setSelectedTrainId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter trains
  const filteredTrains = useMemo(() => {
    return MOCK_TRAIN_REQUESTS.filter((train) => {
      if (selectedRegions.length > 0) {
        const station = train.stationName;
        // Simple region matching by station
        const regionMap: Record<string, string[]> = {
          Nord: ["Hamburg", "Bremen", "Hannover", "Lübeck", "Rostock"],
          Süd: ["München", "Stuttgart", "Nürnberg", "Frankfurt", "Karlsruhe", "Mannheim", "Augsburg", "Würzburg"],
          West: ["Köln", "Düsseldorf", "Dortmund", "Essen"],
          Ost: ["Berlin", "Leipzig", "Dresden"],
        };
        const matchesRegion = selectedRegions.some((r) =>
          regionMap[r]?.some((city) => station.includes(city))
        );
        if (!matchesRegion) return false;
      }
      if (selectedTraction && train.traction !== selectedTraction) return false;
      if (requestFilter === "takeover" && ![TrainRequestStatus.AVAILABLE, TrainRequestStatus.IN_RESERVATION].includes(train.status)) return false;
      if (requestFilter === "assigned" && train.status !== TrainRequestStatus.ASSIGNED) return false;
      if (requestFilter === "service" && train.status !== TrainRequestStatus.AVAILABLE) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          train.trainNumber.toLowerCase().includes(q) ||
          train.stationName.toLowerCase().includes(q) ||
          train.locomotiveClass.toLowerCase().includes(q) ||
          train.operatingPoint.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedRegions, selectedTraction, searchQuery, requestFilter]);

  const selectedTrain = filteredTrains.find((t) => t.id === selectedTrainId);
  const trainBids = selectedTrain ? MOCK_BIDS.filter((b) => b.trainRequestId === selectedTrain.id) : [];

  // Stats
  const availableCount = MOCK_TRAIN_REQUESTS.filter((t) => t.status === TrainRequestStatus.AVAILABLE).length;
  const reservationCount = MOCK_TRAIN_REQUESTS.filter((t) => t.status === TrainRequestStatus.IN_RESERVATION).length;
  const assignedCount = MOCK_TRAIN_REQUESTS.filter((t) => t.status === TrainRequestStatus.ASSIGNED).length;

  return (
    <div className="space-y-5 bg-[#edf1f5] p-4 sm:p-5 lg:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title={tr("dashboard.title")}
          description=""
        />
        <Link href="/app/trains/new">
          <Button size="sm" className="w-full rounded-md bg-[#2b79ff] text-white hover:bg-[#1f69ea] sm:w-auto">
            <Plus className="h-4 w-4" />
            {tr("dashboard.publish")}
          </Button>
        </Link>
      </div>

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

      <FilterBar
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        selectedRegions={selectedRegions}
        onRegionsChange={setSelectedRegions}
        selectedTraction={selectedTraction}
        onTractionChange={setSelectedTraction}
      />

      {/* Split View: List | Map */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Train List (left) */}
        <div className="lg:col-span-2 space-y-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={tr("dashboard.search")}
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Train cards */}
          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {filteredTrains.length === 0 ? (
              <EmptyState
                icon={TrainIcon}
                title={tr("dashboard.noTrains")}
                description="No stranded trains match your filters."
                action={
                  selectedRegions.length > 0 || selectedTraction
                    ? {
                        label: tr("dashboard.clearFilters"),
                        onClick: () => {
                          setSelectedRegions([]);
                          setSelectedTraction(null);
                          setSearchQuery("");
                        },
                      }
                    : undefined
                }
              />
            ) : (
              filteredTrains.map((train) => (
                <TrainCard
                  key={train.id}
                  train={train}
                  isSelected={selectedTrainId === train.id}
                  onClick={() => setSelectedTrainId(train.id)}
                />
              ))
            )}
          </div>
        </div>

        {/* Map + Details (right) */}
        <div className="lg:col-span-3 space-y-4">
          <RailwayNetworkMap
            trains={filteredTrains}
            selectedTrainId={selectedTrainId}
            onTrainSelect={setSelectedTrainId}
            filteredRegions={selectedRegions.length > 0 ? selectedRegions : undefined}
          />

          {/* Selected train details */}
          {selectedTrain && (
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{tr("dashboard.details", { train: selectedTrain.trainNumber })}</CardTitle>
                  <StatusBadge status={selectedTrain.status} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">{tr("dashboard.location")}</p>
                    <p className="font-medium">{selectedTrain.stationName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{tr("dashboard.locomotive")}</p>
                    <p className="font-medium">{selectedTrain.locomotiveClass}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{tr("filter.traction")}</p>
                    <p className="font-medium">{selectedTrain.traction}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{tr("dashboard.destination")}</p>
                    <p className="font-medium">{selectedTrain.destinationStation}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{tr("dashboard.weight")}</p>
                    <p className="font-medium">{selectedTrain.totalWeight}t</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{tr("dashboard.wagons")}</p>
                    <p className="font-medium">{selectedTrain.numberOfWagons}</p>
                  </div>
                </div>

                {/* Bids preview */}
                {trainBids.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs font-semibold text-muted-foreground mb-2">{tr("dashboard.incomingBids", { count: trainBids.length })}</p>
                    <div className="space-y-2">
                      {trainBids.slice(0, 3).map((bid) => (
                        <div key={bid.id} className="flex flex-wrap items-center justify-between gap-2 text-sm rounded-md bg-muted/50 px-3 py-2">
                          <div className="min-w-0">
                            <p className="font-medium">{bid.bidderCompany}</p>
                            <p className="text-xs text-muted-foreground">{tr("dashboard.eta", { eta: bid.driverEta })}</p>
                          </div>
                          <p className="font-bold text-primary">{formatCurrency(bid.priceOffer)}</p>
                        </div>
                      ))}
                    </div>
                    <Link href={`/app/trains/${selectedTrain.id}/bids`}>
                      <Button variant="outline" size="sm" className="w-full mt-2">
                        {tr("dashboard.viewBids")}
                      </Button>
                    </Link>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <Link href={`/app/trains/${selectedTrain.id}/bids`} className="flex-1">
                    <Button size="sm" className="w-full">{tr("dashboard.placeBid")}</Button>
                  </Link>
                  <Link href={`/app/technical-services?train=${selectedTrain.id}`} className="sm:w-auto">
                    <Button variant="outline" size="sm" className="w-full">{tr("dashboard.requestService")}</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
