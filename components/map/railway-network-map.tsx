"use client";

import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  Layers,
  MapPin,
  Minus,
  Navigation,
  Plus,
  RotateCcw,
  ShieldCheck,
  Zap,
  UserCheck,
  ArrowRight,
  Maximize2,
  X,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status/status-badge";
import { useTranslation } from "@/components/i18n/locale-provider";
import { TrainRequestStatus, RequestType } from "@/lib/constants/status";
import { type TrainRequest } from "@/lib/data/trains";
import { cn } from "@/lib/utils";

import type LType from "leaflet";

// Dynamic leaflet instance reference for Next.js SSR
let L: typeof import("leaflet") | null = null;

interface GeoFeatureProperties {
  id?: string | number;
  name?: string;
  el?: number;
  type?: string;
  ds100?: string;
}

interface GeoJsonFeature {
  type: string;
  geometry: {
    type: string;
    coordinates: [number, number];
  };
  properties: GeoFeatureProperties;
}

interface GeoJsonData {
  type?: string;
  features?: GeoJsonFeature[];
}

interface RailwayNetworkMapProps {
  trains: TrainRequest[];
  selectedTrainId?: string | null;
  onTrainSelect?: (trainId: string | null) => void;
  filteredRegions?: string[];
  className?: string;
}

