"use client";

import { Lock, Unlock, Eye, EyeOff, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type ColumnDef } from "@/components/ui/data-table";

export interface CustomerReferenceItem {
  trainRequestId: string;
  trainNumber: string;
  reference: string;
  publisherCompany: string;
  assignedTo: string | null;
  createdAt: string;
}

interface GetCustomerReferencesColumnsOptions {
  revealedRefs: Set<string>;
  copiedId: string | null;
  onRequestReveal: (item: CustomerReferenceItem) => void;
  onCopy: (text: string, id: string) => void;
}

export function getCustomerReferencesColumns({
  revealedRefs,
  copiedId,
  onRequestReveal,
  onCopy,
}: GetCustomerReferencesColumnsOptions): ColumnDef<CustomerReferenceItem>[] {
  return [
    {
      id: "trainRequestId",
      header: "Request ID",
      cell: (ref) => (
        <span className="font-mono font-bold text-xs text-slate-900">
          {ref.trainRequestId}
        </span>
      ),
    },
    {
      id: "trainNumber",
      header: "Train Number",
      cell: (ref) => (
        <span className="font-mono font-bold text-xs text-slate-950">
          {ref.trainNumber}
        </span>
      ),
    },
    {
      id: "publisherCompany",
      header: "Publishing EVU",
      cell: (ref) => (
        <span className="text-xs font-semibold text-slate-700">
          {ref.publisherCompany}
        </span>
      ),
    },
    {
      id: "assignedTo",
      header: "Assigned Contractor",
      cell: (ref) => (
        <span className="text-xs text-slate-600">
          {ref.assignedTo ? (
            <span className="font-semibold text-slate-800">{ref.assignedTo}</span>
          ) : (
            <span className="text-slate-400 italic">Unassigned (Open)</span>
          )}
        </span>
      ),
    },
    {
      id: "reference",
      header: "Customer Reference (Sealed)",
      cell: (ref) => {
        const isRevealed = revealedRefs.has(ref.trainRequestId);
        if (isRevealed) {
          return (
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-mono font-bold text-amber-900 shadow-2xs animate-in fade-in">
              <Unlock className="h-3.5 w-3.5 text-amber-600 shrink-0" />
              <span>{ref.reference}</span>
              <button
                type="button"
                onClick={() => onCopy(ref.reference, ref.trainRequestId)}
                className="ml-1 text-amber-700 hover:text-amber-900 cursor-pointer p-0.5"
                title="Copy to clipboard"
              >
                {copiedId === ref.trainRequestId ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          );
        }

        return (
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-mono text-slate-500 select-none">
            <Lock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span>••••••••••••••••</span>
          </span>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      headerClassName: "text-right",
      className: "text-right",
      cell: (ref) => {
        const isRevealed = revealedRefs.has(ref.trainRequestId);
        return (
          <Button
            size="sm"
            variant="outline"
            onClick={() => onRequestReveal(ref)}
            className={`text-xs h-8 font-semibold cursor-pointer shadow-2xs ${
              isRevealed
                ? "border-slate-300 text-slate-700 hover:bg-slate-100"
                : "border-amber-300 bg-amber-50/50 text-amber-900 hover:bg-amber-100"
            }`}
          >
            {isRevealed ? (
              <>
                <EyeOff className="h-3.5 w-3.5 mr-1" />
                Lock Ref
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 mr-1 text-amber-600" />
                Reveal (Audit)
              </>
            )}
          </Button>
        );
      },
    },
  ];
}
