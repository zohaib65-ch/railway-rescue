"use client";

import { Building2, Wrench, FileText, Eye, Download, UserCheck, UserX, CheckCircle, XCircle } from "lucide-react";
import { type RegistrationItem } from "@/components/admin/registrations-table";
import { RegistrationStatus } from "@/lib/constants/status";
import { StatusBadge } from "@/components/status/status-badge";
import { Button } from "@/components/ui/button";
import { type ColumnDef } from "@/components/ui/data-table";

interface GetRegistrationsColumnsOptions {
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onPreviewDocument: (company: string, file: string) => void;
  onDownloadDocument: (company: string, file: string) => void;
}

export function getRegistrationsColumns({
  onApprove,
  onReject,
  onPreviewDocument,
  onDownloadDocument,
}: GetRegistrationsColumnsOptions): ColumnDef<RegistrationItem>[] {
  return [
    {
      id: "company",
      header: "Applicant Organization",
      cell: (reg) => (
        <div>
          <p className="font-bold text-slate-900 text-sm">{reg.companyName}</p>
          <p className="text-[11px] text-slate-500 font-mono mt-0.5">
            {reg.taxId}
            {reg.evuCode && (
              <span className="ml-1.5 px-1 py-0.2 rounded bg-slate-100 font-bold text-slate-700 border border-slate-200">
                {reg.evuCode}
              </span>
            )}
          </p>
        </div>
      ),
    },
    {
      id: "type",
      header: "Type",
      cell: (reg) => (
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border ${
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
      ),
    },
    {
      id: "contact",
      header: "Primary Contact",
      cell: (reg) => (
        <div>
          <p className="font-semibold text-slate-900">{reg.contactName}</p>
          <p className="text-[11px] text-slate-500 font-mono">{reg.contactEmail}</p>
        </div>
      ),
    },
    {
      id: "documents",
      header: "Verification Documents",
      cell: (reg) => (
        <div className="space-y-1.5 max-w-[200px]">
          {reg.documents.map((file) => (
            <div
              key={file}
              className="flex items-center justify-between gap-1.5 rounded-md border border-slate-200 bg-slate-50/80 px-2 py-1 text-[11px]"
            >
              <span className="flex min-w-0 items-center gap-1 text-slate-700">
                <FileText className="h-3 w-3 text-blue-600 shrink-0" />
                <span className="truncate max-w-[100px]" title={file}>
                  {file}
                </span>
              </span>
              <div className="flex items-center gap-0.5 shrink-0">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-5 w-5 text-slate-500 hover:text-slate-900"
                  aria-label={`Preview ${file}`}
                  onClick={() => onPreviewDocument(reg.companyName, file)}
                  title="Preview"
                >
                  <Eye className="h-3 w-3" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-5 w-5 text-slate-500 hover:text-slate-900"
                  aria-label={`Download ${file}`}
                  onClick={() => onDownloadDocument(reg.companyName, file)}
                  title="Download"
                >
                  <Download className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "status",
      header: "Status",
      cell: (reg) => <StatusBadge status={reg.status} />,
    },
    {
      id: "submittedAt",
      header: "Submitted",
      cell: (reg) => (
        <span className="font-mono text-[11px] text-slate-600">
          {new Date(reg.submittedAt).toLocaleDateString("de-DE", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          })}
        </span>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      headerClassName: "text-right",
      className: "text-right",
      cell: (reg) => {
        if (reg.status === RegistrationStatus.PENDING) {
          return (
            <div className="flex items-center justify-end gap-1.5">
              <Button
                size="sm"
                className="h-8 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-2.5 shadow-2xs cursor-pointer"
                onClick={() => onApprove(reg.id)}
                title="Approve registration"
              >
                <UserCheck className="h-3.5 w-3.5 mr-1" /> Approve
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-8 border-rose-200 text-rose-700 hover:bg-rose-50 font-semibold text-xs px-2.5 cursor-pointer shadow-2xs"
                onClick={() => onReject(reg.id)}
                title="Reject registration"
              >
                <UserX className="h-3.5 w-3.5 mr-1" /> Reject
              </Button>
            </div>
          );
        }

        if (reg.status === RegistrationStatus.APPROVED) {
          return (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <CheckCircle className="h-3.5 w-3.5 text-emerald-600" /> Approved
            </span>
          );
        }

        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600">
            <XCircle className="h-3.5 w-3.5 text-rose-500" /> Rejected
          </span>
        );
      },
    },
  ];
}
