"use client";

import { useMemo } from "react";
import { RegistrationStatus } from "@/lib/constants/status";
import { DataTable } from "@/components/ui/data-table";
import { getRegistrationsColumns } from "@/components/columns/registrations-columns";

export interface RegistrationItem {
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

interface RegistrationsTableProps {
  registrations: RegistrationItem[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onPreviewDocument: (company: string, file: string) => void;
  onDownloadDocument: (company: string, file: string) => void;
}

export function RegistrationsTable({
  registrations,
  onApprove,
  onReject,
  onPreviewDocument,
  onDownloadDocument,
}: RegistrationsTableProps) {
  const columns = useMemo(
    () =>
      getRegistrationsColumns({
        onApprove,
        onReject,
        onPreviewDocument,
        onDownloadDocument,
      }),
    [onApprove, onReject, onPreviewDocument, onDownloadDocument]
  );

  return (
    <DataTable
      data={registrations}
      columns={columns}
      pageSize={5}
      pageSizeOptions={[5, 10, 20]}
      emptyMessage="No pending organization verification requests."
      minWidth="min-w-[840px]"
    />
  );
}
