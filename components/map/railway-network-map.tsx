"use client";

import { useState } from "react";
import { Minus, Plus, RotateCcw, MapPinOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { STATIONS, CONNECTIONS } from "@/lib/data/stations";
import { TrainRequestStatus } from "@/lib/constants/status";
import { type TrainRequest } from "@/lib/data/trains";
import { cn } from "@/lib/utils";

interface RailwayNetworkMapProps {
  trains: TrainRequest[];
  selectedTrainId?: string | null;
  onTrainSelect?: (trainId: string) => void;
  filteredRegions?: string[];
  className?: string;
}

const STATUS_COLORS: Record<TrainRequestStatus, string> = {
  [TrainRequestStatus.AVAILABLE]: "#EF4444",
  [TrainRequestStatus.IN_RESERVATION]: "#F97316",
  [TrainRequestStatus.ASSIGNED]: "#22C55E",
  [TrainRequestStatus.CANCELLED]: "#6B7280",
  [TrainRequestStatus.COMPLETED]: "#3B82F6",
};

export function RailwayNetworkMap({
  trains,
  selectedTrainId,
  onTrainSelect,
  filteredRegions,
  className,
}: RailwayNetworkMapProps) {
  const [hoveredStation, setHoveredStation] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);

  // Group trains by station
  const trainsByStation = trains.reduce<Record<string, TrainRequest[]>>((acc, train) => {
    if (!acc[train.stationId]) acc[train.stationId] = [];
    acc[train.stationId].push(train);
    return acc;
  }, {});

  const filteredStations = filteredRegions?.length
    ? STATIONS.filter((s) => filteredRegions.includes(s.region))
    : STATIONS;

  const filteredStationIds = new Set(filteredStations.map((s) => s.id));

  return (
    <div className={cn("relative bg-card rounded-lg border border-border overflow-hidden", className)}>
      {/* Map Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div>
          <h3 className="text-sm font-semibold">Germany Railway Network</h3>
          <p className="text-xs text-muted-foreground">Schematic overview — {trains.length} active requests</p>
        </div>
        {/* Legend */}
        <div className="hidden sm:flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
            <span className="text-muted-foreground">Available</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
            <span className="text-muted-foreground">In Reservation</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
            <span className="text-muted-foreground">Assigned</span>
          </div>
        </div>
      </div>

      {trains.length === 0 ? (
        <div className="flex min-h-72 flex-col items-center justify-center gap-2 p-6 text-center"><MapPinOff className="h-7 w-7 text-muted-foreground" /><p className="text-sm font-semibold">No requests on this map</p><p className="max-w-sm text-xs text-muted-foreground">Adjust the region or traction filters to show active stranded-train requests.</p></div>
      ) : <>
      <div className="absolute right-3 top-14 z-10 flex flex-col gap-1 rounded-md border bg-card p-1 shadow-sm"><Button size="icon" variant="ghost" className="h-7 w-7" aria-label="Zoom in" onClick={() => setZoom((value) => Math.min(1.4, value + 0.1))}><Plus className="h-3.5 w-3.5" /></Button><Button size="icon" variant="ghost" className="h-7 w-7" aria-label="Zoom out" onClick={() => setZoom((value) => Math.max(0.8, value - 0.1))}><Minus className="h-3.5 w-3.5" /></Button><Button size="icon" variant="ghost" className="h-7 w-7" aria-label="Reset map zoom" onClick={() => setZoom(1)}><RotateCcw className="h-3.5 w-3.5" /></Button></div>
      {/* SVG Map */}
      <svg
        viewBox="0 0 100 90"
        className="w-full h-auto min-h-[300px] origin-center transition-transform md:min-h-[400px] lg:min-h-[500px]"
        style={{ transform: `scale(${zoom})` }}
        role="img"
        aria-label="German railway network schematic map"
      >
        {/* Connections */}
        {CONNECTIONS.map((conn) => {
          const from = STATIONS.find((s) => s.id === conn.from);
          const to = STATIONS.find((s) => s.id === conn.to);
          if (!from || !to) return null;
          const dimmed = !filteredStationIds.has(from.id) && !filteredStationIds.has(to.id);
          return (
            <line
              key={`${conn.from}-${conn.to}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={dimmed ? "#1E293B" : "#334155"}
              strokeWidth="0.4"
              strokeLinecap="round"
            />
          );
        })}

        {/* Station nodes */}
        {STATIONS.map((station) => {
          const stationTrains = trainsByStation[station.id] || [];
          const hasTrains = stationTrains.length > 0;
          const isDimmed = !filteredStationIds.has(station.id);
          const isHovered = hoveredStation === station.id;
          const hasSelectedTrain = stationTrains.some((t) => t.id === selectedTrainId);

          // Determine the color based on most urgent train status
          let statusColor = "#475569";
          if (hasTrains) {
            const availableTrains = stationTrains.filter((t) => t.status === TrainRequestStatus.AVAILABLE);
            const reservedTrains = stationTrains.filter((t) => t.status === TrainRequestStatus.IN_RESERVATION);
            if (availableTrains.length > 0) statusColor = STATUS_COLORS[TrainRequestStatus.AVAILABLE];
            else if (reservedTrains.length > 0) statusColor = STATUS_COLORS[TrainRequestStatus.IN_RESERVATION];
            else statusColor = STATUS_COLORS[stationTrains[0].status];
          }

          return (
            <g
              key={station.id}
              onMouseEnter={() => setHoveredStation(station.id)}
              onMouseLeave={() => setHoveredStation(null)}
              onClick={() => {
                if (hasTrains && stationTrains[0] && onTrainSelect) {
                  onTrainSelect(stationTrains[0].id);
                }
              }}
              onKeyDown={(event) => {
                if (hasTrains && (event.key === "Enter" || event.key === " ")) {
                  event.preventDefault();
                  onTrainSelect?.(stationTrains[0].id);
                }
              }}
              className={hasTrains ? "cursor-pointer" : ""}
              role={hasTrains ? "button" : undefined}
              tabIndex={hasTrains ? 0 : undefined}
              aria-label={`${station.name}${hasTrains ? ` — ${stationTrains.length} train(s)` : ""}`}
            >
              {/* Pulse ring for stations with trains */}
              {hasTrains && (
                <circle
                  cx={station.x}
                  cy={station.y}
                  r={hasSelectedTrain ? 3 : 2.2}
                  fill="none"
                  stroke={statusColor}
                  strokeWidth="0.3"
                  opacity="0.4"
                >
                  <animate
                    attributeName="r"
                    from={hasSelectedTrain ? 2.5 : 1.8}
                    to={hasSelectedTrain ? 4 : 3}
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    from="0.6"
                    to="0"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}

              {/* Station dot */}
              <circle
                cx={station.x}
                cy={station.y}
                r={hasSelectedTrain ? 1.8 : hasTrains ? 1.4 : 0.8}
                fill={isDimmed ? "#1E293B" : hasTrains ? statusColor : "#475569"}
                stroke={hasSelectedTrain ? "#FFFFFF" : "none"}
                strokeWidth="0.3"
              />

              {/* Station label */}
              <text
                x={station.x}
                y={station.y + (station.y < 20 ? -2.5 : 3.5)}
                textAnchor="middle"
                className={cn(
                  "select-none pointer-events-none",
                  isDimmed ? "fill-[#1E293B]" : isHovered || hasSelectedTrain ? "fill-[#F1F5F9]" : "fill-[#94A3B8]"
                )}
                fontSize="2.2"
                fontWeight={hasTrains ? "600" : "400"}
                fontFamily="var(--font-sans)"
              >
                {station.name.replace(" Hbf", "").replace(" (Main)", "")}
              </text>

              {/* Train count badge */}
              {hasTrains && stationTrains.length > 1 && (
                <>
                  <circle cx={station.x + 2.5} cy={station.y - 2} r="1.4" fill={statusColor} />
                  <text
                    x={station.x + 2.5}
                    y={station.y - 1.3}
                    textAnchor="middle"
                    className="fill-white select-none pointer-events-none"
                    fontSize="1.6"
                    fontWeight="700"
                  >
                    {stationTrains.length}
                  </text>
                </>
              )}

              {/* Tooltip on hover */}
              {isHovered && hasTrains && (
                <g>
                  <rect
                    x={station.x - 15}
                    y={station.y + 4}
                    width="30"
                    height="8"
                    rx="1"
                    fill="#0F172A"
                    stroke="#334155"
                    strokeWidth="0.2"
                  />
                  <text
                    x={station.x}
                    y={station.y + 7.5}
                    textAnchor="middle"
                    className="fill-[#F1F5F9] select-none pointer-events-none"
                    fontSize="1.8"
                    fontWeight="500"
                  >
                    {stationTrains[0].trainNumber} — {stationTrains[0].locomotiveClass}
                  </text>
                  <text
                    x={station.x}
                    y={station.y + 10}
                    textAnchor="middle"
                    className="fill-[#94A3B8] select-none pointer-events-none"
                    fontSize="1.5"
                  >
                    Parked: {stationTrains[0].parkingDuration}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
      </>}
    </div>
  );
}
