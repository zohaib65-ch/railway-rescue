import { LoadingState } from "@/components/feedback/loading-state";

export default function JobLoading() {
  return <div className="flex min-h-96 items-center justify-center"><LoadingState variant="spinner" message="Loading job details…" /></div>;
}
