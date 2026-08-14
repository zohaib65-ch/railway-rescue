"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ScrollText,
  ArrowUpDown,
  Eye,
  SlidersHorizontal,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
const events: AuditEvent[] = [
  {
    id: "AUD-001",
    userId: "usr-001",
    userName: "Hans Müller",
    ipAddress: "192.168.1.45",
    actionType: AuditEventType.REQUEST_CREATED,
    timestamp: "2024-12-15T08:15:00",
    metadata: "Train request TR-001 created",
  },
  {
    id: "AUD-002",
    userId: "usr-002",
    userName: "Anna Schmidt",
    ipAddress: "10.0.0.12",
    actionType: AuditEventType.BID_SUBMITTED,
    timestamp: "2024-12-15T09:00:00",
    metadata: "Bid BID-001 submitted for TR-001 at €4,200",
  },
  {
    id: "AUD-003",
    userId: "usr-001",
    userName: "Hans Müller",
    ipAddress: "192.168.1.45",
    actionType: AuditEventType.BID_ACCEPTED,
    timestamp: "2024-12-15T09:30:00",
    metadata: "Bid BID-003 accepted for TR-002",
  },
  {
    id: "AUD-004",
    userId: "usr-004",
    userName: "Maria Fischer",
    ipAddress: "172.16.0.1",
    actionType: AuditEventType.REGISTRATION_APPROVED,
    timestamp: "2024-12-14T16:00:00",
    metadata: "Registration REG-003 approved (EuroRail Express)",
  },
  {
    id: "AUD-005",
    userId: "usr-004",
    userName: "Maria Fischer",
    ipAddress: "172.16.0.1",
    actionType: AuditEventType.CUSTOMER_REFERENCE_ACCESSED,
    timestamp: "2024-12-15T10:00:00",
    metadata: "Admin accessed customer reference REF-DB-2024-HH-4821",
  },
  {
    id: "AUD-006",
    userId: "usr-003",
    userName: "Klaus Weber",
    ipAddress: "10.0.1.100",
    actionType: AuditEventType.SERVICE_OFFER_SUBMITTED,
    timestamp: "2024-12-15T08:45:00",
    metadata: "Service offer SO-001 for SR-001 at €850",
  },
  {
    id: "AUD-007",
    userId: "usr-001",
    userName: "Hans Müller",
    ipAddress: "192.168.1.45",
    actionType: AuditEventType.RESERVATION_LOCKED,
    timestamp: "2024-12-15T09:31:00",
    metadata: "10-min concurrency lock for TR-002",
  },
  {
    id: "AUD-008",
    userId: "usr-002",
    userName: "Anna Schmidt",
    ipAddress: "10.0.0.12",
    actionType: AuditEventType.USER_LOGIN,
    timestamp: "2024-12-15T08:00:00",
    metadata: "Login from FlixTrain GmbH",
  },
];
const colors: Record<string, string> = {
  [AuditEventType.BID_SUBMITTED]:
    "bg-blue-500/10 text-blue-500 border-blue-500/30",
  [AuditEventType.BID_ACCEPTED]:
    "bg-emerald-500/10 text-emerald-600 border-emerald-500/30",
  [AuditEventType.REQUEST_CREATED]:
    "bg-primary/10 text-primary border-primary/30",
  [AuditEventType.REGISTRATION_APPROVED]:
    "bg-emerald-500/10 text-emerald-600 border-emerald-500/30",
  [AuditEventType.CUSTOMER_REFERENCE_ACCESSED]:
    "bg-warning/10 text-warning border-warning/30",
  [AuditEventType.RESERVATION_LOCKED]:
    "bg-orange-500/10 text-orange-600 border-orange-500/30",
  [AuditEventType.SERVICE_OFFER_SUBMITTED]:
    "bg-blue-500/10 text-blue-500 border-blue-500/30",
  [AuditEventType.USER_LOGIN]:
    "bg-gray-500/10 text-gray-600 border-gray-500/30",
};
const label = (type: AuditEventType) => type.replace(/_/g, " ");

