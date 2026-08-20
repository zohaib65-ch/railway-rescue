import Link from "next/link";
import { MapPin, Clock, ArrowRight, UserCheck, ShieldCheck, Zap, ExternalLink } from "lucide-react";
import { type TrainRequest } from "@/lib/data/trains";
import { RequestType, LocomotiveRequirement } from "@/lib/constants/status";
import { StatusBadge } from "@/components/status/status-badge";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface TrainCardProps {
  train: TrainRequest;
  isSelected?: boolean;
  isPublisher?: boolean;
  onClick?: () => void;
  /** When true, shows an "Open Request" link button at the bottom */
  linkToDetail?: boolean;
}

export function TrainCard({ train, isSelected, isPublisher = false, onClick, linkToDetail = false }: TrainCardProps) {
  // Format Date + Time
  const formatDateTime = (isoString: string) => {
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

  // Requirement label construction
  const getRequirementDisplay = () => {
    if (train.requestType === RequestType.PERSONNEL_ONLY) {
      return {
        label: train.existingLocomotive
          ? `Personnel only (${train.existingLocomotive})`
          : "Personnel only required",
        badgeBg: "bg-blue-50 text-blue-700 border-blue-200",
        icon: UserCheck,
      };
    }
    if (train.requestType === RequestType.LOCOMOTIVE_ONLY) {
      const reqLabel = train.locomotiveRequirement === LocomotiveRequirement.DIESEL_VLOK
        ? "Diesel (V-Lok)"
        : train.locomotiveRequirement === LocomotiveRequirement.ELECTRIC
        ? "Electric (15 kV)"
        : train.locomotiveRequirement === LocomotiveRequirement.DUAL_MODE
        ? "Dual-Mode"
        : "Locomotive";
      return {
        label: `Locomotive only (${reqLabel})`,
        badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
        icon: Zap,
      };
    }
    // LOCOMOTIVE_AND_PERSONNEL
    const reqLabel = train.locomotiveRequirement === LocomotiveRequirement.DIESEL_VLOK
      ? " · Diesel (V-Lok)"
      : train.locomotiveRequirement === LocomotiveRequirement.ELECTRIC
      ? " · Electric"
      : train.locomotiveRequirement === LocomotiveRequirement.DUAL_MODE
      ? " · Dual-Mode"
      : "";
    return {
      label: `Locomotive + Personnel required${reqLabel}`,
      badgeBg: "bg-purple-50 text-purple-700 border-purple-200",
      icon: ShieldCheck,
    };
  };

  const reqDisplay = getRequirementDisplay();
  const ReqIcon = reqDisplay.icon;

  return (
    <div
      onClick={onClick}
      className={cn(
        "w-full rounded-xl border p-3.5 text-left transition-all shadow-2xs cursor-pointer",
        isSelected
          ? "border-[#2b79ff] bg-[#f0f6ff] ring-2 ring-[#2b79ff]/25"
          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80"
      )}
    >
      {/* Header: Train Number + EVU + Status */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-bold tracking-tight text-slate-950 font-mono">{train.trainNumber}</p>
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
              {train.publisherCompany}
            </span>
          </div>
          {/* Requirement pill */}
          <div className={cn("mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium border", reqDisplay.badgeBg)}>
            <ReqIcon className="h-3 w-3 shrink-0" />
            <span className="truncate">{reqDisplay.label}</span>
          </div>
        </div>
        <StatusBadge status={train.status} />
      </div>

      {/* Origin & Destination Operating Points (DS100) */}
      <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-slate-800">
        <MapPin className="h-3.5 w-3.5 text-[#2b79ff] shrink-0" />
        <span className="truncate font-semibold">{train.stationName} <span className="text-slate-600 font-mono font-bold">[{train.operatingPoint}]</span></span>
        <ArrowRight className="h-3 w-3 text-slate-400 shrink-0" />
        <span className="truncate text-slate-600">{train.destinationStation} <span className="text-slate-600 font-mono font-bold">[{train.destinationOperatingPoint}]</span></span>
      </div>

      {/* Operational Timings: ETD & ETA + Parked Info */}
      <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-2 text-[11px]">
        <div className="text-slate-600">
          <span className="text-slate-600 block text-[10px] uppercase tracking-wider font-semibold">ETD (Req. Departure)</span>
          <span className="font-semibold text-slate-800 font-mono">{formatDateTime(train.requiredDeparture)}</span>
        </div>
        <div className="text-slate-600">
          <span className="text-slate-600 block text-[10px] uppercase tracking-wider font-semibold">ETA (Req. Arrival)</span>
          <span className="font-semibold text-slate-800 font-mono">{formatDateTime(train.requiredArrival)}</span>
        </div>
      </div>

      {/* Parking + Weight + Wagons */}
      <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-600">
        <div className="flex items-center gap-1">
          <Clock className="h-3 w-3 text-slate-500" />
          <span>Parked from: <strong className="text-slate-700">{formatDateTime(train.parkedFrom)}</strong></span>
        </div>
        <span className="font-mono text-slate-600">{train.trainLength}m · {train.totalWeight}t · {train.numberOfWagons} wgn</span>
      </div>

      {/* Bid Count — STRICTLY visible ONLY to publisher */}
      {isPublisher && train.bidsCount > 0 && (
        <div className="mt-2 pt-1.5 border-t border-dashed border-slate-200 flex items-center justify-between text-[11px]">
          <span className="font-semibold text-[#2b79ff]">
            {train.bidsCount} bid{train.bidsCount > 1 ? "s" : ""} received
          </span>
          <span className="text-[10px] text-slate-600">(Visible only to publisher)</span>
        </div>
      )}

      {/* Open Request Link — shown when used in REQUESTS tab */}
      {linkToDetail && (
        <div className="mt-2.5 pt-2 border-t border-slate-100">
          <Link href={`/app/trains/${train.id}/bids`} onClick={(e) => e.stopPropagation()}>
            <Button size="sm" className="w-full bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold text-xs cursor-pointer">
              <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
              Open Request
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
