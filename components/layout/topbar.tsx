"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bell,
  CalendarDays,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Globe,
  Menu,
  Train,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/components/i18n/locale-provider";
import { usePlatformFilters, type RequestFilter } from "@/components/layout/platform-filters-provider";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TopbarProps {
  userName: string;
  userRole: string;
  onMenuClick: () => void;
}
interface Notification {
  id: string;
  titleKey: string;
  detailKey: string;
  timeKey: string;
  unread: boolean;
  href: string;
}
const initialNotifications: Notification[] = [
  {
    id: "n1",
    titleKey: "notifications.newBid",
    detailKey: "notifications.newBidDetail",
    timeKey: "time.twoMinutes",
    unread: true,
    href: "/app/trains/TR-001/bids",
  },
  {
    id: "n2",
    titleKey: "notifications.lock",
    detailKey: "notifications.lockDetail",
    timeKey: "time.eightMinutes",
    unread: true,
    href: "/app/dashboard",
  },
  {
    id: "n3",
    titleKey: "notifications.serviceOffer",
    detailKey: "notifications.serviceDetail",
    timeKey: "time.twentySixMinutes",
    unread: false,
    href: "/app/technical-services",
  },
];
const regions = [
  { key: "topbar.allRegions", value: null },
  { key: "region.nord", value: "Nord" },
  { key: "region.sued", value: "Süd" },
  { key: "region.west", value: "West" },
  { key: "region.ost", value: "Ost" },
];
const requestTypes = [
  { key: "topbar.all", value: "all" },
  { key: "topbar.takeover", value: "takeover" },
  { key: "topbar.service", value: "service" },
  { key: "topbar.assigned", value: "assigned" },
] as const satisfies ReadonlyArray<{ key: string; value: RequestFilter }>;
const toInputDate = (date: Date) => date.toISOString().slice(0, 10);

