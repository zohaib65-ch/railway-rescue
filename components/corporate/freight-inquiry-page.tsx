"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Loader2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const inquirySchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(6, "Phone number is required"),
  cargoType: z.string().min(1, "Cargo type is required"),
  cargoVolume: z.coerce.number().positive("Cargo volume must be greater than 0"),
  cargoWeight: z.coerce.number().positive("Cargo weight must be greater than 0"),
  originStation: z.string().min(1, "Origin station is required"),
  destinationStation: z.string().min(1, "Destination station is required"),
  desiredExecutionDate: z.string().min(1, "Desired execution date is required"),
  additionalDetails: z.string().optional(),
});

type InquiryFormData = z.infer<typeof inquirySchema>;

export function FreightInquiryPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
  });

  const onSubmit = async () => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  if (isSubmitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="flex justify-center mb-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
            <CheckCircle className="h-8 w-8 text-success" />
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-2">Inquiry Submitted</h2>
        <p className="text-muted-foreground mb-6">Thank you for your freight inquiry. Our team will respond within 24 business hours.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Freight Inquiry</h1>
        <p className="mt-2 text-muted-foreground">Submit a logistics inquiry and our team will respond promptly.</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name *</Label>
                <Input id="companyName" {...register("companyName")} />
                {errors.companyName && <p className="text-xs text-destructive">{errors.companyName.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactName">Contact Name *</Label>
                <Input id="contactName" {...register("contactName")} />
                {errors.contactName && <p className="text-xs text-destructive">{errors.contactName.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cargoVolume">Cargo Volume (m³) *</Label>
                <Input id="cargoVolume" type="number" min="0" step="0.1" placeholder="e.g. 120" {...register("cargoVolume", { valueAsNumber: true })} />
                {errors.cargoVolume && <p className="text-xs text-destructive">{errors.cargoVolume.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="cargoWeight">Cargo Weight (tonnes) *</Label>
                <Input id="cargoWeight" type="number" min="0" step="0.1" placeholder="e.g. 480" {...register("cargoWeight", { valueAsNumber: true })} />
                {errors.cargoWeight && <p className="text-xs text-destructive">{errors.cargoWeight.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" {...register("email")} />
                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone *</Label>
                <Input id="phone" type="tel" {...register("phone")} placeholder="+49 123 456 7890" />
                {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="desiredExecutionDate">Desired Execution Date *</Label>
              <Input id="desiredExecutionDate" type="date" min={new Date().toISOString().slice(0, 10)} {...register("desiredExecutionDate")} />
              {errors.desiredExecutionDate && <p className="text-xs text-destructive">{errors.desiredExecutionDate.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>Cargo Type *</Label>
              <Select onValueChange={(val) => setValue("cargoType", val)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select cargo type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="containers">Containers</SelectItem>
                  <SelectItem value="bulk">Bulk Materials</SelectItem>
                  <SelectItem value="automotive">Automotive</SelectItem>
                  <SelectItem value="chemicals">Chemicals</SelectItem>
                  <SelectItem value="general">General Freight</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              {errors.cargoType && <p className="text-xs text-destructive">{errors.cargoType.message}</p>}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="originStation">Origin Station *</Label>
                <Input id="originStation" placeholder="e.g. Hamburg Hbf" {...register("originStation")} />
                {errors.originStation && <p className="text-xs text-destructive">{errors.originStation.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="destinationStation">Destination Station *</Label>
                <Input id="destinationStation" placeholder="e.g. München Hbf" {...register("destinationStation")} />
                {errors.destinationStation && <p className="text-xs text-destructive">{errors.destinationStation.message}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="additionalDetails">Additional Details</Label>
              <Textarea id="additionalDetails" rows={4} placeholder="Special requirements, timeline, volume..." {...register("additionalDetails")} />
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <span className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Submitting...</span>
              ) : (
                <span className="flex items-center gap-2"><Send className="h-4 w-4" /> Submit Inquiry</span>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
