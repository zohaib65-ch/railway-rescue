import { notFound } from "next/navigation";
import { JOBS, CareersPage } from "@/components/corporate/careers-page";

export default async function JobDetailPage({ params }: { params: Promise<{ jobId: string }> }) {
  const { jobId } = await params;
  if (!JOBS.some((job) => job.id === jobId)) notFound();
  return <CareersPage initialJobId={jobId} />;
}
