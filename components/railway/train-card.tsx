import { MapPin, Clock, Train as TrainIcon } from "lucide-react";
import { type TrainRequest } from "@/lib/data/trains";
import { StatusBadge } from "@/components/status/status-badge";
import { cn } from "@/lib/utils";

interface TrainCardProps {
  train: TrainRequest;
  isSelected?: boolean;
  onClick?: () => void;
}

export function TrainCard({ train, isSelected, onClick }: TrainCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full rounded-xl border p-3 text-left transition-all shadow-sm",
        isSelected
          ? "border-[#2b79ff] bg-[#eef5ff] ring-1 ring-[#2b79ff]/20"
          : "border-slate-200 bg-[#f8fafc] hover:bg-slate-50"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#e9eef5] text-slate-700">
            <TrainIcon className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">{train.trainNumber}</p>
            <p className="text-[11px] font-medium text-slate-500">{train.locomotiveClass}</p>
          </div>
        </div>
        <StatusBadge status={train.status} />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-1.5 text-slate-600">
          <MapPin className="h-3 w-3 shrink-0" />
          <span className="truncate">{train.stationName} ({train.operatingPoint})</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-600">
          <Clock className="h-3 w-3 shrink-0" />
          <span>Parked: {train.parkingDuration}</span>
        </div>
      </div>

      {train.bidsCount > 0 && (
        <p className="mt-2 text-xs font-medium text-slate-500">
          {train.bidsCount} bid{train.bidsCount > 1 ? "s" : ""} received
        </p>
      )}
    </button>
  );
}
