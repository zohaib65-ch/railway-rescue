"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, MapPin, Clock, Weight, Train as TrainIcon, Lock, Euro, Loader2, CheckCircle, AlertTriangle, Timer, Gavel, XCircle, Plus } from "lucide-react";
import { MOCK_TRAIN_REQUESTS } from "@/lib/data/trains";
import { MOCK_BIDS, type Bid } from "@/lib/data/bids";
import { BidStatus, TrainRequestStatus } from "@/lib/constants/status";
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
        <p className="text-xs text-muted-foreground">Reservation lock expires</p>
      </div>
    </div>
  );
}

export function BidsView() {
  const train = MOCK_TRAIN_REQUESTS[0]; // Demo: first train
  const trainBids = MOCK_BIDS.filter((b) => b.trainRequestId === train.id);
  const [bids, setBids] = useState<Bid[]>(trainBids);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bidSubmitted, setBidSubmitted] = useState(false);
  const [bidDrawerOpen, setBidDrawerOpen] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [acceptedBidId, setAcceptedBidId] = useState<string | null>(null);
  const [bidCounter, setBidCounter] = useState(1000);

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
      bidderCompany: "Your Company",
      bidderEvuCode: "YC",
      priceOffer: data.priceOffer,
      locomotiveDetails: data.locomotiveDetails,
      driverEta: data.driverEta,
      status: BidStatus.PENDING,
      submittedAt: new Date().toISOString(),
    };
    setBids((prev) => [newBid, ...prev]);
    setBidSubmitted(true);
    setIsSubmitting(false);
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

  const closeBidDrawer = () => {
    setBidDrawerOpen(false);
    setBidSubmitted(false);
  };

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title={`${train.trainNumber} — Bids`}
        description={`${train.stationName} → ${train.destinationStation}`}
      >
        <Link href="/app/dashboard">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-1" /> Dashboard
          </Button>
        </Link>
      </PageHeader>

      {/* Concurrency Lock Timer */}
      <ConcurrencyTimer isActive={!!acceptedBidId} />

      {/* Train Summary */}
      <Card>
        <CardContent className="p-4">
          <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <TrainIcon className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-semibold">{train.trainNumber}</p>
                <p className="text-xs text-muted-foreground font-mono">{train.locomotiveClass} • {train.traction}</p>
              </div>
            </div>
            <StatusBadge status={cancelled ? TrainRequestStatus.CANCELLED : acceptedBidId ? TrainRequestStatus.IN_RESERVATION : train.status} />
          </div>
          <div className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              <span>{train.stationName} ({train.operatingPoint})</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              <span>Parked: {train.parkingDuration}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Weight className="h-3.5 w-3.5" />
              <span>{train.totalWeight}t • {train.numberOfWagons} wagons</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Lock className="h-3.5 w-3.5 text-warning" />
              <span className="text-warning">Ref. locked</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Bids List (left) */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <Gavel className="h-4 w-4" />
            Incoming Bids ({bids.length})
          </h3>

          {bids.length === 0 ? (
            <EmptyState icon={Gavel} title="No bids yet" description="No bids have been received yet." />
          ) : (
            <div className="space-y-3">
              {bids.map((bid) => (
                <Card key={bid.id} className={
                  bid.status === BidStatus.ACCEPTED
                    ? "border-success/50 bg-success/5"
                    : bid.status === BidStatus.REJECTED
                    ? "border-muted opacity-50"
                    : ""
                }>
                  <CardContent className="p-4">
                    <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold">{bid.bidderCompany}</p>
                        <p className="text-xs text-muted-foreground font-mono">EVU: {bid.bidderEvuCode} • {bid.id}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={bid.status} />
                        <span className="text-xl font-bold text-primary">{formatCurrency(bid.priceOffer)}</span>
                      </div>
                    </div>

                    <div className="mb-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Locomotive</p>
                        <p className="font-medium">{bid.locomotiveDetails}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Driver ETA</p>
                        <p className="font-medium">{bid.driverEta}</p>
                      </div>
                    </div>

                    {bid.status === BidStatus.PENDING && !acceptedBidId && !cancelled && (
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <Button size="sm" className="flex-1" onClick={() => handleAcceptBid(bid.id)}>
                          <CheckCircle className="h-4 w-4 mr-1" /> Accept Offer
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 text-destructive" onClick={() => handleRejectBid(bid.id)}>
                          Reject
                        </Button>
                      </div>
                    )}

                    {bid.status === BidStatus.ACCEPTED && (
                      <div className="flex items-center gap-2 rounded-md bg-success/10 px-3 py-2 text-sm text-success">
                        <CheckCircle className="h-4 w-4" />
                        <span className="font-medium">Offer accepted — 10-minute reservation lock active</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Bid action panel */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Euro className="h-4 w-4" />
                Place Takeover Bid
              </CardTitle>
              <CardDescription>Submit your bid to take over this stranded train.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Open the structured offer sheet to provide price, locomotive and driver availability.</p>
              <Button className="w-full" onClick={() => setBidDrawerOpen(true)} disabled={cancelled || !!acceptedBidId}>
                <Plus className="mr-1 h-4 w-4" /> Place takeover bid
              </Button>
              {bidSubmitted && <p className="rounded-md bg-success/10 px-3 py-2 text-sm text-success">Your bid was submitted for review.</p>}
            </CardContent>
          </Card>

          {/* Cancel Request */}
          <Card className="mt-4">
            <CardContent className="p-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">Cancel this request?</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Cancellation is irreversible and will notify all bidders.
                  </p>
                  <Button variant="destructive" size="sm" className="mt-3" disabled={cancelled} onClick={() => setCancelDialogOpen(true)}>
                    Cancel Request
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Sheet open={bidDrawerOpen} onOpenChange={setBidDrawerOpen}>
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-lg">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2"><Euro className="h-5 w-5 text-primary" /> Place takeover bid</SheetTitle>
            <SheetDescription>Offer for {train.trainNumber}. The publisher will receive your commercial and operational details.</SheetDescription>
          </SheetHeader>
          <form onSubmit={handleSubmit(onSubmitBid)} className="mt-6 space-y-5">
            <div className="rounded-lg border bg-muted/40 p-3 text-sm"><p className="font-medium">{train.stationName} → {train.destinationStation}</p><p className="mt-1 text-xs text-muted-foreground">{train.totalWeight}t · {train.numberOfWagons} wagons · {train.locomotiveClass}</p></div>
            <div className="space-y-2"><Label htmlFor="priceOffer">Price offer (€) *</Label><Input id="priceOffer" type="number" placeholder="e.g. 3500" {...register("priceOffer", { valueAsNumber: true })} />{errors.priceOffer && <p className="text-xs text-destructive">{errors.priceOffer.message}</p>}</div>
            <div className="space-y-2"><Label htmlFor="locomotiveDetails">Available locomotive details *</Label><Textarea id="locomotiveDetails" rows={4} placeholder="Class, location, power and availability" {...register("locomotiveDetails")} />{errors.locomotiveDetails && <p className="text-xs text-destructive">{errors.locomotiveDetails.message}</p>}</div>
            <div className="space-y-2"><Label htmlFor="driverEta">Driver ETA *</Label><Input id="driverEta" placeholder="e.g. 45 minutes" {...register("driverEta")} />{errors.driverEta && <p className="text-xs text-destructive">{errors.driverEta.message}</p>}</div>
            <SheetFooter className="pt-2"><Button type="button" variant="outline" onClick={closeBidDrawer}>Discard</Button><Button type="submit" disabled={isSubmitting}>{isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Submitting</> : "Submit bid"}</Button></SheetFooter>
          </form>
        </SheetContent>
      </Sheet>

      <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-destructive" /> Cancel train request?</DialogTitle><DialogDescription>This will close {train.trainNumber}, reject any pending offers and notify all bidders. This cannot be undone.</DialogDescription></DialogHeader>
          <DialogFooter><Button variant="outline" onClick={() => setCancelDialogOpen(false)}>Keep request</Button><Button variant="destructive" onClick={() => { setCancelled(true); setCancelDialogOpen(false); }}><XCircle className="mr-1 h-4 w-4" /> Cancel request</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
