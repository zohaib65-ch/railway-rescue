"use client";

import { useMemo } from "react";
import { type TrainRequest } from "@/lib/data/trains";
import { Role } from "@/lib/auth/types";
import { DataTable } from "@/components/ui/data-table";
import { getTrainsColumns } from "@/components/columns/trains-columns";

interface TrainsTableProps {
  trains: TrainRequest[];
  userRole?: Role;
  formatDateTime?: (isoString?: string) => string;
}

export function TrainsTable({ trains, userRole, formatDateTime }: TrainsTableProps) {
  const columns = useMemo(
    () => getTrainsColumns({ userRole, formatDateTime }),
    [userRole, formatDateTime]
  );

  return (
    <DataTable
      data={trains}
      columns={columns}
      pageSize={6}
      pageSizeOptions={[6, 12, 24, 50]}
      emptyMessage="No train requests found matching your filter criteria."
      minWidth="min-w-[820px]"
    />
  );
}
