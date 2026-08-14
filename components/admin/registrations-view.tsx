"use client";

import { useState } from "react";
import { UserCheck, UserX, FileText, Building2, Wrench, Eye, Download } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/status/status-badge";
import { EmptyState } from "@/components/feedback/empty-state";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { RegistrationStatus } from "@/lib/constants/status";

interface Registration {
  id: string;
  companyName: string;
  accountType: "EVU" | "WTU";
  taxId: string;
  evuCode?: string;
  contactName: string;
  contactEmail: string;
  status: RegistrationStatus;
  submittedAt: string;
  documents: string[];
}

const MOCK_REGISTRATIONS: Registration[] = [
  { id: "REG-001", companyName: "Northrail GmbH", accountType: "EVU", taxId: "HRB 12345", evuCode: "NR", contactName: "Markus Braun", contactEmail: "braun@northrail.de", status: RegistrationStatus.PENDING, submittedAt: "2024-12-14T14:00:00", documents: ["safety_certificate.pdf", "operating_license.pdf"] },
  { id: "REG-002", companyName: "RailTech Inspections", accountType: "WTU", taxId: "HRB 67890", contactName: "Sabine Richter", contactEmail: "richter@railtech.de", status: RegistrationStatus.PENDING, submittedAt: "2024-12-14T16:30:00", documents: ["wtu_certification_level4.pdf"] },
  { id: "REG-003", companyName: "EuroRail Express", accountType: "EVU", taxId: "HRB 11223", evuCode: "ERE", contactName: "Jan Hoffmann", contactEmail: "hoffmann@eurorail.de", status: RegistrationStatus.APPROVED, submittedAt: "2024-12-13T09:00:00", documents: ["safety_certificate.pdf"] },
  { id: "REG-004", companyName: "TrackSafe Inspect GmbH", accountType: "WTU", taxId: "HRB 44556", contactName: "Lisa Müller", contactEmail: "mueller@tracksafe.de", status: RegistrationStatus.REJECTED, submittedAt: "2024-12-12T11:00:00", documents: ["inspection_cert.pdf"] },
];

