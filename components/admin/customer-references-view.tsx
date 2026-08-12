"use client";

import { useState } from "react";
import { Search, Lock, Eye, Shield } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface CustomerReference {
  trainRequestId: string;
  trainNumber: string;
  reference: string;
  publisherCompany: string;
  assignedTo: string | null;
  createdAt: string;
}

const MOCK_REFERENCES: CustomerReference[] = [
  { trainRequestId: "TR-001", trainNumber: "ICE 1523", reference: "REF-DB-2024-HH-4821", publisherCompany: "Deutsche Bahn AG", assignedTo: null, createdAt: "2024-12-15T08:15:00" },
  { trainRequestId: "TR-002", trainNumber: "RE 4412", reference: "REF-DB-2024-K-1102", publisherCompany: "Deutsche Bahn AG", assignedTo: "FlixTrain GmbH", createdAt: "2024-12-15T09:30:00" },
  { trainRequestId: "TR-003", trainNumber: "FLX 3290", reference: "REF-FLX-2024-B-0091", publisherCompany: "FlixTrain GmbH", assignedTo: "Northrail GmbH", createdAt: "2024-12-15T06:00:00" },
];

export function CustomerReferencesView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [revealedRefs, setRevealedRefs] = useState<Set<string>>(new Set());

  const filtered = MOCK_REFERENCES.filter((r) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      r.trainNumber.toLowerCase().includes(q) ||
      r.publisherCompany.toLowerCase().includes(q) ||
      r.trainRequestId.toLowerCase().includes(q)
    );
  });

  const toggleReveal = (id: string) => {
    setRevealedRefs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Customer Reference Compliance Audit" description="Restricted access — Admin only" />

      {/* Warning banner */}
      <Card className="border-warning/30 bg-warning/5">
        <CardContent className="p-4 flex items-start gap-3">
          <Shield className="h-5 w-5 text-warning mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-warning">Sensitive Data Access</p>
            <p className="text-xs text-muted-foreground mt-1">
              Customer references are permanently locked once published. Access to this data is restricted to administrators only and all access is recorded in the audit log.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by train number or company..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      </div>

      {/* Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Request ID</TableHead>
              <TableHead>Train</TableHead>
              <TableHead>Publisher</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Customer Reference</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((ref) => (
              <TableRow key={ref.trainRequestId}>
                <TableCell className="font-mono text-xs">{ref.trainRequestId}</TableCell>
                <TableCell className="font-medium">{ref.trainNumber}</TableCell>
                <TableCell className="text-sm">{ref.publisherCompany}</TableCell>
                <TableCell className="text-sm">{ref.assignedTo || <span className="text-muted-foreground">—</span>}</TableCell>
                <TableCell>
                  {revealedRefs.has(ref.trainRequestId) ? (
                    <code className="text-xs bg-warning/10 text-warning px-2 py-1 rounded font-mono">{ref.reference}</code>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Lock className="h-3 w-3" /> ••••••••••
                    </span>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant="ghost" className="text-warning" onClick={() => toggleReveal(ref.trainRequestId)}>
                    <Eye className="h-4 w-4 mr-1" />
                    {revealedRefs.has(ref.trainRequestId) ? "Hide" : "Reveal"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
