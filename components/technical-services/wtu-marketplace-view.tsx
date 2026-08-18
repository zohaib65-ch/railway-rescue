"use client";

import { useState } from "react";
import { MapPin, Wrench, Clock, Award, CheckCircle, Navigation, Minus, Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
import { useTranslation } from "@/components/i18n/locale-provider";

interface ServiceRequest {
  id: string;
  trainNumber: string;
  stationName: string;
  serviceType: ServiceType;
  distance: string;
  status: TechnicalServiceStatus;
  publishedAt: string;
}

interface ServiceOffer {
  id: string;
  inspectorName: string;
  company: string;
  certification: CertificationLevel;
  distance: string;
  eta: string;
  price: number;
}

const MOCK_SERVICE_REQUESTS: ServiceRequest[] = [
  { id: "SR-001", trainNumber: "DGS 49345", stationName: "Maschen Rbf [AM]", serviceType: ServiceType.WTU_INSPECTION, distance: "12 km", status: TechnicalServiceStatus.OPEN, publishedAt: "2024-12-15T08:30:00" },
  { id: "SR-002", trainNumber: "KT 42175", stationName: "Köln-Kalk Nord [KKAN]", serviceType: ServiceType.BRAKE_TEST, distance: "28 km", status: TechnicalServiceStatus.OFFER_SUBMITTED, publishedAt: "2024-12-15T09:00:00" },
  { id: "SR-003", trainNumber: "GA 62849", stationName: "Duisburg-Ruhrort Hafen [EDRH]", serviceType: ServiceType.MINOR_REPAIR, distance: "45 km", status: TechnicalServiceStatus.DISPATCHED, publishedAt: "2024-12-15T07:00:00" },
];

const MOCK_OFFERS: ServiceOffer[] = [
  { id: "SO-001", inspectorName: "Klaus Weber", company: "TÜV Rail Services", certification: CertificationLevel.LEVEL_4, distance: "8 km", eta: "25 min", price: 850 },
  { id: "SO-002", inspectorName: "Peter Krause", company: "DB Netz Inspector", certification: CertificationLevel.LEVEL_3, distance: "15 km", eta: "40 min", price: 720 },
  { id: "SO-003", inspectorName: "Sabine Richter", company: "RailTech Inspections", certification: CertificationLevel.LEVEL_4, distance: "22 km", eta: "55 min", price: 680 },
];

export function WtuMarketplaceView() {
  const { tr } = useTranslation();
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);
  const [radius, setRadius] = useState(50);
  const [requests, setRequests] = useState(MOCK_SERVICE_REQUESTS);
  const [offerToAccept, setOfferToAccept] = useState<ServiceOffer | null>(null);
  const [offerDrawerOpen, setOfferDrawerOpen] = useState(false);
  const [offerSubmitted, setOfferSubmitted] = useState(false);

  const selected = requests.find((r) => r.id === selectedRequest);
  const acceptOffer = () => {
    if (!selected || !offerToAccept) return;
    setRequests((items) => items.map((item) => item.id === selected.id ? { ...item, status: TechnicalServiceStatus.DISPATCHED } : item));
    setOfferToAccept(null);
  };

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title={tr("wtu.title")}
        description={tr("wtu.description")}
      />

      {/* Geographic service radius */}
      <Card className="overflow-hidden">
        <CardContent className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <MapPin className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium">{tr("wtu.radius")}: {radius} km</p>
            <p className="text-xs text-muted-foreground">{tr("wtu.base", { count: requests.filter((request) => Number.parseInt(request.distance) <= radius).length })}</p>
          </div>
          <div className="flex items-center gap-1 rounded-md border bg-card p-1"><Button size="icon" variant="ghost" className="h-7 w-7" aria-label="Decrease radius" onClick={() => setRadius((value) => Math.max(10, value - 10))}><Minus className="h-3.5 w-3.5" /></Button><span className="min-w-12 text-center text-xs font-mono">{radius} km</span><Button size="icon" variant="ghost" className="h-7 w-7" aria-label="Increase radius" onClick={() => setRadius((value) => Math.min(100, value + 10))}><Plus className="h-3.5 w-3.5" /></Button></div>
        </CardContent>
        <div className="relative h-56 overflow-hidden bg-[linear-gradient(30deg,transparent_48%,rgba(37,99,235,.12)_49%,transparent_50%),linear-gradient(-30deg,transparent_48%,rgba(37,99,235,.1)_49%,transparent_50%),radial-gradient(circle_at_center,rgba(37,99,235,.16),transparent_55%)] bg-[size:38px_38px,38px_38px,100%_100%] sm:h-64">
          <div className="absolute left-1/2 top-1/2 h-[min(78%,220px)] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/50 bg-primary/10 shadow-[0_0_0_28px_rgba(37,99,235,.06),0_0_0_56px_rgba(37,99,235,.035)]" />
          <div className="absolute left-1/2 top-1/2 z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-card bg-primary text-primary-foreground shadow"><Navigation className="h-4 w-4 fill-current" /></div>
          <span className="absolute left-1/2 top-[16%] -translate-x-1/2 rounded bg-card/95 px-2 py-1 text-xs font-medium shadow">{tr("wtu.baseMarker")}</span>
          {requests.map((request, index) => {
            const inRange = Number.parseInt(request.distance) <= radius;
            const coordinates = [["28%", "39%"], ["66%", "30%"], ["71%", "70%"]][index];
            return <button key={request.id} onClick={() => setSelectedRequest(request.id)} className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card p-1.5 shadow transition-transform hover:scale-110 ${inRange ? "bg-success text-success-foreground" : "bg-muted text-muted-foreground"}`} style={{ left: coordinates[0], top: coordinates[1] }} aria-label={`Select ${request.trainNumber}, ${request.distance}`}><MapPin className="h-4 w-4 fill-current" /></button>;
          })}
          <div className="absolute bottom-3 left-3 rounded-md bg-card/95 px-3 py-2 text-xs shadow"><span className="mr-3 inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-success" /> {tr("wtu.inRange")}</span><span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-muted-foreground" /> {tr("wtu.outOfRange")}</span></div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Service Requests */}
        <div className="lg:col-span-1 space-y-3">
          <h3 className="text-sm font-semibold">{tr("wtu.requests")}</h3>
          {requests.filter((req) => Number.parseInt(req.distance) <= radius).map((req) => (
            <button
              key={req.id}
              onClick={() => setSelectedRequest(req.id)}
              className={`w-full text-left rounded-lg border p-4 transition-all hover:bg-muted/50 ${
                selectedRequest === req.id ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border bg-card"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm font-semibold">{req.trainNumber}</p>
                <StatusBadge status={req.status} />
              </div>
              <p className="text-xs text-muted-foreground">{req.stationName}</p>
              <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Wrench className="h-3 w-3" /> {req.serviceType}</span>
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {req.distance}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Selected request detail + offers */}
        <div className="lg:col-span-2 space-y-4">
          {selected ? (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">{selected.trainNumber} — {selected.serviceType}</CardTitle>
                  <CardDescription>{selected.stationName} • {selected.distance} from your base</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 mb-4">
                    <StatusBadge status={selected.status} />
                    {selected.status === TechnicalServiceStatus.DISPATCHED && (
                      <Badge variant="success" className="gap-1">
                        <CheckCircle className="h-3 w-3" /> Offer Accepted — Contractor Dispatched
                      </Badge>
                    )}
                  </div>

                  {/* Offer comparison */}
                  {selected.status !== TechnicalServiceStatus.DISPATCHED && (
                    <>
                      <h4 className="text-sm font-semibold mb-3">{tr("wtu.offers", { count: MOCK_OFFERS.length })}</h4>
                      <div className="space-y-3">
                        {MOCK_OFFERS.map((offer) => (
                          <div key={offer.id} className="rounded-lg border border-border p-4 hover:bg-muted/30 transition-colors">
                            <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <p className="text-sm font-semibold">{offer.inspectorName}</p>
                                <p className="text-xs text-muted-foreground">{offer.company}</p>
                              </div>
                              <p className="text-lg font-bold text-primary">{formatCurrency(offer.price)}</p>
                            </div>
                            <div className="mt-2 grid grid-cols-1 gap-2 text-xs text-muted-foreground sm:grid-cols-3">
                              <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {offer.distance}</span>
                              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> ETA: {offer.eta}</span>
                              <span className="flex items-center gap-1"><Award className="h-3 w-3" /> {offer.certification}</span>
                            </div>
                            <Button size="sm" className="w-full mt-3" onClick={() => setOfferToAccept(offer)}>{tr("wtu.accept")}</Button>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {/* Submit offer button */}
                  <Button variant="outline" className="w-full mt-4" onClick={() => { setOfferSubmitted(false); setOfferDrawerOpen(true); }}>
                    <Wrench className="h-4 w-4 mr-1" /> {tr("wtu.offer")}
                  </Button>
                </CardContent>
              </Card>
            </>
          ) : (
            <EmptyState
              icon={Wrench}
              title="Select a request"
              description="Choose a service request from the list to view details and offers."
            />
          )}
        </div>
      </div>

      <Dialog open={!!offerToAccept} onOpenChange={() => setOfferToAccept(null)}><DialogContent><DialogHeader><DialogTitle>{tr("wtu.acceptTitle")}</DialogTitle><DialogDescription>{offerToAccept?.company} will be assigned to {selected?.trainNumber}. Other pending offers will no longer be actionable.</DialogDescription></DialogHeader><DialogFooter><Button variant="outline" onClick={() => setOfferToAccept(null)}>{tr("common.cancel")}</Button><Button onClick={acceptOffer}><CheckCircle className="mr-1 h-4 w-4" /> {tr("wtu.acceptAction")}</Button></DialogFooter></DialogContent></Dialog>
      <Sheet open={offerDrawerOpen} onOpenChange={setOfferDrawerOpen}><SheetContent side="right" className="w-full overflow-y-auto sm:max-w-lg"><SheetHeader><SheetTitle>Submit Service Offer</SheetTitle><SheetDescription>{selected ? `Offer services for ${selected.trainNumber} at ${selected.stationName}.` : "Select a service request first."}</SheetDescription></SheetHeader>{offerSubmitted ? <div className="mt-8 rounded-lg bg-success/10 p-5 text-center"><CheckCircle className="mx-auto h-8 w-8 text-success" /><p className="mt-3 font-semibold">Offer submitted</p><p className="mt-1 text-sm text-muted-foreground">The publishing EVU can now compare your availability.</p><Button className="mt-5" onClick={() => setOfferDrawerOpen(false)}>Close</Button></div> : <form className="mt-6 space-y-4" onSubmit={(event) => { event.preventDefault(); setOfferSubmitted(true); }}><div className="space-y-2"><Label htmlFor="servicePrice">Price (€) *</Label><Input id="servicePrice" type="number" min="0" required placeholder="e.g. 850" /></div><div className="space-y-2"><Label htmlFor="serviceEta">Arrival ETA *</Label><Input id="serviceEta" required placeholder="e.g. 35 minutes" /></div><div className="space-y-2"><Label htmlFor="serviceNotes">Certification and service notes *</Label><Textarea id="serviceNotes" required rows={4} placeholder="WTU certification level, vehicle availability and relevant notes" /></div><SheetFooter><Button type="button" variant="outline" onClick={() => setOfferDrawerOpen(false)}>Discard</Button><Button type="submit">Submit offer</Button></SheetFooter></form>}</SheetContent></Sheet>
    </div>
  );
}