export function RailwayNetworkMap({ trains, selectedTrainId, onTrainSelect, filteredRegions, className }: RailwayNetworkMapProps) {
  const { tr } = useTranslation();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LType.Map | null>(null);

  const layerGroupsRef = useRef<{
    network?: LType.LayerGroup;
    boundaries?: LType.LayerGroup;
    operatingPoints?: LType.LayerGroup;
    markers?: LType.LayerGroup;
    selectedRoute?: LType.LayerGroup;
  }>({});

  const [mapReady, setMapReady] = useState(false);
  const [geodataLoaded, setGeodataLoaded] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  // Cluster popup state: which operating point cluster is expanded
  const [clusterPopup, setClusterPopup] = useState<{ op: string; trains: TrainRequest[]; position: [number, number] } | null>(null);

  // Cached GeoJSON data
  const geodataRef = useRef<{
    network?: GeoJsonData;
    boundaries?: GeoJsonData;
    operatingPoints?: GeoJsonData;
  }>({});

  const selectedTrain = useMemo(() => trains.find((t) => t.id === selectedTrainId), [trains, selectedTrainId]);

  // Group trains by operating point for clustering
  const trainsByOperatingPoint = useMemo(() => {
    const grouped = new Map<string, TrainRequest[]>();
    trains.forEach((train) => {
      const key = train.operatingPoint;
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key)!.push(train);
    });
    return grouped;
  }, [trains]);

  // Auto-show operating points based on zoom level
  const handleZoomChange = useCallback(() => {
    const map = mapInstanceRef.current;
    const operatingPoints = layerGroupsRef.current.operatingPoints;
    if (!map || !operatingPoints) return;

    const zoom = map.getZoom();
    if (zoom >= 10) {
      if (!map.hasLayer(operatingPoints)) {
        operatingPoints.addTo(map);
      }
    } else {
      if (map.hasLayer(operatingPoints)) {
        map.removeLayer(operatingPoints);
      }
    }
  }, []);

  // 1. Initialize Leaflet Map
  useEffect(() => {
    let isMounted = true;

    async function initMap() {
      if (!mapContainerRef.current || mapInstanceRef.current) return;

      const leafletModule = await import("leaflet");
      L = leafletModule.default || leafletModule;

      if (!isMounted || !mapContainerRef.current) return;

      // Default Germany view
      const map = L.map(mapContainerRef.current, {
        center: [51.1657, 10.4515],
        zoom: 6,
        minZoom: 5,
        maxZoom: 15,
        zoomControl: false,
        attributionControl: true,
      });

      // DB Trassenfinder Dark/Navy Vector Basemap
      L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a> | DB InfraGO Geodaten',
        maxZoom: 19,
        subdomains: "abcd",
      }).addTo(map);

      // Create Layer Groups
      layerGroupsRef.current.boundaries = L.layerGroup().addTo(map);
      layerGroupsRef.current.network = L.layerGroup().addTo(map);
      layerGroupsRef.current.operatingPoints = L.layerGroup(); // Not added by default — auto-added on zoom
      layerGroupsRef.current.selectedRoute = L.layerGroup().addTo(map);
      layerGroupsRef.current.markers = L.layerGroup().addTo(map);

      // Listen for zoom to auto-show/hide DS100 operating points
      map.on("zoomend", handleZoomChange);

      mapInstanceRef.current = map;
      setMapReady(true);

      // Load Preprocessed DB InfraGO Geodata
      try {
        const [netRes, bndRes, bstRes] = await Promise.all([
          fetch("/geodata/railway-network.json"),
          fetch("/geodata/regional-boundaries.json"),
          fetch("/geodata/operating-points.json"),
        ]);

        if (netRes.ok) geodataRef.current.network = await netRes.json();
        if (bndRes.ok) geodataRef.current.boundaries = await bndRes.json();
        if (bstRes.ok) geodataRef.current.operatingPoints = await bstRes.json();

        if (isMounted) setGeodataLoaded(true);
      } catch (err) {
        console.error("Failed to load geodata:", err);
      }
    }

    initMap();

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.off("zoomend", handleZoomChange);
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [handleZoomChange]);

  // 2. Render DB InfraGO Network & Boundaries Layers
  useEffect(() => {
    if (!mapReady || !geodataLoaded || !L || !mapInstanceRef.current) return;

    const { boundaries, network, operatingPoints } = layerGroupsRef.current;

    // A) Regional Boundaries — always shown in background (no toggle)
    if (boundaries) {
      boundaries.clearLayers();
      if (geodataRef.current.boundaries) {
        const boundaryLayer = L.geoJSON(geodataRef.current.boundaries as unknown as GeoJSON.GeoJsonObject, {
          style: (feature) => {
            const name = (feature?.properties as GeoFeatureProperties)?.name;
            const isMatched = !filteredRegions || filteredRegions.length === 0 || (name && filteredRegions.includes(name));
            return {
              color: isMatched ? "#2563eb" : "#64748b",
              weight: isMatched ? 2 : 1.5,
              dashArray: "4, 4",
              fillColor: "#0f172a",
              fillOpacity: isMatched ? 0.06 : 0.02,
            };
          },
          onEachFeature: (feature: { properties?: GeoFeatureProperties }, layer: LType.Layer) => {
            if (feature.properties?.name) {
              layer.bindTooltip(`DB Netz Region: ${feature.properties.name}`, {
                sticky: true,
                className: "text-xs font-semibold px-2 py-1 rounded bg-slate-900 text-white border-0 shadow-md",
              });
            }
          },
        });
        boundaries.addLayer(boundaryLayer);
      }
    }

    // B) Railway Network Lines (Streckennetz) — always shown
    if (network) {
      network.clearLayers();
      if (geodataRef.current.network) {
        const networkLayer = L.geoJSON(geodataRef.current.network as unknown as GeoJSON.GeoJsonObject, {
          style: (feature) => {
            const isElectrified = (feature?.properties as GeoFeatureProperties)?.el === 1;
            return {
              color: isElectrified ? "#2563eb" : "#94a3b8",
              weight: isElectrified ? 2.2 : 1.4,
              opacity: isElectrified ? 0.85 : 0.6,
            };
          },
          onEachFeature: (feature: { properties?: GeoFeatureProperties }, layer: LType.Layer) => {
            const p = feature.properties;
            if (p?.name || p?.id) {
              layer.bindTooltip(`Line ${p.id}: ${p.name || "Track"} (${p.el ? "Electrified 15kV" : "Diesel"})`, {
                sticky: true,
                className: "text-xs font-mono font-medium px-2 py-1 rounded bg-slate-900 text-white border-0 shadow-md",
              });
            }
          },
        });
        network.addLayer(networkLayer);
      }
    }

    // C) Operating Points (DS100) — auto-shown on zoom ≥ 10
    if (operatingPoints) {
      operatingPoints.clearLayers();
      if (geodataRef.current.operatingPoints) {
        const majorPoints =
          geodataRef.current.operatingPoints.features?.filter(
            (f) => f.properties?.type === "Bf" || f.properties?.type === "Bft",
          ) || [];

        majorPoints.slice(0, 500).forEach((f) => {
          const [lng, lat] = f.geometry.coordinates;
          const marker = L!
            .circleMarker([lat, lng], {
              radius: 3,
              fillColor: "#0284c7",
              color: "#ffffff",
              weight: 1,
              fillOpacity: 0.8,
            })
            .bindTooltip(`${f.properties?.name} [${f.properties?.ds100}]`, {
              className: "text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-white border-0",
            });
          operatingPoints.addLayer(marker);
        });
      }

      // Trigger initial check
      handleZoomChange();
    }
  }, [mapReady, geodataLoaded, filteredRegions, handleZoomChange]);

  // 3. Render Stranded Train Rescue Markers (with clustering for same operating point)
  useEffect(() => {
    const markers = layerGroupsRef.current.markers;
    if (!mapReady || !L || !markers) return;

    markers.clearLayers();

    // Process each operating point group
    trainsByOperatingPoint.forEach((groupTrains, operatingPoint) => {
      if (groupTrains.length === 0) return;

      // Use the first train's coordinates as the group position
      const [lat, lng] = groupTrains[0].coordinates;

      if (groupTrains.length === 1) {
        // Single train — render a normal marker
        const train = groupTrains[0];
        const isSelected = selectedTrainId === train.id;

        const colorBg =
          train.status === TrainRequestStatus.AVAILABLE
            ? "#dc2626"
            : train.status === TrainRequestStatus.IN_RESERVATION
              ? "#ea580c"
              : train.status === TrainRequestStatus.ASSIGNED
                ? "#16a34a"
                : "#64748b";

        const html = `
          <div class="group relative cursor-pointer select-none">
            <div class="${train.status === TrainRequestStatus.AVAILABLE ? "rescue-marker-pulse" : ""} flex items-center justify-center rounded-full border-2 border-white shadow-lg transition-transform ${isSelected ? "scale-125 ring-4 ring-[#2b79ff]" : "hover:scale-110"}" style="background-color: ${colorBg}; width: ${isSelected ? "34px" : "28px"}; height: ${isSelected ? "34px" : "28px"};">
              <svg class="h-3.5 w-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <rect x="4" y="3" width="16" height="16" rx="2"></rect>
                <path d="M4 11h16"></path>
                <path d="M12 3v8"></path>
                <path d="m8 19-2 3"></path>
                <path d="m16 19 2 3"></path>
              </svg>
            </div>
            <div class="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900/90 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-md backdrop-blur border border-slate-700">
              ${train.trainNumber} <span class="text-sky-400 font-mono font-bold">[${train.operatingPoint}]</span>
            </div>
          </div>
        `;

        const customIcon = L!.divIcon({
          className: "custom-train-marker",
          html,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        });

        const marker = L!.marker([lat, lng], { icon: customIcon }).on("click", () => {
          onTrainSelect?.(train.id);
        });

        markers.addLayer(marker);
      } else {
        // Multiple trains at same operating point — render cluster marker
        // Determine cluster color: pick the "highest priority" status color
        const hasAvailable = groupTrains.some((t) => t.status === TrainRequestStatus.AVAILABLE);
        const hasReservation = groupTrains.some((t) => t.status === TrainRequestStatus.IN_RESERVATION);
        const clusterColor = hasAvailable ? "#dc2626" : hasReservation ? "#ea580c" : "#16a34a";

        const clusterHtml = `
          <div class="cursor-pointer select-none">
            <div class="flex items-center justify-center rounded-full border-2 border-white shadow-lg hover:scale-110 transition-transform" style="background-color: ${clusterColor}; width: 36px; height: 36px;">
              <span class="text-white text-sm font-bold">${groupTrains.length}</span>
            </div>
            <div class="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900/90 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-md backdrop-blur border border-slate-700">
              <span class="text-sky-400 font-mono font-bold">[${operatingPoint}]</span>
            </div>
          </div>
        `;

        const clusterIcon = L!.divIcon({
          className: "custom-train-marker",
          html: clusterHtml,
          iconSize: [36, 36],
          iconAnchor: [18, 18],
        });

        const clusterMarker = L!.marker([lat, lng], { icon: clusterIcon }).on("click", () => {
          setClusterPopup({
            op: operatingPoint,
            trains: groupTrains,
            position: [lat, lng],
          });
        });

        // Tooltip showing station name
        clusterMarker.bindTooltip(
          `${groupTrains[0].stationName} [${operatingPoint}] — ${groupTrains.length} requests`,
          { direction: "top", offset: [0, -18], className: "rounded-lg bg-white border border-slate-200 shadow-xl text-xs font-semibold px-2 py-1" },
        );

        markers.addLayer(clusterMarker);
      }
    });
  }, [mapReady, trains, selectedTrainId, onTrainSelect, trainsByOperatingPoint]);

  // 4. Render Route for Selected Train
  useEffect(() => {
    const selectedRoute = layerGroupsRef.current.selectedRoute;
    if (!mapReady || !L || !selectedRoute || !mapInstanceRef.current) return;

    selectedRoute.clearLayers();

    if (selectedTrain && selectedTrain.destinationCoordinates) {
      const origin: [number, number] = selectedTrain.coordinates;
      const dest: [number, number] = selectedTrain.destinationCoordinates;

      // Draw animated dashed route line
      const routeLine = L.polyline([origin, dest], {
        color: "#2563eb",
        weight: 3.5,
        dashArray: "8, 8",
        opacity: 0.9,
      });

      selectedRoute.addLayer(routeLine);

      // Destination point marker
      const destIcon = L.divIcon({
        className: "dest-point-marker",
        html: `
          <div class="flex items-center justify-center rounded-full bg-slate-900 text-white border-2 border-white shadow-md" style="width: 22px; height: 22px;">
            <span class="text-[9px] font-bold">Z</span>
          </div>
        `,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
      });

      const destMarker = L.marker(dest, { icon: destIcon }).bindTooltip(
        `Destination: ${selectedTrain.destinationStation} [${selectedTrain.destinationOperatingPoint}]`,
        { direction: "top" },
      );

      selectedRoute.addLayer(destMarker);

      // Pan to include both origin and destination
      const bounds = L.latLngBounds([origin, dest]);
      mapInstanceRef.current.fitBounds(bounds, { padding: [60, 60], maxZoom: 10 });
    }
  }, [mapReady, selectedTrain]);

  // Map Controls
  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();
  const handleResetView = () => {
    if (mapInstanceRef.current && L) {
      mapInstanceRef.current.setView([51.1657, 10.4515], 6);
    }
  };

  // Format time for compact preview
  const formatCompactDateTime = (isoString: string) => {
    try {
      return isoString.slice(0, 16).replace("T", " ");
    } catch {
      return isoString;
    }
  };

  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm",
        className,
        isFullscreen && "fixed inset-0 z-50 rounded-none",
      )}
    >
      {/* Header Bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">DB InfraGO Operational Network</p>
            <span className="rounded bg-sky-50 px-1.5 py-0.5 text-[10px] font-semibold text-sky-700 border border-sky-200">DB InfraGO Network</span>
          </div>
          <h3 className="text-sm font-bold text-slate-900">{tr("map.title")}</h3>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <i className="h-2.5 w-2.5 rounded-full bg-red-600" />
            {tr("status.available")}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <i className="h-2.5 w-2.5 rounded-full bg-orange-600" />
            {tr("status.reservation")}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <i className="h-2.5 w-2.5 rounded-full bg-green-600" />
            {tr("status.assigned")}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-slate-400">
            <span className="inline-block h-0.5 w-3 bg-[#2563eb]" /> 15kV AC
            <span className="inline-block h-0.5 w-3 bg-[#94a3b8] ml-1" /> Diesel
          </span>
        </div>
      </header>

      {/* Map View Area */}
      <div className="relative min-h-[460px] w-full sm:min-h-[540px]">
        {/* Leaflet DOM Node */}
        <div ref={mapContainerRef} className="absolute inset-0 h-full w-full z-0" />

        {/* Zoom & Fullscreen Controls — Only essential controls */}
        <div className="absolute right-3 top-3 z-20 flex flex-col gap-1.5">
          <div className="flex flex-col gap-0.5 rounded-lg border border-slate-200 bg-white/95 p-1 shadow-md backdrop-blur">
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-slate-700 hover:bg-slate-100"
              onClick={handleZoomIn}
              aria-label={tr("map.zoomIn")}
            >
              <Plus className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-slate-700 hover:bg-slate-100"
              onClick={handleZoomOut}
              aria-label={tr("map.zoomOut")}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <div className="mx-1 h-px bg-slate-200" />
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-slate-700 hover:bg-slate-100"
              onClick={handleResetView}
              title="Reset Germany View"
              aria-label={tr("map.resetZoom")}
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-slate-700 hover:bg-slate-100"
              onClick={() => setIsFullscreen(!isFullscreen)}
              title="Toggle Fullscreen"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </Button>
          </div>

          {/* Minimal layer info badge */}
          <div className="rounded-lg border border-slate-200 bg-white/95 px-2 py-1.5 shadow-md backdrop-blur text-[10px] font-medium text-slate-500">
            <div className="flex items-center gap-1">
              <Layers className="h-3 w-3" />
              <span>Railway Network</span>
            </div>
          </div>
        </div>

        {/* Cluster Popup — Shows list of trains at same operating point */}
        {clusterPopup && (
          <div className="absolute bottom-3 left-3 right-3 z-20 rounded-xl border border-slate-200 bg-white/95 p-3 shadow-xl backdrop-blur sm:left-4 sm:right-auto sm:w-[360px]">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {clusterPopup.trains[0]?.stationName}
                  <span className="ml-1 text-sky-600 font-mono">[{clusterPopup.op}]</span>
                </p>
                <p className="text-[11px] text-slate-500">{clusterPopup.trains.length} requests at this location</p>
              </div>
              <button
                type="button"
                onClick={() => setClusterPopup(null)}
                className="cursor-pointer rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-1.5 max-h-[200px] overflow-y-auto">
              {clusterPopup.trains.map((train) => {
                const colorBg =
                  train.status === TrainRequestStatus.AVAILABLE
                    ? "bg-red-500"
                    : train.status === TrainRequestStatus.IN_RESERVATION
                      ? "bg-orange-500"
                      : "bg-green-500";
                return (
                  <button
                    key={train.id}
                    type="button"
                    onClick={() => {
                      onTrainSelect?.(train.id);
                      setClusterPopup(null);
                    }}
                    className="w-full flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2 text-left text-xs hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${colorBg}`} />
                    <span className="font-mono font-bold text-slate-900">{train.trainNumber}</span>
                    <span className="text-slate-500 truncate flex-1">→ {train.destinationStation}</span>
                    <StatusBadge status={train.status} />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Compact Selected Train Preview Card */}
        {selectedTrain && !clusterPopup ? (
          <div className="absolute bottom-3 left-3 right-3 z-20 rounded-xl border border-slate-200 bg-white/95 p-3 shadow-xl backdrop-blur sm:left-4 sm:right-auto sm:w-[380px]">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-950 font-mono">{selectedTrain.trainNumber}</span>
                <StatusBadge status={selectedTrain.status} />
              </div>
              <button
                type="button"
                onClick={() => onTrainSelect?.(null)}
                className="cursor-pointer rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors active:scale-95"
                title="Close preview"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Location → Destination */}
            <div className="flex items-center gap-1.5 text-xs text-slate-800">
              <MapPin className="h-3.5 w-3.5 text-[#2b79ff] shrink-0" />
              <span className="font-semibold truncate">
                {selectedTrain.stationName} <span className="text-slate-500 font-mono">[{selectedTrain.operatingPoint}]</span>
              </span>
              <ArrowRight className="h-3 w-3 text-slate-400 shrink-0" />
              <span className="text-slate-600 truncate">
                {selectedTrain.destinationStation} <span className="font-mono">[{selectedTrain.destinationOperatingPoint}]</span>
              </span>
            </div>

            {/* Required Service */}
            <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-800 border border-slate-200">
              {selectedTrain.requestType === RequestType.PERSONNEL_ONLY ? (
                <>
                  <UserCheck className="h-3 w-3 text-blue-600" /> Personnel Only{" "}
                  {selectedTrain.existingLocomotive && `(${selectedTrain.existingLocomotive})`}
                </>
              ) : selectedTrain.requestType === RequestType.LOCOMOTIVE_ONLY ? (
                <>
                  <Zap className="h-3 w-3 text-amber-600" /> Locomotive Only ({selectedTrain.locomotiveRequirement})
                </>
              ) : (
                <>
                  <ShieldCheck className="h-3 w-3 text-purple-600" /> Locomotive + Personnel ({selectedTrain.locomotiveRequirement})
                </>
              )}
            </div>

            {/* ETD */}
            <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-600">
              <span>
                <span className="text-slate-400 font-bold text-[9px] uppercase">ETD: </span>
                <span className="font-mono font-semibold text-slate-900">{formatCompactDateTime(selectedTrain.requiredDeparture)}</span>
              </span>
              <span>
                <span className="text-slate-400 font-bold text-[9px] uppercase">ETA: </span>
                <span className="font-mono font-semibold text-slate-900">{formatCompactDateTime(selectedTrain.requiredArrival)}</span>
              </span>
            </div>

            {/* Open Request Button */}
            <Link href={`/app/trains/${selectedTrain.id}/bids`} className="block mt-2.5">
              <Button size="sm" className="w-full bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold text-xs cursor-pointer">
                <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                Open Request
              </Button>
            </Link>
          </div>
        ) : !clusterPopup ? (
          <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 rounded-lg border border-slate-200 bg-white/90 px-3 py-2 text-xs font-medium text-slate-700 shadow-md backdrop-blur">
            <Navigation className="h-3.5 w-3.5 text-[#2b79ff]" />
            Click any coloured rescue marker to preview train request.
          </div>
        ) : null}
      </div>
    </section>
  );
}
