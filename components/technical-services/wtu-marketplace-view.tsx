"use client";

import { useState } from "react";
import {
  MapPin,
  Wrench,
  Clock,
  Award,
  CheckCircle,
  Navigation,
  Minus,
  Plus,
  ShieldCheck,
  Activity,
  Radio,
  Car,
  Send,
  Loader2,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/status/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { TechnicalServiceStatus, ServiceType, CertificationLevel } from "@/lib/constants/status";
import { formatCurrency } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface ServiceRequest {
  id: string;
  trainNumber: string;
  stationName: string;
  operatingPoint: string;
  serviceType: ServiceType;
  distanceKm: number;
  status: TechnicalServiceStatus;
  publishedAt: string;
  notes?: string;
  wagonCount?: number;
  locoModel?: string;
}

interface ServiceOffer {
  id: string;
  inspectorName: string;
  company: string;
  certification: CertificationLevel;
  distanceKm: number;
  eta: string;
  price: number;
  phone?: string;
  vehicleType?: string;
}

const MOCK_SERVICE_REQUESTS: ServiceRequest[] = [
  {
    id: "SR-001",
    trainNumber: "DGS 49345",
    stationName: "Maschen Rbf",
    operatingPoint: "AM",
    serviceType: ServiceType.WTU_INSPECTION,
    distanceKm: 12,
    status: TechnicalServiceStatus.OPEN,
    publishedAt: "2024-12-15T08:30:00",
    notes: "Full wagon technical brake & wheelset inspection required before route clearance to Munich.",
    wagonCount: 32,
    locoModel: "BR 193 Vectron",
  },
  {
    id: "SR-002",
    trainNumber: "KT 42175",
    stationName: "Köln-Kalk Nord",
    operatingPoint: "KKAN",
    serviceType: ServiceType.BRAKE_TEST,
    distanceKm: 28,
    status: TechnicalServiceStatus.OFFER_SUBMITTED,
    publishedAt: "2024-12-15T09:00:00",
    notes: "Brake test certificate (Bremszettel Zp 1) needed post crew swap and shunting.",
    wagonCount: 26,
    locoModel: "BR 185 Traxx",
  },
  {
    id: "SR-003",
    trainNumber: "GA 62849",
    stationName: "Duisburg-Ruhrort Hafen",
    operatingPoint: "EDRH",
    serviceType: ServiceType.MINOR_REPAIR,
    distanceKm: 45,
    status: TechnicalServiceStatus.DISPATCHED,
    publishedAt: "2024-12-15T07:00:00",
    notes: "Pneumatic hose replacement on 3rd wagon from head. Contractor already on site.",
    wagonCount: 34,
    locoModel: "Class 66 Diesel",
  },
  {
    id: "SR-004",
    trainNumber: "EZ 51843",
    stationName: "Nürnberg Rbf",
    operatingPoint: "NNR",
    serviceType: ServiceType.WTU_INSPECTION,
    distanceKm: 78,
    status: TechnicalServiceStatus.OPEN,
    publishedAt: "2024-12-15T10:15:00",
    notes: "Hazardous goods container securing check and technical readiness sign-off.",
    wagonCount: 22,
    locoModel: "Eurodual Hybrid",
  },
];

const MOCK_OFFERS: ServiceOffer[] = [
  {
    id: "SO-001",
    inspectorName: "Klaus Weber",
    company: "TÜV Rail Services GmbH",
    certification: CertificationLevel.LEVEL_4,
    distanceKm: 8,
    eta: "25 min",
    price: 850,
    phone: "+49 171 8920112",
    vehicleType: "Mobile Workshop Sprinter",
  },
  {
    id: "SO-002",
    inspectorName: "Peter Krause",
    company: "DB Netz Technical Inspectorate",
    certification: CertificationLevel.LEVEL_3,
    distanceKm: 15,
    eta: "40 min",
    price: 720,
    phone: "+49 160 4432109",
    vehicleType: "Inspection Wagon Ready",
  },
  {
    id: "SO-003",
    inspectorName: "Sabine Richter",
    company: "RailTech Quality Inspections",
    certification: CertificationLevel.LEVEL_4,
    distanceKm: 22,
    eta: "55 min",
    price: 680,
    phone: "+49 175 9012384",
    vehicleType: "Mobile Diagnostic Unit",
  },
];

export function WtuMarketplaceView() {
  const [selectedRequestId, setSelectedRequestId] = useState<string>("SR-001");
  const [radius, setRadius] = useState(50);
  const [requests, setRequests] = useState(MOCK_SERVICE_REQUESTS);
  const [offerToAccept, setOfferToAccept] = useState<ServiceOffer | null>(null);
  const [offerDrawerOpen, setOfferDrawerOpen] = useState(false);
  const [offerSubmitted, setOfferSubmitted] = useState(false);
  const [isSubmittingOffer, setIsSubmittingOffer] = useState(false);

  const selected = requests.find((r) => r.id === selectedRequestId);
  const inRangeRequests = requests.filter((req) => req.distanceKm <= radius);

  const acceptOffer = () => {
    if (!selected || !offerToAccept) return;
    setRequests((items) =>
      items.map((item) =>
        item.id === selected.id ? { ...item, status: TechnicalServiceStatus.DISPATCHED } : item
      )
    );
    setOfferToAccept(null);
  };

  const handleSubmitOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingOffer(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmittingOffer(false);
    setOfferSubmitted(true);
  };

  const getServiceTypeIcon = (type: ServiceType) => {
    switch (type) {
      case ServiceType.WTU_INSPECTION:
        return <ShieldCheck className="h-4 w-4 text-blue-600" />;
      case ServiceType.BRAKE_TEST:
        return <Activity className="h-4 w-4 text-emerald-600" />;
      case ServiceType.MINOR_REPAIR:
        return <Wrench className="h-4 w-4 text-amber-600" />;
      default:
        return <Wrench className="h-4 w-4 text-slate-600" />;
    }
  };

  return (
    <div className="space-y-5 bg-[#edf1f5] p-3.5 sm:p-5 lg:p-6 min-h-screen">
      {/* Top Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title="Technical Services Marketplace (WTÜ)"
          description="Coordinate wagon inspectors (Wagentechnische Untersuchung), certified brake tests, and mobile on-site repairs"
        />

        <div className="flex items-center gap-2">
          <Badge className="bg-[#0f1d2e] text-slate-100 border-slate-700 py-1 px-3 text-xs gap-1.5 font-mono">
            <Radio className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
            Radar Active
          </Badge>
        </div>
      </div>

      {/* ──────── Geographic Radar & Radius Control Surface ──────── */}
      <Card className="border-slate-200 bg-white shadow-2xs overflow-hidden rounded-xl">
        {/* Radar Header / Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 sm:p-4 border-b border-slate-200 bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2b79ff] border border-blue-200/80 shadow-2xs">
              <Navigation className="h-5 w-5 fill-[#2b79ff]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold text-slate-900">Operations Dispatch Base</p>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-700">
                  Maschen Rbf [AM]
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Tracking {inRangeRequests.length} technical requests within <strong className="text-slate-800">{radius} km</strong> radius
              </p>
            </div>
          </div>

          {/* Stepper + Quick Range Presets */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Quick Radius Buttons */}
            <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 text-xs shadow-2xs">
              {[25, 50, 75, 100].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRadius(r)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    radius === r
                      ? "bg-[#2b79ff] text-white shadow-2xs"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {r} km
                </button>
              ))}
            </div>

            {/* Stepper Buttons */}
            <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-2xs">
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7 text-slate-700 hover:bg-slate-100"
                onClick={() => setRadius((v) => Math.max(10, v - 10))}
                title="Decrease Radius"
              >
                <Minus className="h-3.5 w-3.5" />
              </Button>
              <span className="min-w-12 text-center text-xs font-mono font-bold text-slate-900">{radius} km</span>
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7 text-slate-700 hover:bg-slate-100"
                onClick={() => setRadius((v) => Math.min(150, v + 10))}
                title="Increase Radius"
              >
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>

        {/* High-Tech Tactical Radar Display */}
        <div className="relative h-48 sm:h-60 overflow-hidden bg-[#0a121e] select-none">
          {/* Subtle Grid Lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(37,99,235,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.08)_1px,transparent_1px)] bg-[size:32px_32px]" />

          {/* Concentric Range Rings */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border border-blue-500/20" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full border border-blue-500/20" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-76 h-76 rounded-full border border-blue-500/15" />

          {/* Crosshair Lines */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-blue-500/15 -translate-x-1/2" />
          <div className="absolute top-1/2 left-0 right-0 h-px bg-blue-500/15 -translate-y-1/2" />

          {/* Dynamic Active Radius Area */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2b79ff]/60 bg-[#2b79ff]/10 transition-all duration-300 pointer-events-none"
            style={{
              width: `${Math.min(90, (radius / 100) * 80)}%`,
              height: `${Math.min(90, (radius / 100) * 80)}%`,
              boxShadow: "0 0 25px rgba(43, 121, 255, 0.15)",
            }}
          />

          {/* Operations Base Center Pin */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center pointer-events-none">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2b79ff] text-white border-2 border-white shadow-lg">
              <Navigation className="h-4 w-4 fill-white" />
            </div>
            <span className="mt-1 rounded bg-slate-900/90 border border-slate-700 px-1.5 py-0.5 text-[9px] font-bold text-sky-400 backdrop-blur whitespace-nowrap">
              Maschen Base
            </span>
          </div>

          {/* Service Request Radar Blips */}
          {requests.map((req, idx) => {
            const inRange = req.distanceKm <= radius;
            const isSelected = selectedRequestId === req.id;
            // Simulated positions around center
            const positions = [
              { left: "34%", top: "36%" }, // Maschen 12km
              { left: "68%", top: "32%" }, // Köln 28km
              { left: "74%", top: "72%" }, // Duisburg 45km
              { left: "84%", top: "20%" }, // Nürnberg 78km
            ][idx] || { left: "40%", top: "60%" };

            return (
              <button
                key={req.id}
                type="button"
                onClick={() => setSelectedRequestId(req.id)}
                className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 transition-all cursor-pointer group ${
                  isSelected ? "scale-125 z-30" : "hover:scale-110"
                }`}
                style={{ left: positions.left, top: positions.top }}
                title={`${req.trainNumber} (${req.distanceKm} km)`}
              >
                <div
                  className={cn(
                    "flex items-center justify-center rounded-full border-2 border-white shadow-md p-1",
                    isSelected
                      ? "ring-4 ring-[#2b79ff] bg-[#2b79ff] text-white"
                      : inRange
                      ? "bg-emerald-500 text-white"
                      : "bg-slate-700 text-slate-300 opacity-60"
                  )}
                >
                  <MapPin className="h-3.5 w-3.5 fill-current" />
                </div>
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-950/90 border border-slate-800 px-1.5 py-0.5 text-[9px] font-bold text-white shadow-md pointer-events-none">
                  {req.trainNumber} · <span className={inRange ? "text-emerald-400" : "text-slate-400"}>{req.distanceKm}km</span>
                </div>
              </button>
            );
          })}

          {/* Radar Bottom Legend */}
          <div className="absolute bottom-2.5 left-3 z-10 flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 text-[10px] text-slate-300 backdrop-blur">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> In Range
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-slate-600" /> Out of Range
            </span>
          </div>
        </div>
      </Card>

      {/* ──────── Main 2-Column Marketplace Workspace ──────── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Column: Service Requests List (5 cols on lg) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Wrench className="h-3.5 w-3.5 text-[#2b79ff]" />
              Available Service Requests ({inRangeRequests.length})
            </h3>
            <span className="text-[11px] text-slate-500 font-medium">Sorted by proximity</span>
          </div>

          <div className="space-y-2.5">
            {inRangeRequests.map((req) => {
              const isSelected = selectedRequestId === req.id;
              return (
                <div
                  key={req.id}
                  onClick={() => setSelectedRequestId(req.id)}
                  className={cn(
                    "w-full rounded-xl border p-3.5 text-left transition-all shadow-2xs cursor-pointer flex flex-col justify-between",
                    isSelected
                      ? "border-[#2b79ff] bg-[#f0f6ff] ring-2 ring-[#2b79ff]/25"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold font-mono text-slate-950">{req.trainNumber}</span>
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                          {req.operatingPoint}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 font-medium mt-1">{req.stationName}</p>
                    </div>
                    <StatusBadge status={req.status} />
                  </div>

                  <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px]">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                      {getServiceTypeIcon(req.serviceType)}
                      {req.serviceType}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#2b79ff] bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                      <MapPin className="h-3 w-3" /> {req.distanceKm} km away
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Request Detail & Contractor Offers (7 cols on lg) */}
        <div className="lg:col-span-7 space-y-4">
          {selected ? (
            <div className="space-y-4">
              {/* Selected Summary Card */}
              <Card className="border-slate-200 bg-white shadow-2xs rounded-xl overflow-hidden">
                <CardHeader className="p-4 pb-3 border-b border-slate-100 bg-slate-50/70">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-base sm:text-lg font-bold font-mono text-slate-950">
                          {selected.trainNumber}
                        </span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-[#2b79ff] border border-blue-200">
                          {selected.serviceType}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#2b79ff]" />
                        {selected.stationName} <span className="font-mono font-bold text-slate-700">[{selected.operatingPoint}]</span> · <strong className="text-slate-900">{selected.distanceKm} km</strong> from base
                      </p>
                    </div>
                    <StatusBadge status={selected.status} />
                  </div>
                </CardHeader>

                <CardContent className="p-4 space-y-3.5">
                  {/* Technical Notes / Requirements */}
                  {selected.notes && (
                    <div className="rounded-lg border border-slate-200/80 bg-slate-50/50 p-3 text-xs text-slate-700 leading-relaxed">
                      <span className="font-bold text-slate-900 block mb-0.5">Required Service Scope:</span>
                      {selected.notes}
                      <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-mono text-slate-600 border-t border-slate-200/60 pt-2">
                        <span>Wagons: <strong>{selected.wagonCount}</strong></span>
                        <span>·</span>
                        <span>Locomotive: <strong>{selected.locoModel}</strong></span>
                      </div>
                    </div>
                  )}

                  {/* Dispatched Notice Banner */}
                  {selected.status === TechnicalServiceStatus.DISPATCHED ? (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-900">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-bold">Contractor Dispatched & Active on Site</p>
                          <p className="text-xs text-emerald-700 mt-0.5">
                            TÜV Rail Services inspector Klaus Weber has been officially dispatched. Expected arrival within 25 minutes.
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Contractor Offers Section */
                    <div className="space-y-3 pt-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                          <Award className="h-4 w-4 text-[#2b79ff]" />
                          Certified Inspector Offers ({MOCK_OFFERS.length})
                        </h4>
                        <span className="text-[11px] text-emerald-600 font-semibold">Ranked by fastest ETA</span>
                      </div>

                      <div className="space-y-3">
                        {MOCK_OFFERS.map((offer) => (
                          <div
                            key={offer.id}
                            className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-2xs hover:border-slate-300 transition-all space-y-3"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div className="flex items-center gap-2.5">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white font-bold text-xs">
                                  {offer.inspectorName.split(" ").map((n) => n[0]).join("")}
                                </div>
                                <div>
                                  <div className="flex items-center gap-1.5">
                                    <p className="text-sm font-bold text-slate-950">{offer.inspectorName}</p>
                                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-purple-50 text-purple-700 border border-purple-200">
                                      {offer.certification}
                                    </span>
                                  </div>
                                  <p className="text-xs text-slate-500 font-medium">{offer.company}</p>
                                </div>
                              </div>

                              <div className="text-right">
                                <span className="text-base sm:text-lg font-bold font-mono text-[#2b79ff]">
                                  {formatCurrency(offer.price)}
                                </span>
                                <span className="block text-[10px] text-slate-400 font-medium">Flat Rate Offer</span>
                              </div>
                            </div>

                            {/* Offer Details Grid */}
                            <div className="grid grid-cols-3 gap-2 rounded-lg border border-slate-100 bg-slate-50/70 p-2 text-xs text-slate-700">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                <span className="truncate">{offer.distanceKm} km</span>
                              </div>
                              <div className="flex items-center gap-1.5 min-w-0 font-semibold text-emerald-700">
                                <Clock className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                                <span className="truncate">ETA: {offer.eta}</span>
                              </div>
                              <div className="flex items-center gap-1.5 min-w-0">
                                <Car className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                <span className="truncate">{offer.vehicleType || "Service Car"}</span>
                              </div>
                            </div>

                            {/* Accept Action Button */}
                            <Button
                              size="sm"
                              className="w-full bg-emerald-600 text-white hover:bg-emerald-700 font-semibold text-xs h-9 shadow-2xs cursor-pointer"
                              onClick={() => setOfferToAccept(offer)}
                            >
                              <CheckCircle className="h-4 w-4 mr-1.5" />
                              Accept Offer & Dispatch ({formatCurrency(offer.price)})
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Submit Offer Button for Participating Contractors */}
                  <div className="pt-2">
                    <Button
                      variant="outline"
                      className="w-full border-slate-300 text-slate-800 hover:bg-slate-100 font-semibold text-xs h-10 cursor-pointer"
                      onClick={() => {
                        setOfferSubmitted(false);
                        setOfferDrawerOpen(true);
                      }}
                    >
                      <Wrench className="h-4 w-4 mr-1.5 text-[#2b79ff]" />
                      Submit New Service Offer as Contractor
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <EmptyState
              icon={Wrench}
              title="Select a service request"
              description="Choose a service request from the radar or left list to view technical scope and certified offers."
            />
          )}
        </div>
      </div>

      {/* ──────── Confirmation Dialog: Accept & Dispatch ──────── */}
      <Dialog open={!!offerToAccept} onOpenChange={() => setOfferToAccept(null)}>
        <DialogContent className="w-[calc(100vw-2rem)] max-w-md p-5 bg-white border-slate-200 shadow-2xl rounded-2xl">
          <DialogHeader className="pb-2 border-b border-slate-100">
            <DialogTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-emerald-600" />
              Confirm Contractor Dispatch
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-600 mt-1">
              You are officially accepting the service offer for <strong className="text-slate-900">{selected?.trainNumber}</strong> at {selected?.stationName}.
            </DialogDescription>
          </DialogHeader>

          {offerToAccept && (
            <div className="space-y-3 py-2 text-xs">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Assigned Contractor:</span>
                  <span className="font-bold text-slate-900">{offerToAccept.inspectorName} ({offerToAccept.company})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Certification Level:</span>
                  <span className="font-bold text-purple-700">{offerToAccept.certification}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Expected Arrival:</span>
                  <span className="font-bold text-emerald-600 font-mono">Within {offerToAccept.eta}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200/80 pt-1.5 text-sm">
                  <span className="font-bold text-slate-900">Total Price:</span>
                  <span className="font-bold text-[#2b79ff] font-mono">{formatCurrency(offerToAccept.price)}</span>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0 pt-2 border-t border-slate-100">
            <Button variant="outline" size="sm" onClick={() => setOfferToAccept(null)} className="w-full sm:w-auto text-xs border-slate-300">
              Cancel
            </Button>
            <Button size="sm" onClick={acceptOffer} className="w-full sm:w-auto bg-emerald-600 text-white hover:bg-emerald-700 font-semibold text-xs">
              <CheckCircle className="mr-1.5 h-4 w-4" />
              Confirm & Dispatch Contractor
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ──────── Slide-out Sheet: Submit Offer ──────── */}
      <Sheet open={offerDrawerOpen} onOpenChange={setOfferDrawerOpen}>
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-lg p-5">
          <SheetHeader className="pb-3 border-b border-slate-100">
            <SheetTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Wrench className="h-4 w-4 text-[#2b79ff]" />
              Submit Technical Service Offer
            </SheetTitle>
            <SheetDescription className="text-xs text-slate-500">
              {selected
                ? `Submit a binding quote for ${selected.trainNumber} at ${selected.stationName}.`
                : "Select a service request first."}
            </SheetDescription>
          </SheetHeader>

          {offerSubmitted ? (
            <div className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50/80 p-5 text-center">
              <CheckCircle className="mx-auto h-10 w-10 text-emerald-600" />
              <p className="mt-3 font-bold text-slate-900 text-base">Offer Successfully Submitted</p>
              <p className="mt-1 text-xs text-slate-600">
                The requesting EVU has received your quote and certification profile. You will be notified when accepted.
              </p>
              <Button className="mt-5 bg-[#2b79ff] text-white hover:bg-[#1f69ea]" onClick={() => setOfferDrawerOpen(false)}>
                Done
              </Button>
            </div>
          ) : (
            <form className="mt-5 space-y-4" onSubmit={handleSubmitOffer}>
              <div className="space-y-1.5">
                <Label htmlFor="servicePrice" className="text-xs font-semibold text-slate-700">
                  Flat Rate Price (€) *
                </Label>
                <Input id="servicePrice" type="number" min="0" required placeholder="e.g. 750" className="bg-white font-mono" />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="serviceEta" className="text-xs font-semibold text-slate-700">
                  Arrival ETA *
                </Label>
                <Input id="serviceEta" required placeholder="e.g. 35 minutes" className="bg-white" />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="serviceNotes" className="text-xs font-semibold text-slate-700">
                  Certification, Equipment & Service Scope *
                </Label>
                <Textarea
                  id="serviceNotes"
                  required
                  rows={4}
                  placeholder="Specify inspector qualification (e.g. WTÜ Level 4), mobile workshop vehicle, brake test equipment, and availability details."
                  className="bg-white text-xs"
                />
              </div>

              <SheetFooter className="gap-2 sm:gap-0 pt-3 border-t border-slate-100">
                <Button type="button" variant="outline" onClick={() => setOfferDrawerOpen(false)} className="text-xs border-slate-300">
                  Discard
                </Button>
                <Button type="submit" disabled={isSubmittingOffer} className="bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold text-xs">
                  {isSubmittingOffer ? (
                    <span className="flex items-center gap-1.5">
                      <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <Send className="h-4 w-4" /> Submit Binding Offer
                    </span>
                  )}
                </Button>
              </SheetFooter>
            </form>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
