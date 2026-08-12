import { LoadingState } from "@/components/feedback/loading-state";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <LoadingState variant="spinner" message="Loading Railway Rescue..." />
    </div>
  );
}
