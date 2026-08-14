"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Train, Eye, EyeOff, AlertCircle, Clock, Ban, Globe } from "lucide-react";
import { loginSchema, type LoginFormData } from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useTranslation } from "@/components/i18n/locale-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type AlertState = "pending" | "invalid" | "suspended" | null;

export function LoginPage() {
  const { locale, setLocale, tr } = useTranslation();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState<AlertState>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      emailOrCode: "",
      password: "",
      rememberSession: false,
    },
  });

  // Demo credentials for auto-fill
  const demoAccounts = [
    {
      label: locale === "en" ? "Admin" : "Admin",
      email: "admin@test.com",
      password: "password123",
      role: "admin",
    },
    {
      label: locale === "en" ? "FLIXTrain (Bidding)" : "FLIXTrain (Bidding)",
      email: "bidding@flixtrain.de",
      password: "password123",
      role: "evu-bidding",
    },
    {
      label: locale === "en" ? "Inspector (WTÜ)" : "Inspektor (WTÜ)",
      email: "inspector@wtu.de",
      password: "password123",
      role: "wtu-inspector",
    },
    {
      label: locale === "en" ? "DB (Publishing)" : "DB (Publishing)",
      email: "dispatch@db.de",
      password: "password123",
      role: "evu-publishing",
    },
  ];

  const fillDemoForm = (email: string, password: string) => {
    setValue("emailOrCode", email, { shouldValidate: true });
    setValue("password", password, { shouldValidate: true });
  };

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setAlert(null);

    // Simulate server validation
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Demo: route to 2FA on success
    // In production, this would call a server action
    if (data.emailOrCode === "suspended@test.com") {
      setAlert("suspended");
      setIsLoading(false);
      return;
    }
    if (data.emailOrCode === "pending@test.com") {
      setAlert("pending");
      setIsLoading(false);
      return;
    }
    if (data.password === "wrongpassword") {
      setAlert("invalid");
      setIsLoading(false);
      return;
    }

    let demoRole: "admin" | "evu-bidding" | "wtu-inspector" | "evu-publishing" | null = null;
    const email = data.emailOrCode.toLowerCase();
    if (email === "admin@test.com" || email === "admin@morail.de") demoRole = "admin";
    else if (email.includes("flixtrain") || email === "flx") demoRole = "evu-bidding";
    else if (email.includes("tuev") || email.includes("wtu") || email.includes("inspektor")) demoRole = "wtu-inspector";
    else if (email.includes("db") || email.includes("bahn") || email.includes("dispatch")) demoRole = "evu-publishing";
    if (!demoRole || data.password !== "password123") {
      setAlert("invalid");
      setIsLoading(false);
      return;
    }

    // UI-only: keep the selected demo identity pending until the OTP UI is completed.
    // eslint-disable-next-line react-hooks/immutability
    document.cookie = `demo-pending-role=${demoRole};path=/;max-age=300`;
    // eslint-disable-next-line react-hooks/immutability
    document.cookie = `demo-remember=${data.rememberSession ? "true" : "false"};path=/;max-age=300`;

    // Success — proceed to 2FA
    router.push("/login/two-factor");
  };

  return (
    <div className="w-full max-w-md">
      {/* Language Selector */}
      <div className="flex justify-end mb-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="text-muted-foreground gap-1.5">
              <Globe className="h-4 w-4" />
              {locale === "en" ? "EN" : "DE"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setLocale("en")}>
              <span className="mr-2">🇬🇧</span> {tr("language.english")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLocale("de")}>
              <span className="mr-2">🇩🇪</span> {tr("language.german")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Card className="border-border/50">
        <CardHeader className="text-center pb-2">
          {/* Platform Logo */}
          <div className="flex justify-center mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary">
              <Train className="h-7 w-7 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            RAILWAY<span className="text-primary">RESCUE</span>
          </h1>
          <p className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest mt-1">
            {tr("platform.subtitle")}
          </p>
          <p className="text-sm text-muted-foreground mt-3">
            {tr("auth.login.subtitle")}
          </p>
        </CardHeader>

        <CardContent className="pt-4">
          {/* Alert States */}
          {alert === "pending" && (
            <div className="mb-4 flex items-start gap-2 rounded-md border border-warning/30 bg-warning/10 px-3 py-2.5">
              <Clock className="h-4 w-4 text-warning mt-0.5 shrink-0" />
              <p className="text-sm text-warning">
                {tr("auth.login.pending")}
              </p>
            </div>
          )}
          {alert === "invalid" && (
            <div className="mb-4 flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2.5">
              <AlertCircle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
              <p className="text-sm text-destructive">
                {tr("auth.login.invalid")}
              </p>
            </div>
          )}
          {alert === "suspended" && (
            <div className="mb-4 flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2.5">
              <Ban className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
              <p className="text-sm text-destructive">
                {tr("auth.login.suspended")}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email / EVU Code */}
            <div className="space-y-2">
              <Label htmlFor="emailOrCode">
                {tr("auth.login.email")}
              </Label>
              <Input
                id="emailOrCode"
                type="text"
                placeholder="dispatch@company.de or EVU-CODE"
                autoComplete="username"
                {...register("emailOrCode")}
                aria-invalid={!!errors.emailOrCode}
              />
              {errors.emailOrCode && (
                <p className="text-xs text-destructive">{errors.emailOrCode.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">
                {tr("auth.login.password")}
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="pr-10"
                  {...register("password")}
                  aria-invalid={!!errors.password}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? tr("auth.login.hidePassword") : tr("auth.login.showPassword")}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            {/* Remember Session */}
            <div className="flex items-center gap-2">
              <input
                id="rememberSession"
                type="checkbox"
                className="h-4 w-4 rounded border-border bg-input text-primary focus:ring-primary"
                {...register("rememberSession")}
              />
              <Label htmlFor="rememberSession" className="text-sm text-muted-foreground font-normal cursor-pointer">
                {tr("auth.login.remember")}
              </Label>
            </div>

            {/* Submit */}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  {tr("auth.login.signingIn")}
                </span>
              ) : (
                tr("auth.login.submit")
              )}
            </Button>
          </form>

          {/* Demo Accounts Section */}
          <div className="mt-6 pt-4 border-t border-border/30">
            <p className="text-xs text-muted-foreground text-center mb-3 font-medium">
              {tr("auth.login.demo")}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {demoAccounts.map((account) => (
                <Button
                  key={account.email}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fillDemoForm(account.email, account.password)}
                  className="text-xs h-auto py-2"
                >
                  {account.label}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-2 text-center">
          <Link href="/register" className="text-sm text-primary hover:underline">
            {tr("auth.login.register")}
          </Link>
          <Link href="/forgot-password" className="text-sm text-muted-foreground hover:text-foreground">
            {tr("auth.login.forgot")}
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
