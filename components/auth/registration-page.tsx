"use client";

import { useState } from "react";
import Link from "next/link";
import { Train, Building2, Wrench, Upload, X, FileText, CheckCircle, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  registrationStep1Schema,
  registrationStep2Schema,
  registrationStep4Schema,
  type RegistrationStep1Data,
  type RegistrationStep2Data,
  type RegistrationStep4Data,
} from "@/lib/validations/auth";

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  status: "uploading" | "success" | "error";
  progress?: number;
}

const STEPS = [
  { title: "Account Type", description: "Select your organization type" },
  { title: "Company Details", description: "Enter corporate information" },
  { title: "Documents", description: "Upload required certifications" },
  { title: "Primary Contact", description: "Set up your login credentials" },
];

export function RegistrationPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [accountType, setAccountType] = useState<"EVU" | "WTU" | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);

  // Step 1 form
  const step1Form = useForm<RegistrationStep1Data>({
    resolver: zodResolver(registrationStep1Schema),
  });

  // Step 2 form
  const step2Form = useForm<RegistrationStep2Data>({
    resolver: zodResolver(registrationStep2Schema),
  });

  // Step 4 form
  const step4Form = useForm<RegistrationStep4Data>({
    resolver: zodResolver(registrationStep4Schema),
  });

  const handleStep1 = (data: RegistrationStep1Data) => {
    setAccountType(data.accountType);
    setCurrentStep(1);
  };

  const handleStep2 = () => {
    setCurrentStep(2);
  };

  const handleStep3Next = () => {
    if (uploadedFiles.length === 0 || uploadedFiles.some((f) => f.status === "uploading")) return;
    setCurrentStep(3);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const maxSize = 10 * 1024 * 1024;
      const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];

      if (file.size > maxSize) {
        setUploadedFiles((prev) => [
          ...prev,
          { name: file.name, size: file.size, type: file.type, status: "error" },
        ]);
        return;
      }

      if (!allowedTypes.includes(file.type)) {
        setUploadedFiles((prev) => [
          ...prev,
          { name: file.name, size: file.size, type: file.type, status: "error" },
        ]);
        return;
      }

      const newFile: UploadedFile = {
        name: file.name,
        size: file.size,
        type: file.type,
        status: "uploading",
        progress: 0,
      };
      setUploadedFiles((prev) => [...prev, newFile]);

      // Simulate upload
      setTimeout(() => {
        setUploadedFiles((prev) =>
          prev.map((f) => (f.name === file.name && f.status === "uploading" ? { ...f, status: "success", progress: 100 } : f))
        );
      }, 1500);
    });

    e.target.value = "";
  };

  const removeFile = (name: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.name !== name));
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsComplete(true);
    setIsSubmitting(false);
  };

  const progressPercent = ((currentStep + 1) / STEPS.length) * 100;

  // Success state
  if (isComplete) {
    return (
      <div className="w-full max-w-md">
        <Card className="border-border/50">
          <CardContent className="pt-8 pb-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </div>
            <h2 className="text-xl font-bold mb-2">Registration Submitted</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Registration submitted successfully. Pending Administrator Verification. You will receive an email once your account has been reviewed.
            </p>
            <Link href="/login">
              <Button>Return to Login</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg">
      <Card className="border-border/50">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <Train className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-lg font-bold tracking-tight">Organization Registration</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Step {currentStep + 1} of {STEPS.length}: {STEPS[currentStep].description}
          </p>
          <div className="mt-4">
            <Progress value={progressPercent} className="h-1.5" />
          </div>
        </CardHeader>

        <CardContent className="pt-4">
          {/* Step 1: Account Type */}
          {currentStep === 0 && (
            <form onSubmit={step1Form.handleSubmit(handleStep1)} className="space-y-4">
              <div className="grid gap-3">
                <label
                  className={`flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-colors ${
                    // eslint-disable-next-line react-hooks/incompatible-library
                    step1Form.watch("accountType") === "EVU"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-muted-foreground/50"
                  }`}
                >
                  <input
                    type="radio"
                    value="EVU"
                    className="sr-only"
                    {...step1Form.register("accountType")}
                  />
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Railway Company / EVU</p>
                    <p className="text-xs text-muted-foreground">Eisenbahnverkehrsunternehmen</p>
                  </div>
                </label>
                <label
                  className={`flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-colors ${
                    step1Form.watch("accountType") === "WTU"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-muted-foreground/50"
                  }`}
                >
                  <input
                    type="radio"
                    value="WTU"
                    className="sr-only"
                    {...step1Form.register("accountType")}
                  />
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Wrench className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Technical Service Provider / WTU</p>
                    <p className="text-xs text-muted-foreground">Inspector & Mobile Service Teams</p>
                  </div>
                </label>
              </div>
              {step1Form.formState.errors.accountType && (
                <p className="text-xs text-destructive">{step1Form.formState.errors.accountType.message}</p>
              )}
              <div className="flex justify-between pt-2">
                <Link href="/login">
                  <Button type="button" variant="ghost" size="sm">Back to Login</Button>
                </Link>
                <Button type="submit" size="sm">Continue</Button>
              </div>
            </form>
          )}

          {/* Step 2: Company Details */}
          {currentStep === 1 && (
            <form onSubmit={step2Form.handleSubmit(handleStep2)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="corporateName">Corporate Name *</Label>
                <Input id="corporateName" {...step2Form.register("corporateName")} />
                {step2Form.formState.errors.corporateName && (
                  <p className="text-xs text-destructive">{step2Form.formState.errors.corporateName.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="taxId">Tax ID / Commercial Register Number *</Label>
                <Input id="taxId" {...step2Form.register("taxId")} />
                {step2Form.formState.errors.taxId && (
                  <p className="text-xs text-destructive">{step2Form.formState.errors.taxId.message}</p>
                )}
              </div>
              {accountType === "EVU" && (
                <div className="space-y-2">
                  <Label htmlFor="railwayOperatingCode">Official Railway Operating Code</Label>
                  <Input id="railwayOperatingCode" {...step2Form.register("railwayOperatingCode")} placeholder="e.g. DB, FLX" />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="headquartersAddress">Operating Headquarters Address *</Label>
                <Textarea id="headquartersAddress" rows={2} {...step2Form.register("headquartersAddress")} />
                {step2Form.formState.errors.headquartersAddress && (
                  <p className="text-xs text-destructive">{step2Form.formState.errors.headquartersAddress.message}</p>
                )}
              </div>
              <div className="flex justify-between pt-2">
                <Button type="button" variant="ghost" size="sm" onClick={() => setCurrentStep(0)}>Back</Button>
                <Button type="submit" size="sm">Continue</Button>
              </div>
            </form>
          )}

          {/* Step 3: Documents */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Upload your {accountType === "EVU" ? "Safety Certificate" : "WTU Inspection Certification"} and any other required documents.
              </p>

              {/* Drop zone */}
              <label className="flex flex-col items-center gap-2 rounded-lg border-2 border-dashed border-border p-6 cursor-pointer hover:border-primary/50 transition-colors">
                <Upload className="h-8 w-8 text-muted-foreground" />
                <p className="text-sm font-medium">Drag & drop files or click to browse</p>
                <p className="text-xs text-muted-foreground">PDF, JPG, PNG — Max 10MB per file</p>
                <input
                  type="file"
                  className="sr-only"
                  accept=".pdf,.jpg,.jpeg,.png"
                  multiple
                  onChange={handleFileUpload}
                />
              </label>

              {/* File list */}
              {uploadedFiles.length > 0 && (
                <div className="space-y-2">
                  {uploadedFiles.map((file) => (
                    <div
                      key={file.name}
                      className={`flex items-center gap-3 rounded-md border p-3 text-sm ${
                        file.status === "error"
                          ? "border-destructive/30 bg-destructive/5"
                          : file.status === "success"
                          ? "border-success/30 bg-success/5"
                          : "border-border"
                      }`}
                    >
                      <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="truncate font-medium">{file.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {(file.size / 1024).toFixed(1)} KB
                          {file.status === "error" && " — Upload failed (invalid file)"}
                        </p>
                        {file.status === "uploading" && <Progress value={50} className="h-1 mt-1" />}
                      </div>
                      <button onClick={() => removeFile(file.name)} className="text-muted-foreground hover:text-foreground">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-between pt-2">
                <Button type="button" variant="ghost" size="sm" onClick={() => setCurrentStep(1)}>Back</Button>
                <Button
                  size="sm"
                  disabled={uploadedFiles.filter((f) => f.status === "success").length === 0}
                  onClick={handleStep3Next}
                >
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Primary Contact */}
          {currentStep === 3 && (
            <form onSubmit={step4Form.handleSubmit(handleFinalSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="dispatcherName">Dispatcher Name *</Label>
                <Input id="dispatcherName" {...step4Form.register("dispatcherName")} />
                {step4Form.formState.errors.dispatcherName && (
                  <p className="text-xs text-destructive">{step4Form.formState.errors.dispatcherName.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="directPhone">Direct Phone Number *</Label>
                <Input id="directPhone" type="tel" {...step4Form.register("directPhone")} placeholder="+49 123 456 7890" />
                {step4Form.formState.errors.directPhone && (
                  <p className="text-xs text-destructive">{step4Form.formState.errors.directPhone.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="corporateEmail">Corporate Email *</Label>
                <Input id="corporateEmail" type="email" {...step4Form.register("corporateEmail")} />
                {step4Form.formState.errors.corporateEmail && (
                  <p className="text-xs text-destructive">{step4Form.formState.errors.corporateEmail.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="regPassword">Password *</Label>
                <Input id="regPassword" type="password" {...step4Form.register("password")} />
                {step4Form.formState.errors.password && (
                  <p className="text-xs text-destructive">{step4Form.formState.errors.password.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password *</Label>
                <Input id="confirmPassword" type="password" {...step4Form.register("confirmPassword")} />
                {step4Form.formState.errors.confirmPassword && (
                  <p className="text-xs text-destructive">{step4Form.formState.errors.confirmPassword.message}</p>
                )}
              </div>
              <div className="flex justify-between pt-2">
                <Button type="button" variant="ghost" size="sm" onClick={() => setCurrentStep(2)}>Back</Button>
                <Button type="submit" size="sm" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting...
                    </span>
                  ) : (
                    "Submit Registration"
                  )}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
