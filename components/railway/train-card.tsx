import Link from "next/link";
import {
  MapPin,
  Clock,
  ArrowRight,
  UserCheck,
  ShieldCheck,
  Zap,
  ExternalLink,
  Wrench,
} from "lucide-react";
import { type TrainRequest } from "@/lib/data/trains";
import { RequestType, LocomotiveRequirement } from "@/lib/constants/status";
import { Role } from "@/lib/auth/types";
import { StatusBadge } from "@/components/status/status-badge";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface TrainCardProps {
  train: TrainRequest;
  isSelected?: boolean;
  isPublisher?: boolean;
  userRole?: Role;
  onClick?: () => void;
  /** When true, shows an action link button at the bottom */
  linkToDetail?: boolean;
}

export function TrainCard({
  train,
  isSelected,
  isPublisher = false,
  userRole,
  onClick,
  linkToDetail = false,
}: TrainCardProps) {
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
        badgeBg: "bg-blue-50 text-blue-700 border-blue-200/80",
        icon: UserCheck,
      };
    }
    if (train.requestType === RequestType.LOCOMOTIVE_ONLY) {
      const reqLabel =
        train.locomotiveRequirement === LocomotiveRequirement.DIESEL_VLOK
          ? "Diesel"
          : train.locomotiveRequirement === LocomotiveRequirement.ELECTRIC
          ? "Electric"
          : train.locomotiveRequirement === LocomotiveRequirement.DUAL_MODE
          ? "Dual-Mode"
          : "Locomotive";
      return {
        label: `Locomotive only (${reqLabel}) · ${train.traction}`,
        badgeBg: "bg-amber-50 text-amber-800 border-amber-200/80",
        icon: Zap,
      };
    }
    // LOCOMOTIVE_AND_PERSONNEL
    const reqLabel =
      train.locomotiveRequirement === LocomotiveRequirement.DIESEL_VLOK
        ? "Diesel"
        : train.locomotiveRequirement === LocomotiveRequirement.ELECTRIC
        ? "Electric"
        : train.locomotiveRequirement === LocomotiveRequirement.DUAL_MODE
        ? "Dual-Mode"
        : "";
    return {
      label: `Loco + Personnel (${reqLabel ? `${reqLabel} · ` : ""}${train.traction})`,
      badgeBg: "bg-purple-50 text-purple-700 border-purple-200/80",
      icon: ShieldCheck,
    };
  };

  const reqDisplay = getRequirementDisplay();
  const ReqIcon = reqDisplay.icon;

  return (
    <div
      onClick={onClick}
      className={cn(
        "w-full rounded-xl border p-3.5 sm:p-4 text-left transition-all shadow-2xs cursor-pointer flex flex-col justify-between overflow-hidden",
        isSelected
          ? "border-[#2b79ff] bg-[#f0f6ff] ring-2 ring-[#2b79ff]/25"
          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
      )}
    >
      <div className="space-y-2.5">
        {/* Header: Train Number + EVU + Status */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="text-sm sm:text-base font-bold font-mono text-slate-950 tracking-tight">
                {train.trainNumber}
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 truncate max-w-[150px] sm:max-w-[200px]">
                {train.publisherCompany}
              </span>
            </div>

            {/* Requirement pill */}
            <div
              className={cn(
                "mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border max-w-full",
                reqDisplay.badgeBg
              )}
            >
              <ReqIcon className="h-3 w-3 shrink-0" />
              <span className="truncate">{reqDisplay.label}</span>
            </div>
          </div>

          <div className="shrink-0 pt-0.5">
            <StatusBadge status={train.status} />
          </div>
        </div>

        {/* Origin & Destination Operating Points (DS100) */}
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

        {/* Operational Timings: ETD & ETA */}
        <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-2 text-[11px]">
          <div className="min-w-0">
            <span className="text-slate-500 block text-[9px] uppercase tracking-wider font-bold truncate">
              Req. ETD (Departure)
            </span>
            <span className="font-semibold text-slate-900 font-mono text-[10.5px] sm:text-xs block truncate mt-0.5">
              {formatDateTime(train.requiredDeparture)}
            </span>
          </div>

          <div className="min-w-0 text-right sm:text-left sm:pl-2">
            <span className="text-slate-500 block text-[9px] uppercase tracking-wider font-bold truncate">
              Req. ETA (Arrival)
            </span>
            <span className="font-semibold text-slate-900 font-mono text-[10.5px] sm:text-xs block truncate mt-0.5">
              {formatDateTime(train.requiredArrival)}
            </span>
          </div>
        </div>

        {/* Parking Window + Technical Specs */}
        <div className="flex flex-wrap items-center justify-between gap-y-1.5 border-t border-slate-100 pt-2 text-[10.5px] text-slate-600">
          <div className="flex items-center gap-1 min-w-0">
            <Clock className="h-3 w-3 text-slate-500 shrink-0" />
            <span className="truncate">
              Parked from: <strong className="text-slate-800 font-mono">{formatDateTime(train.parkedFrom)}</strong>
            </span>
          </div>

          {/* Specs: Length, Weight, Wagons */}
          <div className="flex items-center gap-1.5 font-mono text-slate-600 shrink-0 font-medium">
            <span>{train.trainLength}m</span>
            <span>·</span>
            <span>{train.totalWeight}t</span>
            <span>·</span>
            <span>{train.numberOfWagons} wgn</span>
          </div>
        </div>

        {/* Bid Count — STRICTLY visible ONLY to publisher */}
        {isPublisher && train.bidsCount > 0 && (
          <div className="pt-1.5 border-t border-dashed border-slate-200 flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#2b79ff]">
              {train.bidsCount} bid{train.bidsCount > 1 ? "s" : ""} received
            </span>
            <span className="text-[10px] text-slate-500">(Visible only to publisher)</span>
          </div>
        )}
      </div>

      {/* Action Link Button — dynamically routed based on user role */}
      {linkToDetail && (
        <div className="mt-3 pt-2 border-t border-slate-100">
          {userRole === Role.WTU_INSPECTOR ? (
            <Link
              href="/app/technical-services"
              onClick={(e) => e.stopPropagation()}
              className="block w-full"
            >
              <Button
                size="sm"
                className="w-full bg-[#0f172a] text-white hover:bg-slate-800 font-semibold text-xs h-9 shadow-2xs cursor-pointer"
              >
                <Wrench className="h-3.5 w-3.5 mr-1.5 text-blue-400" />
                Technical Services (WTÜ)
              </Button>
            </Link>
          ) : (
            <Link
              href={`/app/trains/${train.id}/bids`}
              onClick={(e) => e.stopPropagation()}
              className="block w-full"
            >
              <Button
                size="sm"
                className="w-full bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold text-xs h-9 shadow-2xs cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                Open Request
              </Button>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
