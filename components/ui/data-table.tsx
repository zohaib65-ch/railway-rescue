"use client";

import { useState, useMemo, type ReactNode } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Inbox,
} from "lucide-react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface ColumnDef<T> {
  id?: string;
  header: ReactNode;
  headerClassName?: string;
  className?: string;
  cell: (row: T, index: number) => ReactNode;
}

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  pageSize?: number;
  pageSizeOptions?: number[];
  emptyMessage?: string;
  emptyState?: ReactNode;
  minWidth?: string;
  keyExtractor?: (row: T, index: number) => string | number;
  className?: string;
}

export function DataTable<T>({
  data,
  columns,
  pageSize = 5,
  pageSizeOptions = [5, 10, 20, 50],
  emptyMessage = "No records found.",
  emptyState,
  minWidth = "min-w-[760px]",
  keyExtractor,
  className = "",
}: DataTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(pageSize);

  // Total pages
  const totalPages = Math.max(1, Math.ceil(data.length / rowsPerPage));

  // Auto adjust page when data length changes
  const validPage = Math.min(currentPage, totalPages);
  if (validPage !== currentPage && validPage > 0) {
    setCurrentPage(validPage);
  }

  // Paginated items
  const paginatedData = useMemo(() => {
    const start = (validPage - 1) * rowsPerPage;
    return data.slice(start, start + rowsPerPage);
  }, [data, validPage, rowsPerPage]);

  const startRecord = data.length === 0 ? 0 : (validPage - 1) * rowsPerPage + 1;
  const endRecord = Math.min(validPage * rowsPerPage, data.length);

  return (
    <div className={`rounded-xl border border-slate-200 bg-white shadow-2xs overflow-hidden flex flex-col justify-between ${className}`}>
      {/* Table Container with Horizontal Scroll */}
      <div className="overflow-x-auto">
        <Table className={minWidth}>
          <TableHeader>
            <TableRow className="bg-slate-50/80 hover:bg-slate-50/80 border-slate-200">
              {columns.map((col, idx) => (
                <TableHead
                  key={col.id || idx}
                  className={`h-10 text-[11px] font-bold uppercase tracking-wider text-slate-600 ${
                    col.headerClassName || ""
                  }`}
                >
                  {col.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-slate-100">
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-44 text-center text-slate-500"
                >
                  {emptyState || (
                    <div className="flex flex-col items-center justify-center gap-2 py-6">
                      <Inbox className="h-8 w-8 text-slate-300" />
                      <p className="text-sm font-medium text-slate-600">{emptyMessage}</p>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((row, rowIdx) => {
                const rowObj = typeof row === "object" && row !== null ? (row as Record<string, unknown>) : null;
                const idVal = rowObj?.id;
                const trainReqIdVal = rowObj?.trainRequestId;
                const key = keyExtractor
                  ? keyExtractor(row, rowIdx)
                  : typeof idVal === "string" || typeof idVal === "number"
                  ? idVal
                  : typeof trainReqIdVal === "string" || typeof trainReqIdVal === "number"
                  ? trainReqIdVal
                  : rowIdx;

                return (
                  <TableRow
                    key={key}
                    className="hover:bg-slate-50/80 transition-colors border-slate-100"
                  >
                    {columns.map((col, colIdx) => (
                      <TableCell
                        key={col.id || colIdx}
                        className={`p-3 text-xs ${col.className || ""}`}
                      >
                        {col.cell(row, rowIdx)}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* ──────── Pagination Toolbar ──────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/60 p-3 sm:px-4 text-xs">
        {/* Info & Rows per page */}
        <div className="flex flex-wrap items-center gap-3 text-slate-600">
          <span className="font-medium">
            Showing <strong className="text-slate-900">{startRecord}</strong> to{" "}
            <strong className="text-slate-900">{endRecord}</strong> of{" "}
            <strong className="text-slate-900">{data.length}</strong> results
          </span>

          <div className="flex items-center gap-1.5 pl-2 sm:border-l border-slate-200">
            <span className="text-[11px] text-slate-500 font-medium">Rows:</span>
            <Select
              value={String(rowsPerPage)}
              onValueChange={(val) => {
                setRowsPerPage(Number(val));
                setCurrentPage(1);
              }}
            >
              <SelectTrigger className="h-7 w-16 bg-white text-xs border-slate-200 shadow-2xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pageSizeOptions.map((opt) => (
                  <SelectItem key={opt} value={String(opt)} className="text-xs">
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Page Nav Controls */}
        <div className="flex items-center gap-1 self-end sm:self-auto">
          <span className="text-[11px] text-slate-500 mr-2 font-medium">
            Page <strong className="text-slate-800">{validPage}</strong> of{" "}
            <strong className="text-slate-800">{totalPages}</strong>
          </span>

          {/* First Page */}
          <Button
            size="icon"
            variant="outline"
            className="h-7 w-7 border-slate-200 bg-white hover:bg-slate-100 text-slate-700 shadow-2xs"
            disabled={validPage <= 1}
            onClick={() => setCurrentPage(1)}
            title="First Page"
          >
            <ChevronsLeft className="h-3.5 w-3.5" />
          </Button>

          {/* Prev Page */}
          <Button
            size="icon"
            variant="outline"
            className="h-7 w-7 border-slate-200 bg-white hover:bg-slate-100 text-slate-700 shadow-2xs"
            disabled={validPage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            title="Previous Page"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </Button>

          {/* Next Page */}
          <Button
            size="icon"
            variant="outline"
            className="h-7 w-7 border-slate-200 bg-white hover:bg-slate-100 text-slate-700 shadow-2xs"
            disabled={validPage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            title="Next Page"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>

          {/* Last Page */}
          <Button
            size="icon"
            variant="outline"
            className="h-7 w-7 border-slate-200 bg-white hover:bg-slate-100 text-slate-700 shadow-2xs"
            disabled={validPage >= totalPages}
            onClick={() => setCurrentPage(totalPages)}
            title="Last Page"
          >
            <ChevronsRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