export function RegistrationsView() {
  const [approveDialog, setApproveDialog] = useState<string | null>(null);
  const [rejectDialog, setRejectDialog] = useState<string | null>(null);
  const [registrations, setRegistrations] = useState(MOCK_REGISTRATIONS);
  const [documentPreview, setDocumentPreview] = useState<{ company: string; file: string } | null>(null);

  const pendingCount = registrations.filter((r) => r.status === RegistrationStatus.PENDING).length;

  const handleApprove = (id: string) => {
    setRegistrations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: RegistrationStatus.APPROVED } : r))
    );
    setApproveDialog(null);
  };

  const handleReject = (id: string) => {
    setRegistrations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: RegistrationStatus.REJECTED } : r))
    );
    setRejectDialog(null);
  };

  const regToApprove = registrations.find((r) => r.id === approveDialog);
  const regToReject = registrations.find((r) => r.id === rejectDialog);

  const downloadDocument = (company: string, file: string) => {
    const blob = new Blob([`Registration document\n\nApplicant: ${company}\nDocument: ${file}\nStatus: supplied for verification`], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.replace(/\.pdf$/i, ".txt");
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Registration Verification"
        description={`${pendingCount} pending registration${pendingCount !== 1 ? "s" : ""} awaiting review`}
      />

      {/* Desktop Table */}
      <Card className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Applicant</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Documents</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {registrations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7}>
                  <EmptyState icon={UserCheck} title="No registrations" description="No pending registrations." />
                </TableCell>
              </TableRow>
            ) : (
              registrations.map((reg) => (
                <TableRow key={reg.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{reg.companyName}</p>
                      <p className="text-xs text-muted-foreground">{reg.taxId}{reg.evuCode ? ` • ${reg.evuCode}` : ""}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="gap-1">
                      {reg.accountType === "EVU" ? <Building2 className="h-3 w-3" /> : <Wrench className="h-3 w-3" />}
                      {reg.accountType}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm">{reg.contactName}</p>
                    <p className="text-xs text-muted-foreground">{reg.contactEmail}</p>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1.5">
                      {reg.documents.map((file) => <div key={file} className="flex items-center gap-1 text-xs"><FileText className="h-3 w-3 text-muted-foreground" /><span className="max-w-28 truncate" title={file}>{file}</span><Button size="icon" variant="ghost" className="h-6 w-6" aria-label={`Preview ${file}`} onClick={() => setDocumentPreview({ company: reg.companyName, file })}><Eye className="h-3.5 w-3.5" /></Button><Button size="icon" variant="ghost" className="h-6 w-6" aria-label={`Download ${file}`} onClick={() => downloadDocument(reg.companyName, file)}><Download className="h-3.5 w-3.5" /></Button></div>)}
                    </div>
                  </TableCell>
                  <TableCell><StatusBadge status={reg.status} /></TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(reg.submittedAt).toLocaleDateString("de-DE")}
                  </TableCell>
                  <TableCell className="text-right">
                    {reg.status === RegistrationStatus.PENDING && (
                      <div className="flex justify-end gap-1">
                        <Button size="sm" variant="ghost" className="h-8 text-success" onClick={() => setApproveDialog(reg.id)}>
                          <UserCheck className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-8 text-destructive" onClick={() => setRejectDialog(reg.id)}>
                          <UserX className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {registrations.map((reg) => (
          <Card key={reg.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-medium">{reg.companyName}</p>
                  <p className="text-xs text-muted-foreground">{reg.contactEmail}</p>
                </div>
                <StatusBadge status={reg.status} />
              </div>
              <div className="mb-3 space-y-1.5 border-y py-3">{reg.documents.map((file) => <div key={file} className="flex items-center justify-between gap-2 text-xs"><span className="flex min-w-0 items-center gap-1.5"><FileText className="h-3.5 w-3.5 shrink-0" /><span className="truncate">{file}</span></span><span className="flex shrink-0"><Button size="icon" variant="ghost" className="h-7 w-7" aria-label={`Preview ${file}`} onClick={() => setDocumentPreview({ company: reg.companyName, file })}><Eye className="h-3.5 w-3.5" /></Button><Button size="icon" variant="ghost" className="h-7 w-7" aria-label={`Download ${file}`} onClick={() => downloadDocument(reg.companyName, file)}><Download className="h-3.5 w-3.5" /></Button></span></div>)}</div>
              {reg.status === RegistrationStatus.PENDING && (
                <div className="flex gap-2 mt-3">
                  <Button size="sm" className="flex-1" variant="outline" onClick={() => setApproveDialog(reg.id)}>
                    <UserCheck className="h-4 w-4 mr-1" /> Approve
                  </Button>
                  <Button size="sm" className="flex-1" variant="outline" onClick={() => setRejectDialog(reg.id)}>
                    <UserX className="h-4 w-4 mr-1" /> Reject
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Approve Dialog */}
      <Dialog open={!!approveDialog} onOpenChange={() => setApproveDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve Registration</DialogTitle>
            <DialogDescription>
              Are you sure you want to approve <strong>{regToApprove?.companyName}</strong>? This will grant them platform access.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setApproveDialog(null)}>Cancel</Button>
            <Button variant="default" onClick={() => approveDialog && handleApprove(approveDialog)}>
              <UserCheck className="h-4 w-4 mr-1" /> Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!documentPreview} onOpenChange={() => setDocumentPreview(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader><DialogTitle>Document review</DialogTitle><DialogDescription>{documentPreview?.company} · {documentPreview?.file}</DialogDescription></DialogHeader>
          <div className="min-h-72 rounded-lg border bg-muted/40 p-6">
            <div className="mx-auto max-w-md rounded-md border bg-card p-6 shadow-sm"><div className="mb-8 flex items-center gap-2 border-b pb-4"><FileText className="h-7 w-7 text-primary" /><div><p className="font-semibold">Verification document</p><p className="text-xs text-muted-foreground">PDF preview</p></div></div><div className="space-y-3 text-sm"><p className="h-3 w-3/4 rounded bg-muted" /><p className="h-3 w-full rounded bg-muted" /><p className="h-3 w-5/6 rounded bg-muted" /><p className="mt-8 text-xs text-muted-foreground">This secure preview is for registration verification only.</p></div></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setDocumentPreview(null)}>Close</Button>{documentPreview && <Button onClick={() => downloadDocument(documentPreview.company, documentPreview.file)}><Download className="mr-1 h-4 w-4" /> Download</Button>}</DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={!!rejectDialog} onOpenChange={() => setRejectDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Registration</DialogTitle>
            <DialogDescription>
              Are you sure you want to reject <strong>{regToReject?.companyName}</strong>? The applicant will be notified.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setRejectDialog(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => rejectDialog && handleReject(rejectDialog)}>
              <UserX className="h-4 w-4 mr-1" /> Reject
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
