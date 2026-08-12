"use client";

import { useState } from "react";
import { Search, ChevronLeft, ChevronRight, ScrollText } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { EmptyState } from "@/components/feedback/empty-state";
import { AuditEventType } from "@/lib/constants/status";

interface AuditEvent {
  id: string;
  userId: string;
  userName: string;
  ipAddress: string;
  actionType: AuditEventType;
  timestamp: string;
  metadata: string;
}

const MOCK_AUDIT_EVENTS: AuditEvent[] = [
  { id: "AUD-001", userId: "usr-001", userName: "Hans Müller", ipAddress: "192.168.1.45", actionType: AuditEventType.REQUEST_CREATED, timestamp: "2024-12-15T08:15:00", metadata: "Train request TR-001 created" },
  { id: "AUD-002", userId: "usr-002", userName: "Anna Schmidt", ipAddress: "10.0.0.12", actionType: AuditEventType.BID_SUBMITTED, timestamp: "2024-12-15T09:00:00", metadata: "Bid BID-001 submitted for TR-001 at €4,200" },
  { id: "AUD-003", userId: "usr-001", userName: "Hans Müller", ipAddress: "192.168.1.45", actionType: AuditEventType.BID_ACCEPTED, timestamp: "2024-12-15T09:30:00", metadata: "Bid BID-003 accepted for TR-002" },
  { id: "AUD-004", userId: "usr-004", userName: "Maria Fischer", ipAddress: "172.16.0.1", actionType: AuditEventType.REGISTRATION_APPROVED, timestamp: "2024-12-14T16:00:00", metadata: "Registration REG-003 approved (EuroRail Express)" },
  { id: "AUD-005", userId: "usr-004", userName: "Maria Fischer", ipAddress: "172.16.0.1", actionType: AuditEventType.CUSTOMER_REFERENCE_ACCESSED, timestamp: "2024-12-15T10:00:00", metadata: "Admin accessed customer reference REF-DB-2024-HH-4821" },
  { id: "AUD-006", userId: "usr-003", userName: "Klaus Weber", ipAddress: "10.0.1.100", actionType: AuditEventType.SERVICE_OFFER_SUBMITTED, timestamp: "2024-12-15T08:45:00", metadata: "Service offer SO-001 for SR-001 at €850" },
  { id: "AUD-007", userId: "usr-001", userName: "Hans Müller", ipAddress: "192.168.1.45", actionType: AuditEventType.RESERVATION_LOCKED, timestamp: "2024-12-15T09:31:00", metadata: "10-min concurrency lock for TR-002" },
  { id: "AUD-008", userId: "usr-002", userName: "Anna Schmidt", ipAddress: "10.0.0.12", actionType: AuditEventType.USER_LOGIN, timestamp: "2024-12-15T08:00:00", metadata: "Login from FlixTrain GmbH" },
];

const EVENT_TYPE_COLORS: Record<string, string> = {
  [AuditEventType.BID_SUBMITTED]: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  [AuditEventType.BID_ACCEPTED]: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  [AuditEventType.REQUEST_CREATED]: "bg-primary/10 text-primary border-primary/30",
  [AuditEventType.REQUEST_CANCELLED]: "bg-red-500/10 text-red-400 border-red-500/30",
  [AuditEventType.REGISTRATION_APPROVED]: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  [AuditEventType.CUSTOMER_REFERENCE_ACCESSED]: "bg-warning/10 text-warning border-warning/30",
  [AuditEventType.RESERVATION_LOCKED]: "bg-orange-500/10 text-orange-400 border-orange-500/30",
  [AuditEventType.SERVICE_OFFER_SUBMITTED]: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  [AuditEventType.USER_LOGIN]: "bg-gray-500/10 text-gray-400 border-gray-500/30",
};

export function AuditLogView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = MOCK_AUDIT_EVENTS.filter((e) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      e.userName.toLowerCase().includes(q) ||
      e.actionType.toLowerCase().includes(q) ||
      e.metadata.toLowerCase().includes(q) ||
      e.userId.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Immutable Audit Log" description="Complete history of platform events — read-only" />

      {/* Search */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search events, users, actions..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
      </div>

      {/* Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead className="hidden md:table-cell">IP Address</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Timestamp</TableHead>
              <TableHead className="hidden lg:table-cell">Metadata</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5}>
                  <EmptyState icon={ScrollText} title="No events found" description="No audit events match your search." />
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((event) => (
                <TableRow key={event.id}>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium">{event.userName}</p>
                      <p className="text-xs text-muted-foreground font-mono">{event.userId}</p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell font-mono text-xs text-muted-foreground">
                    {event.ipAddress}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`text-xs font-mono ${EVENT_TYPE_COLORS[event.actionType] || ""}`}>
                      {event.actionType.replace(/_/g, " ")}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                    {new Date(event.timestamp).toLocaleString("de-DE")}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-xs text-muted-foreground max-w-[300px] truncate">
                    {event.metadata}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <p>Showing {filtered.length} event{filtered.length !== 1 ? "s" : ""}</p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span>Page {page}</span>
          <Button variant="outline" size="sm" disabled onClick={() => setPage(page + 1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
