"use client";

import { useState } from "react";
import { Search, Archive } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TrainRequestStatus } from "@/lib/constants/status";

interface ArchivedRequest {
  id: string;
  trainNumber: string;
  stationName: string;
  status: TrainRequestStatus;
  publisherCompany: string;
  assignedCompany?: string;
  publishedAt: string;
  resolvedAt: string;
  finalPrice?: number;
}

const MOCK_ARCHIVE: ArchivedRequest[] = [
  { id: "TR-A001", trainNumber: "IC 2044", stationName: "Hannover Hbf", status: TrainRequestStatus.COMPLETED, publisherCompany: "Deutsche Bahn AG", assignedCompany: "FlixTrain GmbH", publishedAt: "2024-12-10T06:00:00", resolvedAt: "2024-12-10T12:00:00", finalPrice: 3900 },
  { id: "TR-A002", trainNumber: "RE 1180", stationName: "Leipzig Hbf", status: TrainRequestStatus.CANCELLED, publisherCompany: "Deutsche Bahn AG", publishedAt: "2024-12-09T14:00:00", resolvedAt: "2024-12-09T15:30:00" },
  { id: "TR-A003", trainNumber: "ICE 708", stationName: "Stuttgart Hbf", status: TrainRequestStatus.COMPLETED, publisherCompany: "FlixTrain GmbH", assignedCompany: "Northrail GmbH", publishedAt: "2024-12-08T08:00:00", resolvedAt: "2024-12-08T16:00:00", finalPrice: 5200 },
  { id: "TR-A004", trainNumber: "GZ 3301", stationName: "Dortmund Hbf", status: TrainRequestStatus.CANCELLED, publisherCompany: "Deutsche Bahn AG", publishedAt: "2024-12-07T10:00:00", resolvedAt: "2024-12-07T10:45:00" },
];

export function ArchiveView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<TrainRequestStatus | null>(null);

  const filtered = MOCK_ARCHIVE.filter((r) => {
    if (statusFilter && r.status !== statusFilter) return false;
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return r.trainNumber.toLowerCase().includes(q) || r.stationName.toLowerCase().includes(q) || r.publisherCompany.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6 p-6">
      <PageHeader title="Historical Archive" description="Completed and cancelled train requests" />

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search archive..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <div className="flex gap-1">
          <Button size="sm" variant={statusFilter === null ? "default" : "outline"} onClick={() => setStatusFilter(null)}>All</Button>
          <Button size="sm" variant={statusFilter === TrainRequestStatus.COMPLETED ? "default" : "outline"} onClick={() => setStatusFilter(TrainRequestStatus.COMPLETED)}>Completed</Button>
          <Button size="sm" variant={statusFilter === TrainRequestStatus.CANCELLED ? "default" : "outline"} onClick={() => setStatusFilter(TrainRequestStatus.CANCELLED)}>Cancelled</Button>
        </div>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Train</TableHead>
              <TableHead>Station</TableHead>
              <TableHead>Publisher</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Resolved</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7}>
                  <EmptyState icon={Archive} title="No archived requests" description="No archived requests found." />
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((req) => (
                <TableRow key={req.id}>
                  <TableCell className="font-mono text-xs">{req.id}</TableCell>
                  <TableCell className="font-medium">{req.trainNumber}</TableCell>
                  <TableCell>{req.stationName}</TableCell>
                  <TableCell className="text-sm">{req.publisherCompany}</TableCell>
                  <TableCell className="text-sm">{req.assignedCompany || <span className="text-muted-foreground">—</span>}</TableCell>
                  <TableCell><StatusBadge status={req.status} /></TableCell>
                  <TableCell className="text-sm text-muted-foreground">{new Date(req.resolvedAt).toLocaleDateString("de-DE")}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
