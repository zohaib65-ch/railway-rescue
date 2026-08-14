"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/feedback/error-state";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {}, []);
  return <div className="flex min-h-screen items-center justify-center p-4"><ErrorState title="Unable to load this view" description="Please try again. If the problem continues, contact your platform administrator." onRetry={reset} /></div>;
}
