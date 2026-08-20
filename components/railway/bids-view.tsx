"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Clock,
  Weight,
  Train as TrainIcon,
  Lock,
  Euro,
  Loader2,
  CheckCircle,
  AlertTriangle,
  Timer,
  Gavel,
  XCircle,
  Plus,
  ShieldCheck,
  UserCheck,
  Zap,
} from "lucide-react";
import { MOCK_TRAIN_REQUESTS } from "@/lib/data/trains";
import { MOCK_BIDS, type Bid } from "@/lib/data/bids";
import { BidStatus, TrainRequestStatus, RequestType } from "@/lib/constants/status";
import { bidSchema, type BidFormData } from "@/lib/validations/train-request";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/feedback/empty-state";
import { formatCurrency } from "@/lib/utils";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

/**
 * 10-minute concurrency countdown timer
 * Per PDF: "10-min concurrency lock" on bid acceptance
 */
function ConcurrencyTimer({ isActive }: { isActive: boolean }) {
  const [seconds, setSeconds] = useState(600); // 10 minutes

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isActive]);

  if (!isActive) return null;

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const isLow = seconds < 120;

  return (
    <div className={`flex items-center gap-2 rounded-lg border px-4 py-3 ${
      isLow
        ? "border-destructive/50 bg-destructive/5"
        : "border-warning/50 bg-warning/5"
    }`}>
      <Timer className={`h-5 w-5 ${isLow ? "text-destructive animate-pulse" : "text-warning"}`} />
      <div>
        <p className={`text-sm font-bold font-mono ${isLow ? "text-destructive" : "text-warning"}`}>
          {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
        </p>
        <p className="text-xs text-muted-foreground">10-Minute Reservation Lock Active (All other offers frozen)</p>
      </div>
    </div>
  );
}

