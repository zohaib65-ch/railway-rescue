import { Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface LoadingStateProps {
  message?: string;
  variant?: "spinner" | "skeleton";
  className?: string;
}

export function LoadingState({ message = "Loading...", variant = "skeleton", className }: LoadingStateProps) {
  if (variant === "spinner") {
    return (
      <div className={`flex flex-col items-center justify-center py-12 ${className ?? ""}`}>
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="mt-3 text-sm text-muted-foreground">{message}</p>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className ?? ""}`}>
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
      <div className="space-y-3 pt-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    </div>
  );
}
