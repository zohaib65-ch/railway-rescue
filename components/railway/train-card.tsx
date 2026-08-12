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
        "w-full text-left rounded-lg border p-4 transition-all hover:bg-muted/50",
        isSelected
          ? "border-primary bg-primary/5 ring-1 ring-primary"
          : "border-border bg-card"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted">
            <TrainIcon className="h-4 w-4 text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-semibold">{train.trainNumber}</p>
            <p className="text-xs text-muted-foreground font-mono">{train.locomotiveClass}</p>
          </div>
        </div>
        <StatusBadge status={train.status} />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <MapPin className="h-3 w-3 shrink-0" />
          <span className="truncate">{train.stationName} ({train.operatingPoint})</span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Clock className="h-3 w-3 shrink-0" />
          <span>Parked: {train.parkingDuration}</span>
        </div>
      </div>

      {train.bidsCount > 0 && (
        <p className="mt-2 text-xs text-primary font-medium">
          {train.bidsCount} bid{train.bidsCount > 1 ? "s" : ""} received
        </p>
      )}
    </button>
  );
}
