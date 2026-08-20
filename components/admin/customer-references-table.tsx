"use client";

import { useMemo } from "react";
import { DataTable } from "@/components/ui/data-table";
import {
  getCustomerReferencesColumns,
  type CustomerReferenceItem,
} from "@/components/columns/customer-references-columns";

interface CustomerReferencesTableProps {
  references: CustomerReferenceItem[];
  revealedRefs: Set<string>;
  copiedId: string | null;
  onRequestReveal: (item: CustomerReferenceItem) => void;
  onCopy: (text: string, id: string) => void;
}

export function CustomerReferencesTable({
  references,
  revealedRefs,
  copiedId,
  onRequestReveal,
  onCopy,
}: CustomerReferencesTableProps) {
  const columns = useMemo(
    () =>
      getCustomerReferencesColumns({
        revealedRefs,
        copiedId,
        onRequestReveal,
        onCopy,
      }),
    [revealedRefs, copiedId, onRequestReveal, onCopy]
  );

  return (
    <DataTable
      data={references}
      columns={columns}
      pageSize={5}
      pageSizeOptions={[5, 10, 20]}
      emptyMessage="No customer references found matching query."
      minWidth="min-w-[800px]"
    />
  );
}
