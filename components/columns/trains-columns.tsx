"use client";

import Link from "next/link";
import { UserCheck, Zap, ShieldCheck, ExternalLink, Wrench } from "lucide-react";
import { type TrainRequest } from "@/lib/data/trains";
import { MOCK_BIDS } from "@/lib/data/bids";
import { RequestType } from "@/lib/constants/status";
import { Role } from "@/lib/auth/types";
import { StatusBadge } from "@/components/status/status-badge";
import { Button } from "@/components/ui/button";
import { type ColumnDef } from "@/components/ui/data-table";

interface GetTrainsColumnsOptions {
  userRole?: Role;
  formatDateTime?: (isoString?: string) => string;
}

export function getTrainsColumns({
  userRole,
  formatDateTime,
}: GetTrainsColumnsOptions = {}): ColumnDef<TrainRequest>[] {
  const defaultFormat = (isoString?: string) => {
    if (!isoString) return "—";
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString("de-DE", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return isoString;
    }
  };

  const formatDate = formatDateTime || defaultFormat;

  return [
    {
      id: "trainNumber",
      header: "Train Number",
      cell: (train) => (
        <span className="font-bold font-mono text-slate-950 text-xs">
          {train.trainNumber}
        </span>
      ),
    },
    {
      id: "publisher",
      header: "Publisher EVU",
      cell: (train) => (
        <span className="font-medium text-slate-700 text-xs truncate max-w-[150px] block" title={train.publisherCompany}>
          {train.publisherCompany}
        </span>
      ),
    },
    {
      id: "requirement",
      header: "Requirement",
      cell: (train) => (
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 text-xs">
          {train.requestType === RequestType.PERSONNEL_ONLY ? (
            <>
              <UserCheck className="h-3.5 w-3.5 text-blue-600 shrink-0" />
              <span className="truncate">Personnel Only {train.existingLocomotive && `(${train.existingLocomotive})`}</span>
            </>
          ) : train.requestType === RequestType.LOCOMOTIVE_ONLY ? (
            <>
              <Zap className="h-3.5 w-3.5 text-amber-600 shrink-0" />
              <span className="truncate">Loco Only ({train.locomotiveRequirement})</span>
            </>
          ) : (
            <>
              <ShieldCheck className="h-3.5 w-3.5 text-purple-600 shrink-0" />
              <span className="truncate">Loco + Personnel</span>
            </>
          )}
        </span>
      ),
    },
    {
      id: "origin",
      header: "Origin / DS100",
      cell: (train) => (
        <div>
          <span className="font-semibold text-slate-900 block truncate max-w-[140px]">{train.stationName}</span>
          <span className="font-mono text-slate-500 font-bold text-[10.5px]">[{train.operatingPoint}]</span>
        </div>
      ),
    },
    {
      id: "destination",
      header: "Destination / DS100",
      cell: (train) => (
        <div>
          <span className="font-semibold text-slate-900 block truncate max-w-[140px]">{train.destinationStation}</span>
          <span className="font-mono text-slate-500 font-bold text-[10.5px]">[{train.destinationOperatingPoint}]</span>
        </div>
      ),
    },
    {
      id: "etd",
      header: "Req. ETD",
      cell: (train) => (
        <span className="font-mono text-slate-700 text-[11px]">
          {formatDate(train.requiredDeparture)}
        </span>
      ),
    },
    {
      id: "eta",
      header: "Req. ETA",
      cell: (train) => (
        <span className="font-mono text-slate-700 text-[11px]">
          {formatDate(train.requiredArrival)}
        </span>
      ),
    },
    {
      id: "status",
      header: "Status",
      cell: (train) => <StatusBadge status={train.status} />,
    },
    {
      id: "actions",
      header: "Actions",
      headerClassName: "text-right",
      className: "text-right",
      cell: (train) => {
        const bidsCount = MOCK_BIDS.filter((b) => b.trainRequestId === train.id).length;
        if (userRole === Role.WTU_INSPECTOR) {
          return (
            <Link href="/app/technical-services">
              <Button
                size="sm"
                variant="outline"
                className="text-xs h-8 px-2.5 cursor-pointer border-slate-300 font-semibold text-slate-800 hover:bg-slate-100 shadow-2xs"
              >
                <Wrench className="h-3 w-3 mr-1 text-[#2b79ff]" />
                Technical Service
              </Button>
            </Link>
          );
        }

        return (
          <Link href={`/app/trains/${train.id}/bids`}>
            <Button
              size="sm"
              variant="outline"
              className="text-xs h-8 px-2.5 cursor-pointer border-slate-300 font-semibold text-[#2b79ff] hover:bg-[#2b79ff]/10 hover:border-[#2b79ff] shadow-2xs"
            >
              <ExternalLink className="h-3 w-3 mr-1" />
              Bids ({bidsCount})
            </Button>
          </Link>
        );
      },
    },
  ];
}