export function BidsView() {
  const train = MOCK_TRAIN_REQUESTS[0]; // Demo: DGS 49345 Maschen Rbf
  const trainBids = MOCK_BIDS.filter((b) => b.trainRequestId === train.id);
  const [bids, setBids] = useState<Bid[]>(trainBids);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bidSubmitted, setBidSubmitted] = useState(false);
  const [bidDrawerOpen, setBidDrawerOpen] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [acceptedBidId, setAcceptedBidId] = useState<string | null>(null);
  const [bidCounter, setBidCounter] = useState(1000);

  // Role simulation toggle for testing client requirements
  const [isPublisher, setIsPublisher] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BidFormData>({
    resolver: zodResolver(bidSchema),
  });

  const onSubmitBid = async (data: BidFormData) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    const newBidId = `BID-${bidCounter}`;
    setBidCounter((prev) => prev + 1);
    const newBid: Bid = {
      id: newBidId,
      trainRequestId: train.id,
      bidderId: "usr-current",
      bidderCompany: "Railpool GmbH",
      bidderEvuCode: "RPOOL",
      priceOffer: data.priceOffer,
      locomotiveDetails: data.locomotiveDetails,
      driverEta: data.driverEta,
      status: BidStatus.PENDING,
      submittedAt: new Date().toISOString(),
    };
    setBids((prev) => [newBid, ...prev]);
    setBidSubmitted(true);
    setIsSubmitting(false);
    setBidDrawerOpen(false);
    reset();
  };

  const handleAcceptBid = (bidId: string) => {
    setAcceptedBidId(bidId);
    setBids((prev) =>
      prev.map((b) =>
        b.id === bidId
          ? { ...b, status: BidStatus.ACCEPTED }
          : { ...b, status: BidStatus.REJECTED }
      )
    );
  };

  const handleRejectBid = (bidId: string) => {
    setBids((prev) => prev.map((bid) => bid.id === bidId ? { ...bid, status: BidStatus.REJECTED } : bid));
  };

  const formatDateTime = (isoString?: string) => {
    if (!isoString) return "—";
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

  // My bid in competing EVU mode
  const myBid = bids.find((b) => b.bidderId === "usr-current" || b.bidderCompany === "Railpool GmbH");

  return (
    <div className="space-y-6 p-4 sm:p-6 ">
      {/* Top Header + Role Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title={`${train.trainNumber} — Takeover Bids`}
          description={`${train.stationName} [${train.operatingPoint}] → ${train.destinationStation} [${train.destinationOperatingPoint}]`}
        >
        </PageHeader>

        {/* Role Toggle for Client Demo — Responsive Segmented Control */}
        <div className="w-full sm:w-auto flex flex-col xs:flex-row items-stretch xs:items-center gap-1.5 rounded-xl border border-slate-300 bg-white p-1 sm:px-2 sm:py-1 text-xs shadow-2xs">
          <span className="font-semibold text-slate-500 px-1 hidden sm:inline shrink-0">Perspective:</span>
          <div className="grid grid-cols-2 gap-1 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setIsPublisher(true)}
              className={`rounded-lg px-2.5 py-1.5 font-semibold text-center transition-all cursor-pointer truncate text-[11px] sm:text-xs ${
                isPublisher ? "bg-[#2563eb] text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <span className="hidden md:inline">Publisher </span>
              <span>({train.publisherCompany})</span>
            </button>
            <button
              type="button"
              onClick={() => setIsPublisher(false)}
              className={`rounded-lg px-2.5 py-1.5 font-semibold text-center transition-all cursor-pointer truncate text-[11px] sm:text-xs ${
                !isPublisher ? "bg-[#0f172a] text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <span>Bidder</span>
              <span className="hidden md:inline"> (Competing EVU)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Concurrency Lock Timer */}
      <ConcurrencyTimer isActive={!!acceptedBidId} />

      {/* Freight Train Summary Card */}
      <Card className="border-slate-200 shadow-sm bg-white">
        <CardContent className="p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary mt-0.5 sm:mt-0">
                <TrainIcon className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <p className="text-base sm:text-lg font-bold text-slate-950 font-mono tracking-tight">{train.trainNumber}</p>
                  <span className="text-[11px] sm:text-xs px-2 py-0.5 rounded bg-slate-100 font-semibold text-slate-700 border border-slate-200 truncate max-w-[180px] sm:max-w-none">
                    {train.publisherCompany}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#2b79ff]">
                    {train.requestType === RequestType.PERSONNEL_ONLY ? (
                      <><UserCheck className="h-3.5 w-3.5 shrink-0" /> Personnel Only {train.existingLocomotive && `(${train.existingLocomotive})`}</>
                    ) : train.requestType === RequestType.LOCOMOTIVE_ONLY ? (
                      <><Zap className="h-3.5 w-3.5 shrink-0" /> Locomotive Only ({train.locomotiveRequirement})</>
                    ) : (
                      <><ShieldCheck className="h-3.5 w-3.5 shrink-0" /> Locomotive + Personnel ({train.locomotiveRequirement})</>
                    )}
                  </span>
                  <span className="text-slate-300">·</span>
                  <span className="font-medium text-slate-600">{train.traction}</span>
                </div>
              </div>
            </div>
            <div className="shrink-0 self-start sm:self-center">
              <StatusBadge status={cancelled ? TrainRequestStatus.CANCELLED : acceptedBidId ? TrainRequestStatus.IN_RESERVATION : train.status} />
            </div>
          </div>

          {/* Operating Points (DS100) & Route */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs border-t border-slate-100 pt-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Origin Location</span>
              <p className="font-semibold text-slate-900 mt-0.5">{train.stationName} <span className="font-mono text-blue-600">[{train.operatingPoint}]</span></p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Destination</span>
              <p className="font-semibold text-slate-900 mt-0.5">{train.destinationStation} <span className="font-mono text-blue-600">[{train.destinationOperatingPoint}]</span></p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Req. Departure (ETD)</span>
              <p className="font-bold text-slate-900 font-mono mt-0.5">{formatDateTime(train.requiredDeparture)}</p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Req. Arrival (ETA)</span>
              <p className="font-bold text-slate-900 font-mono mt-0.5">{formatDateTime(train.requiredArrival)}</p>
            </div>
          </div>

          {/* Parked Times & Weight */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs border-t border-slate-100 pt-3 text-slate-600">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-500" />
              <span>Available from: <strong className="text-slate-800">{formatDateTime(train.parkedFrom)}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-500" />
              <span>Parked until: <strong className="text-slate-800">{formatDateTime(train.expectedParkedUntil)}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Weight className="h-3.5 w-3.5 text-slate-500" />
              <span>{train.trainLength}m · {train.totalWeight}t · {train.numberOfWagons} wagons</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Grid: Bids (Left) & Actions (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left Side: Bids Panel */}
        <div className="lg:col-span-3 space-y-4">
          {isPublisher ? (
            // ──────────────── PUBLISHER PERSPECTIVE ────────────────
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Gavel className="h-4 w-4 text-primary" />
                  Received Takeover Bids ({bids.length})
                </h3>
                <span className="text-[11px] text-slate-500 font-medium">Confidential Publisher Review</span>
              </div>

              {bids.length === 0 ? (
                <EmptyState icon={Gavel} title="No bids received yet" description="Competing EVUs will submit commercial and driver takeover offers." />
              ) : (
                <div className="space-y-3">
                  {bids.map((bid) => (
                    <Card
                      key={bid.id}
                      className={
                        bid.status === BidStatus.ACCEPTED
                          ? "border-emerald-400 bg-emerald-50/40 shadow-sm"
                          : bid.status === BidStatus.REJECTED
                          ? "border-slate-200 opacity-50 bg-slate-50"
                          : "border-slate-200 shadow-2xs hover:border-slate-300"
                      }
                    >
                      <CardContent className="p-4">
                        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-slate-950 text-sm">{bid.bidderCompany}</p>
                              <span className="font-mono text-[11px] px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 font-semibold border">
                                {bid.bidderEvuCode}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5">Offer ID: {bid.id}</p>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <StatusBadge status={bid.status} />
                            <span className="text-lg font-bold text-primary font-mono">{formatCurrency(bid.priceOffer)}</span>
                          </div>
                        </div>

                        <div className="mb-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs rounded-md bg-slate-50 p-2.5 border border-slate-100">
                          <div>
                            <span className="text-slate-400 block text-[10px] uppercase font-bold">Traction / Crew Details</span>
                            <p className="font-medium text-slate-800 mt-0.5">{bid.locomotiveDetails}</p>
                          </div>
                          <div>
                            <span className="text-slate-400 block text-[10px] uppercase font-bold">Driver ETA to Site</span>
                            <p className="font-medium text-slate-800 mt-0.5">{bid.driverEta}</p>
                          </div>
                        </div>

                        {bid.status === BidStatus.PENDING && !acceptedBidId && !cancelled && (
                          <div className="flex flex-col sm:flex-row gap-2 pt-1">
                            <Button size="sm" className="flex-1 bg-emerald-600 hover:bg-emerald-700 py-2.5 text-white font-semibold" onClick={() => handleAcceptBid(bid.id)}>
                              <CheckCircle className="h-4 w-4 mr-1.5" /> Accept Offer (Lock 10 Min)
                            </Button>
                            <Button size="sm" variant="outline" className="text-destructive border-slate-200 hover:bg-red-50" onClick={() => handleRejectBid(bid.id)}>
                              Reject
                            </Button>
                          </div>
                        )}

                        {bid.status === BidStatus.ACCEPTED && (
                          <div className="flex items-center gap-2 rounded-md bg-emerald-100/70 border border-emerald-300 px-3 py-2 text-xs text-emerald-900 font-medium">
                            <CheckCircle className="h-4 w-4 text-emerald-700 shrink-0" />
                            <span>Offer accepted — 10-minute reservation lock active. Competing bids are frozen.</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </>
          ) : (
            // ──────────────── COMPETING EVU PERSPECTIVE (BID PRIVACY ACTIVE) ────────────────
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Lock className="h-4 w-4 text-[#2b79ff]" />
                  Sealed Marketplace Tender
                </h3>
                <span className="text-[11px] text-slate-500 font-medium">Competition Privacy Protected</span>
              </div>

              {/* Notice explaining competitor bid confidentiality */}
              <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-blue-950">
                  <Lock className="h-4 w-4 text-blue-600" />
                  Bid count & competitor pricing is sealed
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Per antitrust regulations and DB InfraGO platform rules, EVUs cannot see how many bids other competitors have submitted or their commercial pricing. You may submit your best commercial offer and operational availability directly to <strong>{train.publisherCompany}</strong>.
                </p>
              </div>

              {/* My submitted bid status (if already submitted) */}
              {myBid ? (
                <Card className="border-slate-200 shadow-sm bg-white">
                  <CardHeader className="pb-3 border-b border-slate-100">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-bold text-slate-900">Your Submitted Offer ({myBid.id})</CardTitle>
                      <StatusBadge status={myBid.status} />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-3 space-y-3 text-xs">
                    <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-md border border-slate-100">
                      <span className="text-slate-500">Your Price Offer:</span>
                      <span className="font-mono text-base font-bold text-primary">{formatCurrency(myBid.priceOffer)}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Locomotive & Driver Details:</span>
                      <p className="font-medium text-slate-800 mt-0.5">{myBid.locomotiveDetails}</p>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Driver ETA to {train.operatingPoint}:</span>
                      <p className="font-medium text-slate-800 mt-0.5">{myBid.driverEta}</p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center bg-slate-50/50">
                  <Gavel className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-bold text-slate-800">You have not submitted an offer yet</p>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                    Submit your available locomotive class and certified train driver to take over train {train.trainNumber}.
                  </p>
                  <Button
                    onClick={() => setBidDrawerOpen(true)}
                    className="mt-4 bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold"
                  >
                    <Plus className="h-4 w-4 mr-1" /> Place Takeover Bid
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Side: Action Panel */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-slate-200 shadow-sm bg-white">
            <CardHeader className="pb-3 border-b border-slate-100">
              <CardTitle className="text-base font-bold flex items-center gap-2 text-slate-900">
                <Euro className="h-4 w-4 text-[#2b79ff]" />
                Submit Takeover Offer
              </CardTitle>
              <CardDescription>
                Provide commercial price, replacement traction and certified crew ETA.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-xs text-slate-600">
                Offers are reviewed in real-time by {train.publisherCompany}. If accepted, a 10-minute exclusivity lock will secure your takeover.
              </p>
              <Button
                className="w-full bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold"
                onClick={() => setBidDrawerOpen(true)}
                disabled={cancelled || !!acceptedBidId}
              >
                <Plus className="mr-1.5 h-4 w-4" /> Place takeover bid
              </Button>
              {bidSubmitted && (
                <div className="rounded-md bg-emerald-50 border border-emerald-200 p-2.5 text-xs text-emerald-800 font-medium">
                  Your bid was successfully transmitted to the publishing EVU.
                </div>
              )}
            </CardContent>
          </Card>

          {/* Cancellation Control for Publisher */}
          {isPublisher && (
            <Card className="border-slate-200 shadow-sm bg-white">
              <CardContent className="p-4">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-slate-900">Cancel Stranded Train Request?</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Cancellation will withdraw the request and notify all participating EVUs.
                    </p>
                    <Button
                      variant="destructive"
                      size="sm"
                      className="mt-3 text-xs"
                      disabled={cancelled}
                      onClick={() => setCancelDialogOpen(true)}
                    >
                      Cancel Request
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Bid Submission Drawer */}
      <Sheet open={bidDrawerOpen} onOpenChange={setBidDrawerOpen}>
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-lg">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 text-slate-900">
              <Euro className="h-5 w-5 text-primary" /> Place Takeover Bid
            </SheetTitle>
            <SheetDescription>
              Submit commercial offer for {train.trainNumber} ({train.stationName} → {train.destinationStation}).
            </SheetDescription>
          </SheetHeader>

          <form onSubmit={handleSubmit(onSubmitBid)} className="mt-6 space-y-5">
            <div className="rounded-lg border bg-slate-50 p-3 text-xs space-y-1">
              <p className="font-bold text-slate-900">{train.stationName} [{train.operatingPoint}] → {train.destinationStation} [{train.destinationOperatingPoint}]</p>
              <p className="text-slate-600">ETD: {formatDateTime(train.requiredDeparture)} · ETA: {formatDateTime(train.requiredArrival)}</p>
              <p className="text-slate-600">{train.trainLength}m · {train.totalWeight}t · {train.numberOfWagons} wagons · {train.traction}</p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="priceOffer" className="text-xs font-semibold text-slate-700">Price offer (€) *</Label>
              <Input
                id="priceOffer"
                type="number"
                placeholder="e.g. 3800"
                className="bg-white font-mono"
                {...register("priceOffer", { valueAsNumber: true })}
              />
              {errors.priceOffer && <p className="text-xs text-destructive">{errors.priceOffer.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="locomotiveDetails" className="text-xs font-semibold text-slate-700">Available Locomotive & Driver Crew *</Label>
              <Textarea
                id="locomotiveDetails"
                rows={4}
                placeholder="e.g. BR 193 Vectron AC, certified driver on standby at Maschen Depot"
                className="bg-white"
                {...register("locomotiveDetails")}
              />
              {errors.locomotiveDetails && <p className="text-xs text-destructive">{errors.locomotiveDetails.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="driverEta" className="text-xs font-semibold text-slate-700">Driver ETA to {train.operatingPoint} *</Label>
              <Input
                id="driverEta"
                placeholder="e.g. 35 minutes"
                className="bg-white font-mono"
                {...register("driverEta")}
              />
              {errors.driverEta && <p className="text-xs text-destructive">{errors.driverEta.message}</p>}
            </div>

            <SheetFooter className="pt-3">
              <Button type="button" variant="outline" onClick={() => setBidDrawerOpen(false)}>
                Discard
              </Button>
              <Button type="submit" className="bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold" disabled={isSubmitting}>
                {isSubmitting ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Transmitting...</>
                ) : (
                  "Submit Sealed Offer"
                )}
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>

      {/* Cancel Dialog */}
      <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5 text-destructive" /> Cancel Stranded Train Request?
            </DialogTitle>
            <DialogDescription>
              This will withdraw {train.trainNumber}, reject any pending offers, and notify all bidding EVUs. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCancelDialogOpen(false)}>Keep Request</Button>
            <Button variant="destructive" onClick={() => { setCancelled(true); setCancelDialogOpen(false); }}>
              <XCircle className="mr-1.5 h-4 w-4" /> Cancel Request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
