"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function TwoFactorPage() {
  const router = useRouter();
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const setInputRef = useCallback((index: number) => (el: HTMLInputElement | null) => {
    inputRefs.current[index] = el;
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    setError(null);

    // Auto-advance to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all 6 digits entered
    if (value && index === 5 && newCode.every((d) => d)) {
      handleVerify(newCode.join(""));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pastedData.length === 0) return;

    const newCode = [...code];
    for (let i = 0; i < pastedData.length && i < 6; i++) {
      newCode[i] = pastedData[i];
    }
    setCode(newCode);

    // Focus the next empty input or the last one
    const nextEmptyIndex = newCode.findIndex((d) => !d);
    const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
    inputRefs.current[focusIndex]?.focus();

    // Auto-submit if all filled
    if (newCode.every((d) => d)) {
      handleVerify(newCode.join(""));
    }
  };

  const handleVerify = async (codeString: string) => {
    setIsLoading(true);
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 700));
    const getCookie = (name: string) => document.cookie.split("; ").find((item) => item.startsWith(`${name}=`))?.split("=")[1];
    const pendingRole = getCookie("demo-pending-role");
    if (codeString === "000000" || !pendingRole) {
      setError(pendingRole ? "Invalid verification code. Please try again." : "Your login session has expired. Please sign in again.");
      setIsLoading(false);
      setCode(Array(6).fill(""));
      inputRefs.current[0]?.focus();
      return;
    }

    const remember = getCookie("demo-remember") === "true";
    const maxAge = remember ? 28800 : 3600;
    // eslint-disable-next-line react-hooks/immutability
    document.cookie = `demo-session=active;path=/;max-age=${maxAge}`;
    // eslint-disable-next-line react-hooks/immutability
    document.cookie = `demo-role=${pendingRole};path=/;max-age=${maxAge}`;
    // eslint-disable-next-line react-hooks/immutability
    document.cookie = "demo-pending-role=;path=/;max-age=0";
    // eslint-disable-next-line react-hooks/immutability
    document.cookie = "demo-remember=;path=/;max-age=0";

    // Success — redirect to dashboard
    router.push("/app/dashboard");
  };

  return (
    <div className="w-full max-w-md">
      <Card className="border-border/50">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary">
              <ShieldCheck className="h-7 w-7 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-xl font-bold tracking-tight">Two-Factor Authentication</h1>
          <p className="text-sm text-muted-foreground mt-2">
            Enter the 6-digit code from your authenticator app
          </p>
        </CardHeader>

        <CardContent className="pt-4">
          {error && (
            <div className="mb-4 flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2.5">
              <AlertCircle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {/* OTP Input */}
          <div className="flex justify-center gap-2 sm:gap-3 mb-6" onPaste={handlePaste}>
            {code.map((digit, index) => (
              <input
                key={index}
                ref={setInputRef(index)}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                disabled={isLoading}
                className="h-14 w-11 sm:w-12 rounded-lg border border-border bg-input text-center text-xl font-mono font-bold text-foreground focus:border-primary focus:ring-2 focus:ring-ring focus:outline-none disabled:opacity-50 transition-colors"
                aria-label={`Digit ${index + 1}`}
              />
            ))}
          </div>

          {/* Verify Button */}
          <Button
            className="w-full"
            disabled={isLoading || code.some((d) => !d)}
            onClick={() => handleVerify(code.join(""))}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Verifying...
              </span>
            ) : (
              "Verify Code"
            )}
          </Button>

          <p className="text-xs text-muted-foreground text-center mt-4">
            Didn&apos;t receive a code? Check your authenticator app or contact your administrator.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
