"use client";

import { useMemo, useState } from "react";
import { Clock, MapPin, MapPinOff, Minus, Plus, RotateCcw, Train as TrainIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status/status-badge";
import { useTranslation } from "@/components/i18n/locale-provider";
import { STATIONS, CONNECTIONS } from "@/lib/data/stations";
import { TrainRequestStatus } from "@/lib/constants/status";
import { type TrainRequest } from "@/lib/data/trains";
import { cn } from "@/lib/utils";

interface RailwayNetworkMapProps { trains: TrainRequest[]; selectedTrainId?: string | null; onTrainSelect?: (trainId: string) => void; filteredRegions?: string[]; className?: string; }
const statusColors: Record<TrainRequestStatus, string> = { [TrainRequestStatus.AVAILABLE]: "#dc2626", [TrainRequestStatus.IN_RESERVATION]: "#ea580c", [TrainRequestStatus.ASSIGNED]: "#16a34a", [TrainRequestStatus.CANCELLED]: "#64748b", [TrainRequestStatus.COMPLETED]: "#2563eb" };
const point = (value: number) => value * 10;

export function RailwayNetworkMap({ trains, selectedTrainId, onTrainSelect, filteredRegions, className }: RailwayNetworkMapProps) {
  const { tr } = useTranslation();
  const [hoveredStation, setHoveredStation] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const trainsByStation = useMemo(() => trains.reduce<Record<string, TrainRequest[]>>((groups, train) => { (groups[train.stationId] ??= []).push(train); return groups; }, {}), [trains]);
  const visibleStationIds = useMemo(() => new Set((filteredRegions?.length ? STATIONS.filter((station) => filteredRegions.includes(station.region)) : STATIONS).map((station) => station.id)), [filteredRegions]);
  const selectedTrain = trains.find((train) => train.id === selectedTrainId);
  const selectedStationId = selectedTrain?.stationId;
  const mapScale = { transform: `scale(${zoom})`, transformOrigin: "50% 50%" };

  const selectStation = (stationId: string) => { const train = trainsByStation[stationId]?.[0]; if (train) onTrainSelect?.(train.id); };
  const stationColor = (stationTrains: TrainRequest[]) => {
    if (stationTrains.some((train) => train.status === TrainRequestStatus.AVAILABLE)) return statusColors[TrainRequestStatus.AVAILABLE];
    if (stationTrains.some((train) => train.status === TrainRequestStatus.IN_RESERVATION)) return statusColors[TrainRequestStatus.IN_RESERVATION];
    return stationTrains.length ? statusColors[stationTrains[0].status] : "#94a3b8";
  };

  return <section className={cn("overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm", className)}>
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3.5">
      <div><p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Operational map</p><h3 className="mt-0.5 text-sm font-semibold text-slate-900">{tr("map.title")}</h3><p className="mt-0.5 text-xs text-slate-500">{tr("map.overview", { count: trains.length })}</p></div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600"><span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-red-600" />{tr("status.available")}</span><span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-orange-600" />{tr("status.reservation")}</span><span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-green-600" />{tr("status.assigned")}</span></div>
    </header>
    {trains.length === 0 ? <div className="flex min-h-[420px] flex-col items-center justify-center gap-2 bg-slate-50 p-6 text-center"><MapPinOff className="h-8 w-8 text-slate-400" /><p className="text-sm font-semibold text-slate-800">{tr("map.emptyTitle")}</p><p className="max-w-sm text-xs text-slate-500">{tr("map.emptyDescription")}</p></div> : <div className="relative min-h-[420px] overflow-hidden bg-[#eaf0f6] sm:min-h-[510px]">
      <div className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,.14) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.14) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      <div className="absolute right-3 top-3 z-20 flex flex-col gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-md"><Button size="icon" variant="ghost" className="h-7 w-7" aria-label={tr("map.zoomIn")} onClick={() => setZoom((value) => Math.min(1.25, value + 0.1))}><Plus className="h-3.5 w-3.5" /></Button><Button size="icon" variant="ghost" className="h-7 w-7" aria-label={tr("map.zoomOut")} onClick={() => setZoom((value) => Math.max(0.9, value - 0.1))}><Minus className="h-3.5 w-3.5" /></Button><div className="mx-1 h-px bg-slate-200" /><Button size="icon" variant="ghost" className="h-7 w-7" aria-label={tr("map.resetZoom")} onClick={() => setZoom(1)}><RotateCcw className="h-3.5 w-3.5" /></Button></div>
      <svg viewBox="0 0 1000 900" role="img" aria-label={tr("map.title")} className="relative z-10 h-[420px] w-full transition-transform duration-300 sm:h-[510px]" style={mapScale}>
        <defs><filter id="nodeShadow" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#0f172a" floodOpacity=".22" /></filter></defs>
        <text x="100" y="110" fill="#94a3b8" fontSize="20" fontWeight="700" letterSpacing="3">NORTH</text><text x="745" y="230" fill="#94a3b8" fontSize="20" fontWeight="700" letterSpacing="3">EAST</text><text x="115" y="455" fill="#94a3b8" fontSize="20" fontWeight="700" letterSpacing="3">WEST</text><text x="500" y="835" fill="#94a3b8" fontSize="20" fontWeight="700" letterSpacing="3">SOUTH</text>
        {CONNECTIONS.map((connection) => { const from = STATIONS.find((station) => station.id === connection.from); const to = STATIONS.find((station) => station.id === connection.to); if (!from || !to) return null; const connectedToSelected = selectedStationId === from.id || selectedStationId === to.id; const dimmed = !visibleStationIds.has(from.id) && !visibleStationIds.has(to.id); return <line key={`${connection.from}-${connection.to}`} x1={point(from.x)} y1={point(from.y)} x2={point(to.x)} y2={point(to.y)} stroke={connectedToSelected ? "#2563eb" : dimmed ? "#d8e1ea" : "#b6c5d5"} strokeWidth={connectedToSelected ? 9 : 5} strokeLinecap="round" opacity={dimmed ? .38 : 1} />; })}
        {STATIONS.map((station) => { const stationTrains = trainsByStation[station.id] ?? []; const active = stationTrains.length > 0; const selected = selectedStationId === station.id; const hovered = hoveredStation === station.id; const dimmed = !visibleStationIds.has(station.id); const color = stationColor(stationTrains); const x = point(station.x); const y = point(station.y); return <g key={station.id} role={active ? "button" : undefined} tabIndex={active ? 0 : undefined} aria-label={active ? `${station.name}: ${stationTrains[0].trainNumber}` : station.name} className={active ? "cursor-pointer outline-none" : ""} onMouseEnter={() => setHoveredStation(station.id)} onMouseLeave={() => setHoveredStation(null)} onClick={() => selectStation(station.id)} onKeyDown={(event) => { if (active && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); selectStation(station.id); } }}>
          {active && <circle cx={x} cy={y} r={selected ? 34 : 27} fill={color} opacity={selected ? .16 : .1} />}
          <circle cx={x} cy={y} r={selected ? 16 : active ? 13 : 8} fill={active ? color : "#cbd5e1"} stroke="#ffffff" strokeWidth={selected ? 6 : 4} filter={active ? "url(#nodeShadow)" : undefined} opacity={dimmed ? .4 : 1} />
          {active && <circle cx={x} cy={y} r="4" fill="#fff" />}
          <text x={x} y={y - (station.y < 17 ? 26 : 22)} textAnchor="middle" fill={selected || hovered ? "#0f172a" : "#475569"} fontSize="19" fontWeight={active ? "700" : "500"}>{station.name.replace(" Hbf", "").replace(" (Main)", "")}</text>
          {active && stationTrains.length > 1 && <g><circle cx={x + 16} cy={y - 16} r="12" fill="#0f172a" stroke="#fff" strokeWidth="3" /><text x={x + 16} y={y - 11} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">{stationTrains.length}</text></g>}
        </g>; })}
      </svg>
      {selectedTrain ? <div className="absolute bottom-3 left-3 right-3 z-20 rounded-xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur sm:left-4 sm:right-auto sm:w-[min(420px,calc(100%-2rem))] sm:p-4"><div className="flex items-start gap-3"><div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><TrainIcon className="h-5 w-5" /></div><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-2"><div><p className="text-sm font-bold text-slate-950">{selectedTrain.trainNumber}</p><p className="mt-0.5 text-xs text-slate-500">{selectedTrain.stationName} · RL100 {selectedTrain.operatingPoint}</p></div><StatusBadge status={selectedTrain.status} /></div><div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs"><span className="flex items-center gap-1.5 text-slate-600"><Clock className="h-3.5 w-3.5" />{selectedTrain.parkingDuration}</span><span className="flex items-center gap-1.5 text-slate-600"><MapPin className="h-3.5 w-3.5" />{selectedTrain.destinationStation}</span></div></div></div></div> : <div className="absolute bottom-4 left-4 z-20 rounded-lg border border-slate-200 bg-white/90 px-3 py-2 text-xs text-slate-600 shadow-sm backdrop-blur">Select a coloured station to inspect the train request.</div>}
    </div>}
  </section>;
}
