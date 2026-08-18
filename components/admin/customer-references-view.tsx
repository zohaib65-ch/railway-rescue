"use client";

import { useState } from "react";
import { Search, Lock, Eye, Shield, History, FileCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface CustomerReference {
  trainRequestId: string;
  trainNumber: string;
  reference: string;
  publisherCompany: string;
  assignedTo: string | null;
  createdAt: string;
}

const MOCK_REFERENCES: CustomerReference[] = [
  { trainRequestId: "TR-001", trainNumber: "DGS 49345", reference: "REF-DBC-2024-AM-8411", publisherCompany: "DB Cargo AG", assignedTo: null, createdAt: "2024-12-15T08:15:00" },
  { trainRequestId: "TR-002", trainNumber: "KT 42175", reference: "REF-TXL-2024-K-3302", publisherCompany: "TX Logistik AG", assignedTo: "Captrain Deutschland", createdAt: "2024-12-15T09:30:00" },
  { trainRequestId: "TR-003", trainNumber: "GA 62849", reference: "REF-CAP-2024-DU-9104", publisherCompany: "Captrain Deutschland GmbH", assignedTo: "Railpool GmbH", createdAt: "2024-12-15T06:00:00" },
];

export function CustomerReferencesView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [revealedRefs, setRevealedRefs] = useState<Set<string>>(new Set());
  const [accessRequest, setAccessRequest] = useState<CustomerReference | null>(null);
  const [accessReason, setAccessReason] = useState("");
  const [auditTrail, setAuditTrail] = useState<string[]>([]);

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
  const requestReveal = (reference: CustomerReference) => {
    if (revealedRefs.has(reference.trainRequestId)) toggleReveal(reference.trainRequestId);
    else { setAccessRequest(reference); setAccessReason(""); }
  };
  const confirmReveal = () => {
    if (!accessRequest || accessReason.trim().length < 8) return;
    toggleReveal(accessRequest.trainRequestId);
    setAuditTrail((trail) => [`${new Date().toLocaleString("de-DE")} — ${accessRequest.trainRequestId} accessed: ${accessReason.trim()}`, ...trail]);
    setAccessRequest(null);
  };

  return (
    <div className="space-y-6 p-6">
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

      {auditTrail.length > 0 && <Card><CardContent className="p-4"><div className="mb-3 flex items-center gap-2"><History className="h-4 w-4 text-primary" /><p className="text-sm font-semibold">Access session audit trail</p></div><div className="space-y-2">{auditTrail.map((entry) => <p key={entry} className="rounded bg-muted px-3 py-2 font-mono text-xs text-muted-foreground">{entry}</p>)}</div></CardContent></Card>}

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by train number or company..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      </div>

      {/* Desktop table */}
      <Card className="hidden md:block">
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
                  <Button size="sm" variant="ghost" className="text-warning" onClick={() => requestReveal(ref)}>
                    <Eye className="h-4 w-4 mr-1" />
                    {revealedRefs.has(ref.trainRequestId) ? "Hide" : "Reveal"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {filtered.map((ref) => (
          <Card key={ref.trainRequestId}>
            <CardContent className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">{ref.trainNumber}</p>
                  <p className="text-xs text-muted-foreground">{ref.trainRequestId}</p>
                </div>
                <Button size="sm" variant="ghost" className="text-warning" onClick={() => requestReveal(ref)}>
                  <Eye className="h-4 w-4 mr-1" />
                  {revealedRefs.has(ref.trainRequestId) ? "Hide" : "Reveal"}
                </Button>
              </div>
              <div className="text-xs text-muted-foreground">
                <p>Publisher: {ref.publisherCompany}</p>
                <p>Assigned To: {ref.assignedTo || "-"}</p>
              </div>
              <div>
                {revealedRefs.has(ref.trainRequestId) ? (
                  <code className="rounded bg-warning/10 px-2 py-1 font-mono text-xs text-warning">{ref.reference}</code>
                ) : (
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Lock className="h-3 w-3" /> ••••••••••
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!accessRequest} onOpenChange={() => setAccessRequest(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle className="flex items-center gap-2"><FileCheck className="h-5 w-5 text-warning" /> Record compliance access</DialogTitle><DialogDescription>Provide the audit purpose before revealing the customer reference for {accessRequest?.trainNumber}. This action is recorded.</DialogDescription></DialogHeader>
          <div className="space-y-2"><label htmlFor="accessReason" className="text-sm font-medium">Audit purpose *</label><Textarea id="accessReason" value={accessReason} onChange={(event) => setAccessReason(event.target.value)} placeholder="e.g. Incident review case INC-2481" /><p className="text-xs text-muted-foreground">At least 8 characters are required.</p></div>
          <DialogFooter><Button variant="outline" onClick={() => setAccessRequest(null)}>Cancel</Button><Button disabled={accessReason.trim().length < 8} onClick={confirmReveal}><Eye className="mr-1 h-4 w-4" /> Record & reveal</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
