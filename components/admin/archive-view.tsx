"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Archive,
  MapPin,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { TrainRequestStatus } from "@/lib/constants/status";
import { formatCurrency } from "@/lib/utils";
import { DataTable } from "@/components/ui/data-table";
import { getArchiveColumns, type ArchivedRequestItem } from "@/components/columns/archive-columns";

const MOCK_ARCHIVE: ArchivedRequestItem[] = [
  {
    id: "TR-A001",
    trainNumber: "IC 2044",
    stationName: "Hannover Hbf",
    status: TrainRequestStatus.COMPLETED,
    publisherCompany: "Deutsche Bahn AG",
    assignedCompany: "FlixTrain GmbH",
    publishedAt: "2024-12-10T06:00:00",
    resolvedAt: "2024-12-10T12:00:00",
    finalPrice: 3900,
  },
  {
    id: "TR-A002",
    trainNumber: "RE 1180",
    stationName: "Leipzig Hbf",
    status: TrainRequestStatus.CANCELLED,
    publisherCompany: "Deutsche Bahn AG",
    publishedAt: "2024-12-09T14:00:00",
    resolvedAt: "2024-12-09T15:30:00",
  },
  {
    id: "TR-A003",
    trainNumber: "ICE 708",
    stationName: "Stuttgart Hbf",
    status: TrainRequestStatus.COMPLETED,
    publisherCompany: "FlixTrain GmbH",
    assignedCompany: "Northrail GmbH",
    publishedAt: "2024-12-08T08:00:00",
    resolvedAt: "2024-12-08T16:00:00",
    finalPrice: 5200,
  },
  {
    id: "TR-A004",
    trainNumber: "GZ 3301",
    stationName: "Dortmund Hbf",
    status: TrainRequestStatus.CANCELLED,
    publisherCompany: "Deutsche Bahn AG",
    publishedAt: "2024-12-07T10:00:00",
    resolvedAt: "2024-12-07T10:45:00",
  },
  {
    id: "TR-A005",
    trainNumber: "DGS 91204",
    stationName: "Nürnberg Rbf",
    status: TrainRequestStatus.COMPLETED,
    publisherCompany: "Captrain Deutschland GmbH",
    assignedCompany: "Railpool GmbH",
    publishedAt: "2024-12-05T09:00:00",
    resolvedAt: "2024-12-05T18:00:00",
    finalPrice: 4600,
  },
  {
    id: "TR-A006",
    trainNumber: "KT 50291",
    stationName: "Bremen Rbf",
    status: TrainRequestStatus.COMPLETED,
    publisherCompany: "TX Logistik AG",
    assignedCompany: "DB Cargo AG",
    publishedAt: "2024-12-04T11:00:00",
    resolvedAt: "2024-12-04T15:30:00",
    finalPrice: 3850,
  },
];

