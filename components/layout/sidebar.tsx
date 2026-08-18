"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Map,
  Train,
  FilePlus,
  Wrench,
  Settings,
  UserCheck,
  FileSearch,
  ScrollText,
  Archive,
  LogOut,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Role } from "@/lib/auth/types";
import { useTranslation } from "@/components/i18n/locale-provider";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface NavItem {
  labelKey: string;
  href: string;
  icon: LucideIcon;
  roles?: Role[];
}

const platformNav: NavItem[] = [
  { labelKey: "nav.dashboard", href: "/app/dashboard", icon: LayoutDashboard },
  { labelKey: "nav.network", href: "/app/dashboard?view=network", icon: Map, roles: [Role.EVU_PUBLISHING, Role.EVU_BIDDING, Role.ADMIN] },
  { labelKey: "nav.trains", href: "/app/trains", icon: Train, roles: [Role.EVU_PUBLISHING, Role.EVU_BIDDING, Role.ADMIN] },
  { labelKey: "nav.publish", href: "/app/trains/new", icon: FilePlus, roles: [Role.EVU_PUBLISHING, Role.EVU_BIDDING, Role.ADMIN] },
  {
    labelKey: "nav.technical",
    href: "/app/technical-services",
    icon: Wrench,
    roles: [Role.EVU_PUBLISHING, Role.EVU_BIDDING, Role.WTU_INSPECTOR, Role.ADMIN],
  },
  { labelKey: "nav.settings", href: "/app/settings", icon: Settings },
];

const adminNav: NavItem[] = [
  { labelKey: "nav.registrations", href: "/admin/registrations", icon: UserCheck, roles: [Role.ADMIN] },
  { labelKey: "nav.references", href: "/admin/customer-references", icon: FileSearch, roles: [Role.ADMIN] },
  { labelKey: "nav.audit", href: "/admin/audit-log", icon: ScrollText, roles: [Role.ADMIN] },
  { labelKey: "nav.archive", href: "/admin/archive", icon: Archive, roles: [Role.ADMIN] },
];

interface SidebarProps {
  userRole: Role;
  userName: string;
  companyName?: string;
}

