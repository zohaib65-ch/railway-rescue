"use client";

import { useState } from "react";
import {
  Search,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Shield,
  ShieldAlert,
  History,
  FileCheck,
  Copy,
  Check,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CustomerReferencesTable } from "@/components/admin/customer-references-table";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface CustomerReference {
  trainRequestId: string;
  trainNumber: string;
  reference: string;
  publisherCompany: string;
  assignedTo: string | null;
  createdAt: string;
}

const MOCK_REFERENCES: CustomerReference[] = [
  {
    trainRequestId: "TR-001",
    trainNumber: "DGS 49345",
    reference: "REF-DBC-2024-AM-8411",
    publisherCompany: "DB Cargo AG",
    assignedTo: null,
    createdAt: "2024-12-15T08:15:00",
  },
  {
    trainRequestId: "TR-002",
    trainNumber: "KT 42175",
    reference: "REF-TXL-2024-K-3302",
    publisherCompany: "TX Logistik AG",
    assignedTo: "Captrain Deutschland",
    createdAt: "2024-12-15T09:30:00",
  },
  {
    trainRequestId: "TR-003",
    trainNumber: "GA 62849",
    reference: "REF-CAP-2024-DU-9104",
    publisherCompany: "Captrain Deutschland GmbH",
    assignedTo: "Railpool GmbH",
    createdAt: "2024-12-15T06:00:00",
  },
  {
    trainRequestId: "TR-004",
    trainNumber: "EZ 51843",
    reference: "REF-DB-2024-NNR-1902",
    publisherCompany: "DB Cargo AG",
    assignedTo: "LTE Germany GmbH",
    createdAt: "2024-12-15T11:20:00",
  },
];

const PRESET_REASONS = [
  "EBA Federal Railway Authority audit compliance check",
  "Incident & insurance liability dispute review (INC-2024)",
  "Cross-EVU billing discrepancy resolution",
  "Dispatcher emergency route re-clearance verification",
];