export function AuditLogView() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [page, setPage] = useState(1);
  const [size, setSize] = useState("5");
  const [selected, setSelected] = useState<AuditEvent | null>(null);
  const filtered = useMemo(
    () =>
      events
        .filter((event) => {
          const q = query.toLowerCase();
          return (
            (!q ||
              [
                event.userName,
                event.userId,
                event.ipAddress,
                event.actionType,
                event.metadata,
              ].some((value) => value.toLowerCase().includes(q))) &&
            (type === "all" || event.actionType === type)
          );
        })
        .sort((a, b) =>
          sort === "newest"
            ? +new Date(b.timestamp) - +new Date(a.timestamp)
            : +new Date(a.timestamp) - +new Date(b.timestamp),
        ),
    [query, sort, type],
  );
  const perPage = Number(size);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage,
  );
  const resetPage = () => setPage(1);
  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Immutable Audit Log"
        description="Complete, read-only history of platform events"
      />
      <Card>
        <CardContent className="grid gap-3 p-4 md:grid-cols-[1fr_220px_160px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search users, IP, actions or metadata…"
              className="pl-10"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                resetPage();
              }}
            />
          </div>
          <Select
            value={type}
            onValueChange={(value) => {
              setType(value);
              resetPage();
            }}
          >
            <SelectTrigger>
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All event types</SelectItem>
              {[...new Set(events.map((event) => event.actionType))].map(
                (item) => (
                  <SelectItem value={item} key={item}>
                    {label(item)}
                  </SelectItem>
                ),
              )}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            onClick={() =>
              setSort((value) => (value === "newest" ? "oldest" : "newest"))
            }
          >
            <ArrowUpDown className="mr-2 h-4 w-4" />
            {sort === "newest" ? "Newest first" : "Oldest first"}
          </Button>
        </CardContent>
      </Card>
      <Card className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Event</TableHead>
              <TableHead>User / IP</TableHead>
              <TableHead>Timestamp</TableHead>
              <TableHead className="hidden lg:table-cell">Metadata</TableHead>
              <TableHead className="text-right">Detail</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.length ? (
              visible.map((event) => (
                <TableRow key={event.id}>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`font-mono text-xs ${colors[event.actionType] ?? ""}`}
                    >
                      {label(event.actionType)}
                    </Badge>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {event.id}
                    </p>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm font-medium">{event.userName}</p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {event.userId} · {event.ipAddress}
                    </p>
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                    {new Date(event.timestamp).toLocaleString("de-DE")}
                  </TableCell>
                  <TableCell className="hidden max-w-80 truncate text-xs text-muted-foreground lg:table-cell">
                    {event.metadata}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      aria-label={`View ${event.id}`}
                      onClick={() => setSelected(event)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5}>
                  <EmptyState
                    icon={ScrollText}
                    title="No events found"
                    description="Change the search or filter to view events."
                  />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
      <div className="space-y-3 md:hidden">
        {visible.length ? (
          visible.map((event) => (
            <Card key={event.id}>
              <CardContent className="space-y-2 p-4">
                <div className="flex justify-between gap-2">
                  <Badge
                    variant="outline"
                    className={`font-mono text-xs ${colors[event.actionType] ?? ""}`}
                  >
                    {label(event.actionType)}
                  </Badge>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setSelected(event)}
                  >
                    Details
                  </Button>
                </div>
                <p className="text-sm font-medium">{event.userName}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(event.timestamp).toLocaleString("de-DE")} ·{" "}
                  {event.ipAddress}
                </p>
                <p className="text-xs text-muted-foreground">
                  {event.metadata}
                </p>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="p-4">
              <EmptyState
                icon={ScrollText}
                title="No events found"
                description="Change the search or filter to view events."
              />
            </CardContent>
          </Card>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <span>
          Showing {filtered.length ? (currentPage - 1) * perPage + 1 : 0}–
          {Math.min(currentPage * perPage, filtered.length)} of{" "}
          {filtered.length} events
        </span>
        <div className="flex items-center gap-2">
          <Select
            value={size}
            onValueChange={(value) => {
              setSize(value);
              resetPage();
            }}
          >
            <SelectTrigger className="h-8 w-24">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5">5 / page</SelectItem>
              <SelectItem value="10">10 / page</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span>
            Page {currentPage} / {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => setPage(currentPage + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Audit event {selected?.id}</DialogTitle>
            <DialogDescription>
              Immutable event record and captured context.
            </DialogDescription>
          </DialogHeader>
          {selected && (
            <dl className="grid grid-cols-[110px_1fr] gap-x-3 gap-y-3 rounded-lg border p-4 text-sm">
              <dt className="text-muted-foreground">Action</dt>
              <dd>
                <Badge
                  variant="outline"
                  className={colors[selected.actionType]}
                >
                  {label(selected.actionType)}
                </Badge>
              </dd>
              <dt className="text-muted-foreground">Actor</dt>
              <dd>
                {selected.userName}{" "}
                <span className="font-mono text-xs text-muted-foreground">
                  ({selected.userId})
                </span>
              </dd>
              <dt className="text-muted-foreground">Timestamp</dt>
              <dd>{new Date(selected.timestamp).toLocaleString("de-DE")}</dd>
              <dt className="text-muted-foreground">IP address</dt>
              <dd className="font-mono">{selected.ipAddress}</dd>
              <dt className="text-muted-foreground">Context</dt>
              <dd>{selected.metadata}</dd>
            </dl>
          )}
          <DialogFooter>
            <Button onClick={() => setSelected(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