export function Topbar({ userName, userRole, onMenuClick }: TopbarProps) {
  const { locale, setLocale, tr } = useTranslation();
  const { date, setDate, regions: selectedRegions, setRegions, requestFilter, setRequestFilter } = usePlatformFilters();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const dateLabel = useMemo(
    () =>
      date.toLocaleDateString(locale === "de" ? "de-DE" : "en-GB", {
        weekday: "short",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    [date, locale],
  );
  const unread = notifications.filter((item) => item.unread).length;
  const moveDay = (amount: number) => {
    const next = new Date(date);
    next.setDate(next.getDate() + amount);
    setDate(next);
  };
  const chooseNotification = (id: string) =>
    setNotifications((items) =>
      items.map((item) => (item.id === id ? { ...item, unread: false } : item)),
    );
  return (
    <header className="sticky top-0 z-40 flex min-h-[72px] items-center gap-2 border-b border-slate-700/80 bg-[#0d1727] px-3 py-2 text-slate-100 shadow-[0_1px_0_rgba(148,163,184,0.08)] sm:gap-3 sm:px-5">
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9 rounded-md text-slate-200 hover:bg-slate-800 lg:hidden"
        onClick={onMenuClick}
        aria-label="Toggle navigation"
      >
        <Menu className="h-5 w-5" />
      </Button>
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
          <Train className="h-4 w-4 text-white" />
        </div>
        <div className="text-xs font-black uppercase tracking-[0.06em] text-white sm:text-sm">
          Rescue <span className="text-primary">Platform</span>
        </div>
      </div>
      <div className="ml-auto flex flex-1 items-center justify-end gap-2 sm:gap-3">
        <div className="hidden items-center gap-2 xl:flex">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="h-auto gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800"
              >
                <span className="text-[11px] uppercase tracking-[0.12em] text-slate-400">
                  {tr("topbar.date")}
                </span>
                <CalendarDays className="h-4 w-4" />
                <span className="font-medium text-slate-100">{dateLabel}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-72 p-3">
              <DropdownMenuLabel>{tr("topbar.selectDate")}</DropdownMenuLabel>
              <div className="mt-2 flex items-center gap-1">
                <Button
                  size="icon"
                  variant="outline"
                  className="h-8 w-8"
                  onClick={() => moveDay(-1)}
                  aria-label={tr("topbar.previousDay")}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <input
                  aria-label="Operational date"
                  type="date"
                  value={toInputDate(date)}
                  onChange={(event) =>
                    setDate(new Date(`${event.target.value}T12:00:00`))
                  }
                  className="h-8 flex-1 rounded-md border bg-background px-2 text-sm"
                />
                <Button
                  size="icon"
                  variant="outline"
                  className="h-8 w-8"
                  onClick={() => moveDay(1)}
                  aria-label={tr("topbar.nextDay")}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="mt-2 w-full"
                onClick={() => setDate(new Date())}
              >
                {tr("topbar.today")}
              </Button>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="h-auto gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800"
              >
                <span className="text-[11px] uppercase tracking-[0.12em] text-slate-400">
                  {tr("topbar.region")}
                </span>
                <span className="font-medium text-slate-100">{tr(selectedRegions.length ? `region.${selectedRegions[0].toLowerCase().replace("ü", "ue")}` : "topbar.allRegions")}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {regions.map((item) => (
                <DropdownMenuItem key={item.key} onClick={() => setRegions(item.value ? [item.value] : [])}>
                  {tr(item.key)}
                  {(item.value ? selectedRegions.includes(item.value) : selectedRegions.length === 0) && (
                    <span className="ml-auto text-primary">✓</span>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="h-auto gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800"
              >
                <span className="text-[11px] uppercase tracking-[0.12em] text-slate-400">
                  {tr("topbar.request")}
                </span>
                <span className="font-medium text-slate-100">
                  {tr(requestTypes.find((item) => item.value === requestFilter)?.key ?? "topbar.all")}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {requestTypes.map((item) => (
                <DropdownMenuItem
                  key={item.value}
                  onClick={() => setRequestFilter(item.value)}
                >
                  {tr(item.key)}
                  {requestFilter === item.value && (
                    <span className="ml-auto text-primary">✓</span>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-3">
          <span className="hidden rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wide text-slate-300 sm:inline">
            {userRole.replaceAll("_", " ")}
          </span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label={tr("language")}
                className="h-9 w-9 rounded-full text-slate-200 hover:bg-slate-800"
              >
                <Globe className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{tr("language")}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setLocale("en")}>
                🇬🇧 {tr("language.english")}{" "}
                {locale === "en" && <span className="ml-auto">✓</span>}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLocale("de")}>
                🇩🇪 {tr("language.german")}{" "}
                {locale === "de" && <span className="ml-auto">✓</span>}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`${tr("notifications.title")}${unread ? `, ${tr("notifications.new", { count: unread })}` : ""}`}
            className="relative h-9 w-9 rounded-full text-slate-200 hover:bg-slate-800"
            onClick={() => setNotificationsOpen(true)}
          >
            <Bell className="h-4 w-4" />
            {unread > 0 && (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-warning ring-2 ring-[#0d1727]" />
            )}
          </Button>
          <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/80 px-2 py-1.5 sm:gap-3">
            <Link
              href="/app/settings"
              aria-label="Open account settings"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-xs font-semibold text-slate-100 transition-colors hover:bg-slate-600"
            >
              {userName
                .split(" ")
                .map((name) => name[0])
                .join("")}
            </Link>
            <div className="hidden min-w-0 pr-1 text-left lg:block">
              <div className="truncate text-sm font-medium text-white">
                {userName}
              </div>
              <div className="truncate text-[10px] uppercase tracking-[0.12em] text-slate-400">
                {userRole}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Sheet open={notificationsOpen} onOpenChange={setNotificationsOpen}>
        <SheetContent
          side="right"
          className="w-full overflow-y-auto sm:max-w-md"
        >
          <SheetHeader>
            <SheetTitle className="flex items-center justify-between gap-3">
              {tr("notifications.title")}{" "}
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                {tr("notifications.new", { count: unread })}
              </span>
            </SheetTitle>
            <SheetDescription>
              {tr("notifications.description")}
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 flex justify-end">
            <Button
              size="sm"
              variant="outline"
              disabled={unread === 0}
              onClick={() =>
                setNotifications((items) =>
                  items.map((item) => ({ ...item, unread: false })),
                )
              }
            >
              <CheckCheck className="mr-1 h-4 w-4" /> {tr("notifications.markRead")}
            </Button>
          </div>
          <div className="mt-4 space-y-2">
            {notifications.length ? (
              notifications.map((item) => (
                <Link
                  href={item.href}
                  key={item.id}
                  onClick={() => {
                    chooseNotification(item.id);
                    setNotificationsOpen(false);
                  }}
                  className={`block rounded-lg border p-4 transition-colors hover:bg-muted ${item.unread ? "border-primary/30 bg-primary/5" : "border-border"}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold">{tr(item.titleKey)}</p>
                    {item.unread && (
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    )}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {tr(item.detailKey)}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {tr(item.timeKey)}
                  </p>
                </Link>
              ))
            ) : (
              <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                {tr("notifications.empty")}
              </p>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
