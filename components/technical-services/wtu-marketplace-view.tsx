"use client";

import { useState } from "react";
import { MapPin, Wrench, Clock, Award, CheckCircle } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/status/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { TechnicalServiceStatus, ServiceType, CertificationLevel } from "@/lib/constants/status";
import { formatCurrency } from "@/lib/utils";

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
  { id: "SR-001", trainNumber: "ICE 1523", stationName: "Hamburg Hbf", serviceType: ServiceType.WTU_INSPECTION, distance: "12 km", status: TechnicalServiceStatus.OPEN, publishedAt: "2024-12-15T08:30:00" },
  { id: "SR-002", trainNumber: "RE 4412", stationName: "Köln Hbf", serviceType: ServiceType.BRAKE_TEST, distance: "28 km", status: TechnicalServiceStatus.OFFER_SUBMITTED, publishedAt: "2024-12-15T09:00:00" },
  { id: "SR-003", trainNumber: "GZ 8841", stationName: "Frankfurt (Main) Hbf", serviceType: ServiceType.MINOR_REPAIR, distance: "45 km", status: TechnicalServiceStatus.DISPATCHED, publishedAt: "2024-12-15T07:00:00" },
];

const MOCK_OFFERS: ServiceOffer[] = [
  { id: "SO-001", inspectorName: "Klaus Weber", company: "TÜV Rail Services", certification: CertificationLevel.LEVEL_4, distance: "8 km", eta: "25 min", price: 850 },
  { id: "SO-002", inspectorName: "Peter Krause", company: "DB Netz Inspector", certification: CertificationLevel.LEVEL_3, distance: "15 km", eta: "40 min", price: 720 },
  { id: "SO-003", inspectorName: "Sabine Richter", company: "RailTech Inspections", certification: CertificationLevel.LEVEL_4, distance: "22 km", eta: "55 min", price: 680 },
];

export function WtuMarketplaceView() {
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);

  const selected = MOCK_SERVICE_REQUESTS.find((r) => r.id === selectedRequest);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Technical Service Marketplace"
        description="WTU inspections, brake tests, and minor repairs within your operational radius"
      />

      {/* Radius info */}
      <Card>
        <CardContent className="p-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <MapPin className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium">Operational Radius: 50 km</p>
            <p className="text-xs text-muted-foreground">Service base: Hamburg-Altona — {MOCK_SERVICE_REQUESTS.length} active requests</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Service Requests */}
        <div className="lg:col-span-1 space-y-3">
          <h3 className="text-sm font-semibold">Service Requests</h3>
          {MOCK_SERVICE_REQUESTS.map((req) => (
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
                      <h4 className="text-sm font-semibold mb-3">Service Offers ({MOCK_OFFERS.length})</h4>
                      <div className="space-y-3">
                        {MOCK_OFFERS.map((offer) => (
                          <div key={offer.id} className="rounded-lg border border-border p-4 hover:bg-muted/30 transition-colors">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <p className="text-sm font-semibold">{offer.inspectorName}</p>
                                <p className="text-xs text-muted-foreground">{offer.company}</p>
                              </div>
                              <p className="text-lg font-bold text-primary">{formatCurrency(offer.price)}</p>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground mt-2">
                              <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {offer.distance}</span>
                              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> ETA: {offer.eta}</span>
                              <span className="flex items-center gap-1"><Award className="h-3 w-3" /> {offer.certification}</span>
                            </div>
                            <Button size="sm" className="w-full mt-3">Accept Offer</Button>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {/* Submit offer button */}
                  <Button variant="outline" className="w-full mt-4">
                    <Wrench className="h-4 w-4 mr-1" /> Submit Service Offer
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
    </div>
  );
}
