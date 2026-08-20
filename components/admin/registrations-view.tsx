"use client";

import { useState } from "react";
import {
  UserCheck,
  UserX,
  FileText,
  Building2,
  Wrench,
  Eye,
  Download,
  Calendar,
  Mail,
  User,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { RegistrationStatus } from "@/lib/constants/status";
import { RegistrationsTable, type RegistrationItem } from "@/components/admin/registrations-table";

const MOCK_REGISTRATIONS: RegistrationItem[] = [
  {
    id: "REG-001",
    companyName: "Northrail GmbH",
    accountType: "EVU",
    taxId: "HRB 12345",
    evuCode: "NR",
    contactName: "Markus Braun",
    contactEmail: "braun@northrail.de",
    status: RegistrationStatus.PENDING,
    submittedAt: "2024-12-14T14:00:00",
    documents: ["safety_certificate.pdf", "operating_license.pdf"],
  },
  {
    id: "REG-002",
    companyName: "RailTech Inspections",
    accountType: "WTU",
    taxId: "HRB 67890",
    contactName: "Sabine Richter",
    contactEmail: "richter@railtech.de",
    status: RegistrationStatus.PENDING,
    submittedAt: "2024-12-14T16:30:00",
    documents: ["wtu_certification_level4.pdf"],
  },
  {
    id: "REG-003",
    companyName: "EuroRail Express",
    accountType: "EVU",
    taxId: "HRB 11223",
    evuCode: "ERE",
    contactName: "Jan Hoffmann",
    contactEmail: "hoffmann@eurorail.de",
    status: RegistrationStatus.APPROVED,
    submittedAt: "2024-12-13T09:00:00",
    documents: ["safety_certificate.pdf"],
  },
  {
    id: "REG-004",
    companyName: "TrackSafe Inspect GmbH",
    accountType: "WTU",
    taxId: "HRB 44556",
    contactName: "Lisa Müller",
    contactEmail: "mueller@tracksafe.de",
    status: RegistrationStatus.REJECTED,
    submittedAt: "2024-12-12T11:00:00",
    documents: ["inspection_cert.pdf"],
  },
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
    const blob = new Blob(
      [`Registration document\n\nApplicant: ${company}\nDocument: ${file}\nStatus: supplied for verification`],
      { type: "text/plain" }
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.replace(/\.pdf$/i, ".txt");
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4 sm:space-y-6 bg-[#edf1f5] p-3.5 sm:p-5 lg:p-6 min-h-screen">
      {/* Top Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title="Registration Verification"
          description={`${pendingCount} pending registration${pendingCount !== 1 ? "s" : ""} awaiting administrative approval`}
        />

        {pendingCount > 0 && (
          <div className="flex items-center gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs font-semibold text-amber-800 w-fit">
            <Clock className="h-4 w-4 text-amber-600" />
            <span>{pendingCount} Pending Review</span>
          </div>
        )}
      </div>

      {/* ──────── DESKTOP TABLE VIEW ──────── */}
      <div className="hidden md:block">
        <RegistrationsTable
          registrations={registrations}
          onApprove={(id) => setApproveDialog(id)}
          onReject={(id) => setRejectDialog(id)}
          onPreviewDocument={(company, file) => setDocumentPreview({ company, file })}
          onDownloadDocument={(company, file) => downloadDocument(company, file)}
        />
      </div>

      {/* ──────── MOBILE CARDS VIEW ──────── */}
      <div className="md:hidden space-y-3.5">
        {registrations.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
            <EmptyState
              icon={UserCheck}
              title="No registrations"
              description="No pending registrations found."
            />
          </div>
        ) : (
          registrations.map((reg) => (
            <Card
              key={reg.id}
              className="border-slate-200 bg-white shadow-2xs rounded-xl overflow-hidden"
            >
              <CardContent className="p-4 space-y-3">
                {/* Header: Company Name, Type Badge & Status */}
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-slate-950">{reg.companyName}</p>
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10.5px] font-bold border ${
                          reg.accountType === "EVU"
                            ? "bg-blue-50 text-[#2b79ff] border-blue-200"
                            : "bg-purple-50 text-purple-700 border-purple-200"
                        }`}
                      >
                        {reg.accountType === "EVU" ? (
                          <Building2 className="h-3 w-3" />
                        ) : (
                          <Wrench className="h-3 w-3" />
                        )}
                        {reg.accountType}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                      {reg.taxId}
                      {reg.evuCode && (
                        <span className="ml-1.5 font-bold text-slate-700 bg-slate-100 px-1 rounded border border-slate-200">
                          {reg.evuCode}
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <StatusBadge status={reg.status} />
                  </div>
                </div>

                {/* Primary Contact & Submitted Date Details */}
                <div className="grid grid-cols-1 gap-1.5 rounded-lg border border-slate-100 bg-slate-50/70 p-2.5 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <User className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span className="font-semibold">{reg.contactName}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-600 font-mono text-[11px]">
                    <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <a href={`mailto:${reg.contactEmail}`} className="truncate hover:underline text-[#2b79ff]">
                      {reg.contactEmail}
                    </a>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-500 text-[10.5px] pt-1 border-t border-slate-200/60 mt-1 font-mono">
                    <Calendar className="h-3 w-3 text-slate-400 shrink-0" />
                    <span>
                      Submitted:{" "}
                      {new Date(reg.submittedAt).toLocaleDateString("de-DE", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>

                {/* Verification Documents List */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    Verification Documents ({reg.documents.length})
                  </span>
                  <div className="space-y-1.5">
                    {reg.documents.map((file) => (
                      <div
                        key={file}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs"
                      >
                        <span className="flex min-w-0 items-center gap-1.5 text-slate-800">
                          <FileText className="h-4 w-4 text-blue-600 shrink-0" />
                          <span className="truncate font-medium text-[11.5px]">{file}</span>
                        </span>

                        <div className="flex items-center gap-1 shrink-0">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-7 w-7 text-slate-600 hover:bg-slate-200"
                            aria-label={`Preview ${file}`}
                            onClick={() => setDocumentPreview({ company: reg.companyName, file })}
                            title="Preview Document"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-7 w-7 text-slate-600 hover:bg-slate-200"
                            aria-label={`Download ${file}`}
                            onClick={() => downloadDocument(reg.companyName, file)}
                            title="Download Document"
                          >
                            <Download className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons for Mobile */}
                {reg.status === RegistrationStatus.PENDING ? (
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                    <Button
                      size="sm"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs h-9 shadow-2xs cursor-pointer"
                      onClick={() => setApproveDialog(reg.id)}
                    >
                      <UserCheck className="h-4 w-4 mr-1.5" /> Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-rose-200 text-rose-700 hover:bg-rose-50 font-semibold text-xs h-9 shadow-2xs cursor-pointer"
                      onClick={() => setRejectDialog(reg.id)}
                    >
                      <UserX className="h-4 w-4 mr-1.5" /> Reject
                    </Button>
                  </div>
                ) : reg.status === RegistrationStatus.APPROVED ? (
                  <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50/50 p-2 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>Approved & Activated on Platform</span>
                  </div>
                ) : (
                  <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-rose-700 bg-rose-50/50 p-2 rounded-lg">
                    <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                    <span>Registration Rejected</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* ──────── MODAL: Approve Dialog ──────── */}
      <Dialog open={!!approveDialog} onOpenChange={() => setApproveDialog(null)}>
        <DialogContent className="w-[calc(100vw-2rem)] max-w-md p-5 bg-white border-slate-200 shadow-2xl rounded-2xl">
          <DialogHeader className="pb-2 border-b border-slate-100">
            <DialogTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-emerald-600" />
              Approve Organization Registration
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-600 mt-1">
              Are you sure you want to approve <strong>{regToApprove?.companyName}</strong>? This will immediately grant their dispatchers full access to the Railway Rescue Platform.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="gap-2 sm:gap-0 pt-3 border-t border-slate-100">
            <Button variant="outline" size="sm" onClick={() => setApproveDialog(null)} className="text-xs border-slate-300">
              Cancel
            </Button>
            <Button
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs"
              onClick={() => approveDialog && handleApprove(approveDialog)}
            >
              <UserCheck className="h-4 w-4 mr-1.5" /> Confirm & Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ──────── MODAL: Reject Dialog ──────── */}
      <Dialog open={!!rejectDialog} onOpenChange={() => setRejectDialog(null)}>
        <DialogContent className="w-[calc(100vw-2rem)] max-w-md p-5 bg-white border-slate-200 shadow-2xl rounded-2xl">
          <DialogHeader className="pb-2 border-b border-slate-100">
            <DialogTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <UserX className="h-5 w-5 text-rose-600" />
              Reject Registration Request
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-600 mt-1">
              Are you sure you want to reject the registration for <strong>{regToReject?.companyName}</strong>? The applicant will be notified via email with rejection details.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="gap-2 sm:gap-0 pt-3 border-t border-slate-100">
            <Button variant="outline" size="sm" onClick={() => setRejectDialog(null)} className="text-xs border-slate-300">
              Cancel
            </Button>
            <Button
              size="sm"
              className="bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs"
              onClick={() => rejectDialog && handleReject(rejectDialog)}
            >
              <UserX className="h-4 w-4 mr-1.5" /> Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ──────── MODAL: Document Preview ──────── */}
      <Dialog open={!!documentPreview} onOpenChange={() => setDocumentPreview(null)}>
        <DialogContent className="w-[calc(100vw-2rem)] max-w-2xl p-5 bg-white border-slate-200 shadow-2xl rounded-2xl">
          <DialogHeader className="pb-2 border-b border-slate-100">
            <DialogTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileText className="h-5 w-5 text-[#2b79ff]" />
              Document Verification Review
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500 font-mono mt-0.5">
              {documentPreview?.company} · {documentPreview?.file}
            </DialogDescription>
          </DialogHeader>

          <div className="min-h-64 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-6 flex items-center justify-center">
            <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#2b79ff] border border-blue-200">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{documentPreview?.file}</p>
                  <p className="text-[11px] text-slate-500">Official Railway Document • PDF Format</p>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-slate-600">
                <div className="h-3 w-4/5 rounded bg-slate-100 animate-pulse" />
                <div className="h-3 w-full rounded bg-slate-100 animate-pulse" />
                <div className="h-3 w-2/3 rounded bg-slate-100 animate-pulse" />
                <p className="mt-4 text-[11px] text-slate-400 italic">
                  This secure document viewer is intended for administrator verification of safety certificates and operating licenses.
                </p>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0 pt-3 border-t border-slate-100">
            <Button variant="outline" size="sm" onClick={() => setDocumentPreview(null)} className="text-xs border-slate-300">
              Close Preview
            </Button>
            {documentPreview && (
              <Button
                size="sm"
                className="bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold text-xs"
                onClick={() => downloadDocument(documentPreview.company, documentPreview.file)}
              >
                <Download className="mr-1.5 h-4 w-4" /> Download Original Document
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
