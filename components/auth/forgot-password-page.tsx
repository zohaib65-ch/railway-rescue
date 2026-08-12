"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { KeyRound, Mail, ArrowLeft, CheckCircle, Loader2 } from "lucide-react";
import { passwordRecoverySchema, type PasswordRecoveryFormData } from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function ForgotPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<PasswordRecoveryFormData>({
    resolver: zodResolver(passwordRecoverySchema),
  });

  const onSubmit = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitted(true);
    setIsLoading(false);
  };

  if (isSubmitted) {
    return (
      <div className="w-full max-w-md">
        <Card className="border-border/50">
          <CardContent className="pt-8 pb-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success/10">
                <CheckCircle className="h-7 w-7 text-success" />
              </div>
            </div>
            <h2 className="text-lg font-bold mb-2">Recovery Link Sent</h2>
            <p className="text-sm text-muted-foreground mb-1">
              A secure password reset link has been sent to your registered email.
            </p>
            <p className="text-xs text-muted-foreground mb-6">
              The link is time-bound and will expire in <strong className="text-foreground">15 minutes</strong>.
            </p>
            <Link href="/login">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-1" /> Back to Login
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <Card className="border-border/50">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary">
              <KeyRound className="h-7 w-7 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-xl font-bold tracking-tight">Password Recovery</h1>
          <p className="text-sm text-muted-foreground mt-2">
            Enter your corporate email or EVU code to receive a reset link.
          </p>
        </CardHeader>
        <CardContent className="pt-4">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="emailOrCode">Corporate Email / EVU Code</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="emailOrCode" className="pl-10" placeholder="dispatch@company.de" {...register("emailOrCode")} />
              </div>
              {errors.emailOrCode && (
                <p className="text-xs text-destructive">{errors.emailOrCode.message}</p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <span className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Sending...</span>
              ) : (
                "Send Recovery Link"
              )}
            </Button>
            <div className="text-center">
              <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">
                <ArrowLeft className="inline h-3 w-3 mr-1" /> Back to Login
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