export function ArchiveView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<TrainRequestStatus | null>(null);

  const columns = useMemo(() => getArchiveColumns(), []);

  const completedCount = MOCK_ARCHIVE.filter((r) => r.status === TrainRequestStatus.COMPLETED).length;
  const cancelledCount = MOCK_ARCHIVE.filter((r) => r.status === TrainRequestStatus.CANCELLED).length;

  const filtered = useMemo(() => {
    return MOCK_ARCHIVE.filter((r) => {
      if (statusFilter && r.status !== statusFilter) return false;
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        r.trainNumber.toLowerCase().includes(q) ||
        r.stationName.toLowerCase().includes(q) ||
        r.publisherCompany.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q) ||
        (r.assignedCompany && r.assignedCompany.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, statusFilter]);

  return (
    <div className="space-y-4 sm:space-y-6 bg-[#edf1f5] p-3.5 sm:p-5 lg:p-6 min-h-screen">
      {/* Top Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title="Historical Archive"
          description="Permanent records of completed takeover rescues, settled invoices, and cancelled requests"
        />

        <div className="flex items-center gap-1.5 rounded-lg bg-[#0f1d2e] border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 w-fit font-mono shadow-2xs">
          <Archive className="h-3.5 w-3.5 text-[#2b79ff]" />
          <span>{MOCK_ARCHIVE.length} Total Archive Records</span>
        </div>
      </div>

      {/* ──────── KPI Summary Counters ──────── */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-[#0f1d2e] p-3 sm:px-4 sm:py-3 text-slate-100 shadow-2xs">
          <p className="text-[11px] sm:text-xs font-medium text-slate-300">Total Archived</p>
          <p className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold">{MOCK_ARCHIVE.length}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#0f1d2e] p-3 sm:px-4 sm:py-3 text-slate-100 shadow-2xs">
          <p className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" /> Successfully Completed
          </p>
          <p className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold text-emerald-400">{completedCount}</p>
        </div>

        <div className="col-span-2 lg:col-span-1 rounded-xl border border-slate-200 bg-[#0f1d2e] p-3 sm:px-4 sm:py-3 text-slate-100 shadow-2xs">
          <p className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-slate-300">
            <span className="h-2 w-2 rounded-full bg-slate-500 shrink-0" /> Cancelled Requests
          </p>
          <p className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold text-slate-400">{cancelledCount}</p>
        </div>
      </div>

      {/* ──────── Search & Filter Control Bar ──────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 shadow-2xs">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search train nr, archive ID, station, or EVU..."
            className="pl-9 bg-slate-50 border-slate-200 text-xs sm:text-sm h-9 sm:h-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Status Filter Tabs (Consistent Segmented Control) */}
        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/70 p-1 text-xs overflow-x-auto shrink-0">
          <button
            type="button"
            onClick={() => setStatusFilter(null)}
            className={`rounded px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer shrink-0 ${
              statusFilter === null
                ? "bg-white text-slate-900 shadow-2xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All ({MOCK_ARCHIVE.length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter(TrainRequestStatus.COMPLETED)}
            className={`rounded px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer shrink-0 ${
              statusFilter === TrainRequestStatus.COMPLETED
                ? "bg-white text-emerald-600 shadow-2xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Completed ({completedCount})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter(TrainRequestStatus.CANCELLED)}
            className={`rounded px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer shrink-0 ${
              statusFilter === TrainRequestStatus.CANCELLED
                ? "bg-white text-slate-700 shadow-2xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Cancelled ({cancelledCount})
          </button>
        </div>
      </div>

      {/* ──────── DESKTOP TABLE VIEW ──────── */}
      <div className="hidden md:block">
        <DataTable
          data={filtered}
          columns={columns}
          pageSize={5}
          pageSizeOptions={[5, 10, 20]}
          emptyMessage="No historical archive records match your filters."
          minWidth="min-w-[800px]"
        />
      </div>

      {/* ──────── MOBILE CARDS VIEW ──────── */}
      <div className="md:hidden space-y-3.5">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
            <EmptyState
              icon={Archive}
              title="No archive records"
              description="No historical records match your query."
            />
          </div>
        ) : (
          filtered.map((req) => (
            <Card
              key={req.id}
              className="border-slate-200 bg-white shadow-2xs rounded-xl overflow-hidden"
            >
              <CardContent className="p-4 space-y-3">
                {/* Header: Train Number, ID & Status */}
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-base font-bold font-mono text-slate-950">{req.trainNumber}</p>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-mono font-bold text-slate-600 border border-slate-200">
                        {req.id}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium mt-0.5 flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[#2b79ff]" />
                      {req.stationName}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <StatusBadge status={req.status} />
                  </div>
                </div>

                {/* Details Box */}
                <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-2.5 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Publishing EVU:</span>
                    <span className="font-semibold text-slate-900">{req.publisherCompany}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Assigned Rescuer:</span>
                    <span className="font-semibold text-slate-800">
                      {req.assignedCompany || <span className="text-slate-400 italic">None (Cancelled)</span>}
                    </span>
                  </div>
                  {req.finalPrice && (
                    <div className="flex justify-between border-t border-slate-200/60 pt-1 text-xs">
                      <span className="text-slate-700 font-bold">Settled Amount:</span>
                      <span className="font-bold text-emerald-700 font-mono">
                        {formatCurrency(req.finalPrice)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Timestamps */}
                <div className="flex items-center justify-between text-[10.5px] font-mono text-slate-500 pt-1 border-t border-slate-100">
                  <span>Published: {new Date(req.publishedAt).toLocaleDateString("de-DE")}</span>
                  <span>Resolved: {new Date(req.resolvedAt).toLocaleDateString("de-DE")}</span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
