"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Send, Save, Lock, Loader2, AlertTriangle, CheckCircle } from "lucide-react";
import Link from "next/link";
import { trainRequestSchema, type TrainRequestFormData } from "@/lib/validations/train-request";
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
    formState: { errors },
  } = useForm<TrainRequestFormData>({
    resolver: zodResolver(trainRequestSchema),
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const onPublish = async (_data: TrainRequestFormData) => {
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
      <div className="max-w-lg mx-auto">
        <Card>
          <CardContent className="pt-8 pb-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </div>
            <h2 className="text-xl font-bold mb-2">Request Published</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Your train request has been published to the network. Bidding EVUs will now be able to see and bid on this request.
            </p>
            <div className="flex justify-center gap-3">
              <Link href="/app/dashboard">
                <Button>View Dashboard</Button>
              </Link>
              <Button variant="outline" onClick={() => { setIsPublished(false); }}>
                Publish Another
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <PageHeader title="Publish Train Request" description="Submit a stranded train to the rescue network marketplace">
        <Link href="/app/dashboard">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-1" /> Back
          </Button>
        </Link>
      </PageHeader>

      <form onSubmit={handleSubmit(onPublish)} className="space-y-6">
        {/* Train Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Train Information</CardTitle>
            <CardDescription>Basic details about the stranded train</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="trainNumber">Train Number *</Label>
                <Input id="trainNumber" placeholder="e.g. ICE 1523" {...register("trainNumber")} />
                {errors.trainNumber && <p className="text-xs text-destructive">{errors.trainNumber.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="operatingPoint">Operating Point / RL100 *</Label>
                <Input id="operatingPoint" placeholder="e.g. AH" {...register("operatingPoint")} />
                {errors.operatingPoint && <p className="text-xs text-destructive">{errors.operatingPoint.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="trainLength">Train Length (m) *</Label>
                <Input id="trainLength" type="number" {...register("trainLength", { valueAsNumber: true })} />
                {errors.trainLength && <p className="text-xs text-destructive">{errors.trainLength.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="totalWeight">Total Weight (t) *</Label>
                <Input id="totalWeight" type="number" {...register("totalWeight", { valueAsNumber: true })} />
                {errors.totalWeight && <p className="text-xs text-destructive">{errors.totalWeight.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="numberOfWagons">Number of Wagons *</Label>
                <Input id="numberOfWagons" type="number" {...register("numberOfWagons", { valueAsNumber: true })} />
                {errors.numberOfWagons && <p className="text-xs text-destructive">{errors.numberOfWagons.message}</p>}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Route & Traction */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Route & Traction</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Traction *</Label>
                <Select onValueChange={(val) => setValue("traction", val as "15 kV AC" | "Diesel")}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select traction type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15 kV AC">15 kV AC</SelectItem>
                    <SelectItem value="Diesel">Diesel</SelectItem>
                  </SelectContent>
                </Select>
                {errors.traction && <p className="text-xs text-destructive">{errors.traction.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="destinationStation">Destination Station *</Label>
                <Input id="destinationStation" placeholder="e.g. München Hbf" {...register("destinationStation")} />
                {errors.destinationStation && <p className="text-xs text-destructive">{errors.destinationStation.message}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="requiredEta">Required ETA *</Label>
              <Input id="requiredEta" type="datetime-local" {...register("requiredEta")} />
              {errors.requiredEta && <p className="text-xs text-destructive">{errors.requiredEta.message}</p>}
            </div>
          </CardContent>
        </Card>

        {/* Customer Reference */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Lock className="h-4 w-4 text-warning" />
              Customer Reference
            </CardTitle>
            <CardDescription>
              <span className="flex items-start gap-1.5 text-warning">
                <AlertTriangle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                Once published, the customer reference is permanently locked. Only authorized transacting parties and administrators can view it.
              </span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="customerReference">Customer Reference *</Label>
              <Input id="customerReference" placeholder="e.g. REF-DB-2024-HH-4821" {...register("customerReference")} />
              {errors.customerReference && <p className="text-xs text-destructive">{errors.customerReference.message}</p>}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button type="submit" className="flex-1" disabled={isPublishing}>
            {isPublishing ? (
              <span className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Publishing...</span>
            ) : (
              <span className="flex items-center gap-2"><Send className="h-4 w-4" /> Publish Request to Network</span>
            )}
          </Button>
          <Button type="button" variant="outline" disabled={isSavingDraft} onClick={onSaveDraft}>
            {isSavingDraft ? (
              <span className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Saving...</span>
            ) : (
              <span className="flex items-center gap-2"><Save className="h-4 w-4" /> Save Draft</span>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
