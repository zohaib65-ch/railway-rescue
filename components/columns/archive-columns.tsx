"use client";

import { StatusBadge } from "@/components/status/status-badge";
import { formatCurrency } from "@/lib/utils";
import { type TrainRequestStatus } from "@/lib/constants/status";
import { type ColumnDef } from "@/components/ui/data-table";

export interface ArchivedRequestItem {
  id: string;
  trainNumber: string;
  stationName: string;
  status: TrainRequestStatus;
  publisherCompany: string;
  assignedCompany?: string;
  publishedAt: string;
  resolvedAt: string;
  finalPrice?: number;
}

export function getArchiveColumns(): ColumnDef<ArchivedRequestItem>[] {
  return [
    {
      id: "id",
      header: "Archive ID",
      cell: (req) => (
        <span className="font-mono font-bold text-xs text-slate-900">
          {req.id}
        </span>
      ),
    },
    {
      id: "trainNumber",
      header: "Train Number",
      cell: (req) => (
        <span className="font-mono font-bold text-xs text-slate-950">
          {req.trainNumber}
        </span>
      ),
    },
    {
      id: "stationName",
      header: "Location / Station",
      cell: (req) => (
        <span className="font-semibold text-slate-800 text-xs truncate max-w-[160px] block">
          {req.stationName}
        </span>
      ),
    },
    {
      id: "publisherCompany",
      header: "Publishing EVU",
      cell: (req) => (
        <span className="text-xs font-semibold text-slate-700">
          {req.publisherCompany}
        </span>
      ),
    },
    {
      id: "assignedCompany",
      header: "Assigned Rescuer",
      cell: (req) => (
        <span className="text-xs text-slate-600">
          {req.assignedCompany ? (
            <span className="font-semibold text-slate-800">{req.assignedCompany}</span>
          ) : (
            <span className="text-slate-400 italic">None (Cancelled)</span>
          )}
        </span>
      ),
    },
    {
      id: "finalPrice",
      header: "Final Amount",
      cell: (req) => (
        <span className="font-mono font-bold text-xs text-slate-900">
          {req.finalPrice ? formatCurrency(req.finalPrice) : "—"}
        </span>
      ),
    },
    {
      id: "status",
      header: "Status",
      cell: (req) => <StatusBadge status={req.status} />,
    },
    {
      id: "resolvedAt",
      header: "Resolved Date",
      headerClassName: "text-right",
      className: "text-right font-mono text-[11px] text-slate-600",
      cell: (req) => (
        <span>
          {new Date(req.resolvedAt).toLocaleDateString("de-DE", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          })}
        </span>
      ),
    },
  ];
}
