"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Send,
  Save,
  Lock,
  Loader2,
  AlertTriangle,
  CheckCircle,
  Clock,
  Train as TrainIcon,
  ShieldCheck,
  UserCheck,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { trainRequestSchema, type TrainRequestFormData } from "@/lib/validations/train-request";
import { LocomotiveRequirement } from "@/lib/constants/status";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageHeader } from "@/components/layout/page-header";

export function PublishRequestForm() {
  const [isPublishing, setIsPublishing] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [isPublished, setIsPublished] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<TrainRequestFormData>({
    resolver: zodResolver(trainRequestSchema),
    defaultValues: {
      requestType: "LOCOMOTIVE_AND_PERSONNEL",
      locomotiveRequirement: "ELECTRIC",
      traction: "15 kV AC",
    },
  });

  const selectedRequestType = useWatch({ control, name: "requestType" });

  const onPublish = async (data: TrainRequestFormData) => {
    console.log("Publishing train request:", data);
    setIsPublishing(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsPublished(true);
    setIsPublishing(false);
  };

  const onSaveDraft = async () => {
    setIsSavingDraft(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setIsSavingDraft(false);
  };

  if (isPublished) {
    return (
      <div className="max-w-lg mx-auto p-6">
        <Card className="border-slate-200 shadow-md">
          <CardContent className="pt-8 pb-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle className="h-8 w-8" />
              </div>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Freight Train Request Published</h2>
            <p className="text-sm text-slate-600 mb-6">
              Your stranded freight train request has been broadcast to the rescue network marketplace. Authorized EVUs can now review requirements
              and submit sealed takeover bids.
            </p>
            <div className="flex justify-center gap-3">
              <Link href="/app/dashboard">
                <Button className="bg-[#2b79ff] text-white hover:bg-[#1f69ea]">View Dashboard</Button>
              </Link>
              <Button variant="outline" onClick={() => setIsPublished(false)}>
                Publish Another Request
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader title="Publish Stranded Train Request" description="Submit a stranded freight train to the DB InfraGO rescue marketplace" />

      <form onSubmit={handleSubmit(onPublish)} className="space-y-6">
        {/* 1. Request Type & Requirements */}
        <Card className="border-slate-200 shadow-xs">
          <CardHeader className="pb-3 border-b border-slate-100">
            <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#2b79ff]" />
              Request Classification & Requirements
            </CardTitle>
            <CardDescription>Select whether you require replacement locomotive traction, certified train crew, or both.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            {/* Request Type Selector Buttons */}
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-slate-700">Request Type *</Label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setValue("requestType", "LOCOMOTIVE_AND_PERSONNEL")}
                  className={`flex flex-col items-start p-3 rounded-lg border text-left transition-all ${
                    selectedRequestType === "LOCOMOTIVE_AND_PERSONNEL"
                      ? "border-[#2b79ff] bg-[#f0f6ff] ring-2 ring-[#2b79ff]/20"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <ShieldCheck className="h-4 w-4 text-[#2b79ff] mb-1.5" />
                  <span className="text-xs font-bold text-slate-900">Locomotive + Personnel</span>
                  <span className="text-[11px] text-slate-500 mt-0.5">Complete takeover: Traction & certified driver crew required</span>
                </button>

                <button
                  type="button"
                  onClick={() => setValue("requestType", "PERSONNEL_ONLY")}
                  className={`flex flex-col items-start p-3 rounded-lg border text-left transition-all ${
                    selectedRequestType === "PERSONNEL_ONLY"
                      ? "border-[#2b79ff] bg-[#f0f6ff] ring-2 ring-[#2b79ff]/20"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <UserCheck className="h-4 w-4 text-blue-600 mb-1.5" />
                  <span className="text-xs font-bold text-slate-900">Personnel Only</span>
                  <span className="text-[11px] text-slate-500 mt-0.5">Locomotive is already on site, only replacement driver needed</span>
                </button>

                <button
                  type="button"
                  onClick={() => setValue("requestType", "LOCOMOTIVE_ONLY")}
                  className={`flex flex-col items-start p-3 rounded-lg border text-left transition-all ${
                    selectedRequestType === "LOCOMOTIVE_ONLY"
                      ? "border-[#2b79ff] bg-[#f0f6ff] ring-2 ring-[#2b79ff]/20"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <Zap className="h-4 w-4 text-amber-600 mb-1.5" />
                  <span className="text-xs font-bold text-slate-900">Locomotive Only</span>
                  <span className="text-[11px] text-slate-500 mt-0.5">Driver is available, only replacement traction is needed</span>
                </button>
              </div>
              {errors.requestType && <p className="text-xs text-destructive">{errors.requestType.message}</p>}
            </div>

            {/* Conditional Fields: Locomotive Requirement or Existing Locomotive */}
            {selectedRequestType !== "PERSONNEL_ONLY" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-slate-700">Locomotive Requirement *</Label>
                  <Select defaultValue="ELECTRIC" onValueChange={(val) => setValue("locomotiveRequirement", val as LocomotiveRequirement)}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select required locomotive type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ELECTRIC">Electric (15 kV AC)</SelectItem>
                      <SelectItem value="DIESEL_VLOK">Diesel (V-Lok)</SelectItem>
                      <SelectItem value="DUAL_MODE">Dual-Mode (Hybrid)</SelectItem>
                      <SelectItem value="ANY_SUITABLE">Any Suitable Locomotive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-slate-700">Traction Line Type *</Label>
                  <Select defaultValue="15 kV AC" onValueChange={(val) => setValue("traction", val as "15 kV AC" | "Diesel")}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select route power supply" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15 kV AC">15 kV AC (Overhead Catenary)</SelectItem>
                      <SelectItem value="Diesel">Diesel Line</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1.5">
                  <Label htmlFor="existingLocomotive" className="text-xs font-semibold text-slate-700">
                    Existing Locomotive on Site *
                  </Label>
                  <Input
                    id="existingLocomotive"
                    placeholder="e.g. BR 193 Vectron, BR 185 Traxx"
                    className="bg-white"
                    {...register("existingLocomotive")}
                  />
                  <p className="text-[10px] text-slate-500">Specify locomotive class so bidding EVUs know driver certification requirements.</p>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-slate-700">Traction Line Type *</Label>
                  <Select defaultValue="15 kV AC" onValueChange={(val) => setValue("traction", val as "15 kV AC" | "Diesel")}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select route power supply" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15 kV AC">15 kV AC (Overhead Catenary)</SelectItem>
                      <SelectItem value="Diesel">Diesel Line</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* 2. Freight Train & Operating Points */}
        <Card className="border-slate-200 shadow-xs">
          <CardHeader className="pb-3 border-b border-slate-100">
            <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <TrainIcon className="h-4 w-4 text-[#2b79ff]" />
              Train Details & Operating Points (DS100)
            </CardTitle>
            <CardDescription>Specify freight train parameters and exact operating-point codes.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="trainNumber" className="text-xs font-semibold text-slate-700">
                  Train Number (Zugnummer) *
                </Label>
                <Input
                  id="trainNumber"
                  placeholder="e.g. DGS 49345, KT 42175, GA 62849"
                  className="bg-white font-mono font-bold"
                  {...register("trainNumber")}
                />
                {errors.trainNumber && <p className="text-xs text-destructive">{errors.trainNumber.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="operatingPoint" className="text-xs font-semibold text-slate-700">
                  Current Location / DS100 *
                </Label>
                <Input
                  id="operatingPoint"
                  placeholder="e.g. AM (Maschen Rbf) or KKAN (Köln-Kalk Nord)"
                  className="bg-white font-mono"
                  {...register("operatingPoint")}
                />
                {errors.operatingPoint && <p className="text-xs text-destructive">{errors.operatingPoint.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="destinationStation" className="text-xs font-semibold text-slate-700">
                  Destination Station / Yard *
                </Label>
                <Input
                  id="destinationStation"
                  placeholder="e.g. München-Laim Rbf, Kornwestheim Rbf"
                  className="bg-white"
                  {...register("destinationStation")}
                />
                {errors.destinationStation && <p className="text-xs text-destructive">{errors.destinationStation.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="destinationOperatingPoint" className="text-xs font-semibold text-slate-700">
                  Destination DS100 (Optional)
                </Label>
                <Input
                  id="destinationOperatingPoint"
                  placeholder="e.g. MLR, TK, RMR, LHG"
                  className="bg-white font-mono"
                  {...register("destinationOperatingPoint")}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="space-y-1.5">
                <Label htmlFor="trainLength" className="text-xs font-semibold text-slate-700">
                  Train Length (m) *
                </Label>
                <Input
                  id="trainLength"
                  type="number"
                  placeholder="e.g. 640"
                  className="bg-white font-mono"
                  {...register("trainLength", { valueAsNumber: true })}
                />
                {errors.trainLength && <p className="text-xs text-destructive">{errors.trainLength.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="totalWeight" className="text-xs font-semibold text-slate-700">
                  Total Weight (t) *
                </Label>
                <Input
                  id="totalWeight"
                  type="number"
                  placeholder="e.g. 1850"
                  className="bg-white font-mono"
                  {...register("totalWeight", { valueAsNumber: true })}
                />
                {errors.totalWeight && <p className="text-xs text-destructive">{errors.totalWeight.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="numberOfWagons" className="text-xs font-semibold text-slate-700">
                  Number of Wagons *
                </Label>
                <Input
                  id="numberOfWagons"
                  type="number"
                  placeholder="e.g. 32"
                  className="bg-white font-mono"
                  {...register("numberOfWagons", { valueAsNumber: true })}
                />
                {errors.numberOfWagons && <p className="text-xs text-destructive">{errors.numberOfWagons.message}</p>}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 3. Operational Timings (ETD/ETA vs Parking Times) */}
        <Card className="border-slate-200 shadow-xs">
          <CardHeader className="pb-3 border-b border-slate-100">
            <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#2b79ff]" />
              Operational Timings (ETD / ETA & Parking Window)
            </CardTitle>
            <CardDescription>Required departure & arrival times are distinct from the train&apos;s available parking duration.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            {/* ETD & ETA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="requiredDeparture" className="text-xs font-semibold text-slate-700">
                  Required Departure Date & Time (ETD) *
                </Label>
                <Input id="requiredDeparture" type="datetime-local" className="bg-white font-mono" {...register("requiredDeparture")} />
                {errors.requiredDeparture && <p className="text-xs text-destructive">{errors.requiredDeparture.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="requiredArrival" className="text-xs font-semibold text-slate-700">
                  Required Arrival Date & Time (ETA) *
                </Label>
                <Input id="requiredArrival" type="datetime-local" className="bg-white font-mono" {...register("requiredArrival")} />
                {errors.requiredArrival && <p className="text-xs text-destructive">{errors.requiredArrival.message}</p>}
              </div>
            </div>

            {/* Parking Times */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="space-y-1.5">
                <Label htmlFor="parkedFrom" className="text-xs font-semibold text-slate-700">
                  Available / Parked From *
                </Label>
                <Input id="parkedFrom" type="datetime-local" className="bg-white font-mono" {...register("parkedFrom")} />
                {errors.parkedFrom && <p className="text-xs text-destructive">{errors.parkedFrom.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="expectedParkedUntil" className="text-xs font-semibold text-slate-700">
                  Expected Parked Until *
                </Label>
                <Input id="expectedParkedUntil" type="datetime-local" className="bg-white font-mono" {...register("expectedParkedUntil")} />
                {errors.expectedParkedUntil && <p className="text-xs text-destructive">{errors.expectedParkedUntil.message}</p>}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 4. Customer Reference */}
        <Card className="border-slate-200 shadow-xs">
          <CardHeader className="pb-3 border-b border-slate-100">
            <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Lock className="h-4 w-4 text-amber-500" />
              Customer Reference / Commercial Tag
            </CardTitle>
            <CardDescription>
              <span className="flex items-start gap-1.5 text-amber-700">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                Once published, the customer reference is sealed and visible only to you and authorized transacting parties.
              </span>
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-2">
            <Label htmlFor="customerReference" className="text-xs font-semibold text-slate-700">
              Customer Reference *
            </Label>
            <Input id="customerReference" placeholder="e.g. REF-DBC-2024-AM-8411" className="bg-white font-mono" {...register("customerReference")} />
            {errors.customerReference && <p className="text-xs text-destructive">{errors.customerReference.message}</p>}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button type="submit" className="flex-1 bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold h-11" disabled={isPublishing}>
            {isPublishing ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Publishing to DB Rescue Network...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Send className="h-4 w-4" /> Publish Request to Network
              </span>
            )}
          </Button>
          <Button type="button" variant="outline" disabled={isSavingDraft} onClick={onSaveDraft} className="border-slate-300 text-slate-700 h-11">
            {isSavingDraft ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Saving...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Save className="h-4 w-4" /> Save Draft
              </span>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