export function CustomerReferencesView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [revealedRefs, setRevealedRefs] = useState<Set<string>>(new Set());
  const [accessRequest, setAccessRequest] = useState<CustomerReference | null>(null);
  const [accessReason, setAccessReason] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [auditTrail, setAuditTrail] = useState<
    Array<{ id: string; timestamp: string; trainId: string; trainNr: string; reason: string }>
  >([
    {
      id: "AUD-991",
      timestamp: "15.12.2024, 08:45:12",
      trainId: "TR-002",
      trainNr: "KT 42175",
      reason: "Initial safety compliance check per EBA regulation #482",
    },
  ]);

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
    if (revealedRefs.has(reference.trainRequestId)) {
      toggleReveal(reference.trainRequestId);
    } else {
      setAccessRequest(reference);
      setAccessReason("");
    }
  };

  const confirmReveal = () => {
    if (!accessRequest || accessReason.trim().length < 8) return;
    toggleReveal(accessRequest.trainRequestId);

    const now = new Date();
    const formattedDate = now.toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    setAuditTrail((trail) => [
      {
        id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: formattedDate,
        trainId: accessRequest.trainRequestId,
        trainNr: accessRequest.trainNumber,
        reason: accessReason.trim(),
      },
      ...trail,
    ]);

    setAccessRequest(null);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4 sm:space-y-6 bg-[#edf1f5] p-3.5 sm:p-5 lg:p-6 min-h-screen">
      {/* Top Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title="Customer Reference Compliance Audit"
          description="Restricted administrative access to sealed customer tracking references with mandatory audit logging"
        />

        <div className="flex items-center gap-1.5 rounded-lg bg-[#0f1d2e] border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 w-fit font-mono shadow-2xs">
          <Shield className="h-3.5 w-3.5 text-amber-400" />
          <span>EBA Compliance Locked</span>
        </div>
      </div>

      {/* ──────── Security Warning Notice Banner ──────── */}
      <div className="rounded-xl border border-amber-300/80 bg-amber-50/80 p-4 shadow-2xs">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800 border border-amber-300">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <p className="text-xs sm:text-sm font-bold text-amber-950">
              Confidentiality Protocol — Protected Customer References
            </p>
            <p className="text-[11.5px] sm:text-xs text-amber-800/90 leading-relaxed">
              Customer references are encrypted and sealed upon publishing to protect shipper confidentiality. Accessing or unmasking reference IDs is strictly recorded in the immutable platform audit log.
            </p>
          </div>
        </div>
      </div>

      {/* ──────── Search & Filter Control Bar ──────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 shadow-2xs">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search by train number, request ID, or EVU..."
            className="pl-9 bg-slate-50 border-slate-200 text-xs sm:text-sm h-9 sm:h-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>
            Showing <strong className="text-slate-800">{filtered.length}</strong> of {MOCK_REFERENCES.length} records
          </span>
        </div>
      </div>

      {/* ──────── DESKTOP TABLE VIEW ──────── */}
      <div className="hidden md:block">
        <CustomerReferencesTable
          references={filtered}
          revealedRefs={revealedRefs}
          copiedId={copiedId}
          onRequestReveal={requestReveal}
          onCopy={copyToClipboard}
        />
      </div>

      {/* ──────── MOBILE CARDS VIEW ──────── */}
      <div className="md:hidden space-y-3.5">
        {filtered.map((ref) => {
          const isRevealed = revealedRefs.has(ref.trainRequestId);
          return (
            <Card
              key={ref.trainRequestId}
              className="border-slate-200 bg-white shadow-2xs rounded-xl overflow-hidden"
            >
              <CardContent className="p-4 space-y-3">
                {/* Header: Train Number, ID & Reveal Button */}
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-base font-bold font-mono text-slate-950">{ref.trainNumber}</p>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-mono font-bold text-slate-600 border border-slate-200">
                        {ref.trainRequestId}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium mt-0.5">{ref.publisherCompany}</p>
                  </div>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => requestReveal(ref)}
                    className={`text-xs h-8 font-semibold shrink-0 cursor-pointer shadow-2xs ${
                      isRevealed
                        ? "border-slate-300 text-slate-700"
                        : "border-amber-300 bg-amber-50 text-amber-900"
                    }`}
                  >
                    {isRevealed ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5 mr-1" /> Hide
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5 mr-1 text-amber-600" /> Reveal
                      </>
                    )}
                  </Button>
                </div>

                {/* Details Box */}
                <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-2.5 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Contractor:</span>
                    <span className="font-semibold text-slate-800">{ref.assignedTo || "Pending"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Created:</span>
                    <span className="font-mono text-slate-700">{new Date(ref.createdAt).toLocaleDateString("de-DE")}</span>
                  </div>
                </div>

                {/* Customer Reference Display */}
                <div className="pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Customer Reference:
                  </span>
                  {isRevealed ? (
                    <div className="flex items-center justify-between rounded-lg border border-amber-300 bg-amber-50 p-2.5 text-xs font-mono font-bold text-amber-900 shadow-2xs">
                      <div className="flex items-center gap-1.5 truncate">
                        <Unlock className="h-4 w-4 text-amber-600 shrink-0" />
                        <span className="truncate">{ref.reference}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(ref.reference, ref.trainRequestId)}
                        className="ml-2 text-amber-800 hover:text-amber-950 p-1 shrink-0"
                      >
                        {copiedId === ref.trainRequestId ? (
                          <Check className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 p-2.5 text-xs font-mono text-slate-500 select-none">
                      <Lock className="h-4 w-4 text-slate-400 shrink-0" />
                      <span>••••••••••••••••••••</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* ──────── Immutable Audit Trail Log ──────── */}
      {auditTrail.length > 0 && (
        <Card className="border-slate-200 bg-white shadow-2xs rounded-xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 bg-slate-50/70 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <History className="h-4 w-4 text-[#2b79ff]" />
                Recent Compliance Access Audit Log
              </CardTitle>
              <span className="text-[11px] font-mono text-slate-500 font-medium">
                {auditTrail.length} recorded events
              </span>
            </div>
            <CardDescription className="text-xs text-slate-500">
              Immutable session log tracking administrator unmask operations with reason codes.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4 sm:p-5 space-y-2.5">
            {auditTrail.map((entry) => (
              <div
                key={entry.id}
                className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs space-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="font-mono text-[#2b79ff]">{entry.trainId}</span>
                    <span>({entry.trainNr})</span>
                  </div>
                  <span className="font-mono text-slate-500 text-[10.5px]">{entry.timestamp}</span>
                </div>
                <p className="text-slate-700 font-medium pl-3.5 text-[11.5px]">
                  <strong className="text-slate-500 font-normal">Audit Purpose: </strong>
                  {entry.reason}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* ──────── MODAL: Compliance Access Reason Dialog ──────── */}
      <Dialog open={!!accessRequest} onOpenChange={() => setAccessRequest(null)}>
        <DialogContent className="w-[calc(100vw-2rem)] max-w-md p-5 bg-white border-slate-200 shadow-2xl rounded-2xl">
          <DialogHeader className="pb-2 border-b border-slate-100">
            <DialogTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileCheck className="h-5 w-5 text-amber-600" />
              Record Compliance Access Reason
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-600 mt-1">
              Federal compliance requires documenting the business reason before revealing the customer reference for <strong className="text-slate-900">{accessRequest?.trainNumber}</strong> ({accessRequest?.trainRequestId}).
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2">
            {/* Quick Reason Suggestions */}
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-500">Quick Pre-set Reasons:</span>
              <div className="flex flex-col gap-1">
                {PRESET_REASONS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAccessReason(preset)}
                    className="text-left text-[11px] text-slate-700 hover:text-blue-700 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-lg p-2 transition-colors cursor-pointer"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              <label htmlFor="accessReason" className="text-xs font-semibold text-slate-700">
                Detailed Audit Justification <span className="text-destructive">*</span>
              </label>
              <Textarea
                id="accessReason"
                value={accessReason}
                onChange={(e) => setAccessReason(e.target.value)}
                placeholder="Enter regulatory justification or ticket reference (min. 8 characters)..."
                rows={3}
                className="bg-white text-xs"
              />
              {accessReason.trim().length > 0 && accessReason.trim().length < 8 && (
                <p className="text-[11px] text-destructive">At least 8 characters are required.</p>
              )}
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0 pt-3 border-t border-slate-100">
            <Button variant="outline" size="sm" onClick={() => setAccessRequest(null)} className="text-xs border-slate-300">
              Cancel
            </Button>
            <Button
              size="sm"
              disabled={accessReason.trim().length < 8}
              onClick={confirmReveal}
              className="bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs shadow-2xs"
            >
              <Eye className="mr-1.5 h-4 w-4" /> Record & Reveal Reference
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