export function Sidebar({ userRole, userName, companyName }: SidebarProps) {
  const { tr } = useTranslation();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const filterByRole = (items: NavItem[]) => items.filter((item) => !item.roles || item.roles.includes(userRole));

  const visiblePlatformNav = filterByRole(platformNav);
  const visibleAdminNav = filterByRole(adminNav);

  const isNavActive = (href: string) => {
    const currentPath = pathname || "";
    const currentView = searchParams.get("view");

    try {
      const target = new URL(href, "http://localhost");
      const targetPath = target.pathname;
      const targetView = target.searchParams.get("view");
      const allItems = [...visiblePlatformNav, ...visibleAdminNav]
        .map((item) => new URL(item.href, "http://localhost"))
        .filter((item) => {
          const itemPath = item.pathname;
          return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
        });

      const longestMatchLength = Math.max(0, ...allItems.map((item) => item.pathname.length));

      if (target.pathname === "/app/dashboard") {
        if (targetView === "network") {
          return currentPath === "/app/dashboard" && currentView === "network";
        }

        return currentPath === "/app/dashboard" && currentView !== "network" && target.pathname.length === longestMatchLength;
      }

      if (currentPath === targetPath) {
        return true;
      }

      if (currentPath.startsWith(`${targetPath}/`)) {
        return targetPath.length === longestMatchLength;
      }

      return false;
    } catch {
      return currentPath === href || currentPath.startsWith(`${href}/`);
    }
  };

  const handleConfirmLogout = () => {
    setIsLoggingOut(true);
    document.cookie = "demo-session=;path=/;max-age=0";
    document.cookie = "demo-role=;path=/;max-age=0";
    document.cookie = "demo-pending-role=;path=/;max-age=0";
    document.cookie = "demo-remember=;path=/;max-age=0";
    setTimeout(() => {
      router.push("/login");
      router.refresh();
    }, 200);
  };

  const initials = userName
    ? userName
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "EV";

  return (
    <>
      <aside className="hidden lg:flex lg:w-[130px] lg:flex-col lg:border-r lg:border-slate-700/80 bg-[#121b2b] text-slate-200 shadow-[inset_-1px_0_0_rgba(148,163,184,0.18)] h-full overflow-hidden shrink-0">
        {/* Scrollable Navigation Items */}
        <div className="flex-1 space-y-2 px-2 py-3 overflow-y-auto overflow-x-hidden min-h-0 [scrollbar-width:thin] [scrollbar-color:#334155_transparent]">
          {visiblePlatformNav.map((item) => {
            const isActive = isNavActive(item.href);
            return (
              <Link
                key={item.href + item.labelKey}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-2 rounded-xl border px-1 py-3 text-[11px] font-medium transition-all cursor-pointer",
                  isActive
                    ? "border-[#1f2d42] bg-[#c62828] text-white shadow-inner"
                    : "border-transparent bg-transparent text-slate-300 hover:bg-slate-800/80 hover:text-white",
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="leading-tight text-center">{tr(item.labelKey)}</span>
              </Link>
            );
          })}

          {visibleAdminNav.length > 0 && <div className="my-3 h-px bg-slate-700/80" />}

          {visibleAdminNav.map((item) => {
            const isActive = isNavActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-2 rounded-xl border px-1 py-3 text-[11px] font-medium transition-all cursor-pointer",
                  isActive
                    ? "border-[#1f2d42] bg-[#c62828] text-white shadow-inner"
                    : "border-transparent bg-transparent text-slate-300 hover:bg-slate-800/80 hover:text-white",
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="leading-tight text-center">{tr(item.labelKey)}</span>
              </Link>
            );
          })}
        </div>

        {/* User Profile & Logout Section — Pinned / Sticky at Bottom */}
        <div className="shrink-0 mt-auto border-t border-slate-700/80 p-2.5 bg-[#0f1725] z-10">
          <div className="flex flex-col items-center gap-2 rounded-xl border border-slate-700/60 bg-slate-800/40 p-2 text-center transition-all hover:border-slate-600 hover:bg-slate-800/70">
            {/* Avatar with Status Dot */}
            <div className="relative">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#2b79ff] to-[#175ad0] text-xs font-bold text-white shadow-sm ring-1 ring-white/15">
                {initials}
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0f1725] bg-emerald-500" />
            </div>

            {/* User & Company Name */}
            <div className="w-full min-w-0 px-0.5">
              <p className="truncate text-[11px] font-bold text-slate-100" title={userName}>
                {userName}
              </p>
              {companyName && (
                <p className="truncate text-[9px] font-medium text-slate-400" title={companyName}>
                  {companyName}
                </p>
              )}
            </div>

            {/* Logout Trigger Button */}
            <button
              type="button"
              onClick={() => setLogoutModalOpen(true)}
              className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/80 py-1.5 text-[11px] font-medium text-slate-300 transition-colors hover:border-red-500/50 hover:bg-red-500/15 hover:text-red-300 active:scale-98"
              title="Sign out of platform"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Logout Confirmation Dialog Modal */}
      <Dialog open={logoutModalOpen} onOpenChange={setLogoutModalOpen}>
        <DialogContent className="sm:max-w-md bg-white border-slate-200">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-1">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <DialogTitle className="text-base font-bold text-slate-900">Sign out of Railway Rescue?</DialogTitle>
                <DialogDescription className="text-xs text-slate-500 mt-0.5">Are you sure you want to end your current session?</DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
            <p>
              You will be signed out of <strong>{companyName || "your account"}</strong> ({userName}) and returned to the platform login page.
            </p>
          </div>

          <DialogFooter className="gap-2 sm:gap-0 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setLogoutModalOpen(false)}
              className="cursor-pointer border-slate-300 text-slate-700 hover:bg-slate-100"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleConfirmLogout}
              disabled={isLoggingOut}
              className="cursor-pointer bg-red-600 text-white hover:bg-red-700 font-semibold"
            >
              <LogOut className="h-4 w-4 mr-1.5" />
              {isLoggingOut ? "Signing out..." : "Confirm Sign Out"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
