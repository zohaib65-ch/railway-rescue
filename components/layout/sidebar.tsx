"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  Map,
  Train,
  FilePlus,
  Wrench,
  UserCheck,
  FileSearch,
  ScrollText,
  Archive,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Role } from "@/lib/auth/types";
import { LogoutButton } from "@/components/auth/logout-button";
import { useTranslation } from "@/components/i18n/locale-provider";

interface NavItem {
  labelKey: string;
  href: string;
  icon: LucideIcon;
  roles?: Role[];
}

const platformNav: NavItem[] = [
  { labelKey: "nav.dashboard", href: "/app/dashboard", icon: LayoutDashboard },
  { labelKey: "nav.network", href: "/app/dashboard?view=network", icon: Map, roles: [Role.EVU_PUBLISHING, Role.EVU_BIDDING, Role.ADMIN] },
  { labelKey: "nav.trains", href: "/app/trains", icon: Train },
  { labelKey: "nav.publish", href: "/app/trains/new", icon: FilePlus, roles: [Role.EVU_PUBLISHING, Role.ADMIN] },
  { labelKey: "nav.technical", href: "/app/technical-services", icon: Wrench, roles: [Role.EVU_PUBLISHING, Role.WTU_INSPECTOR, Role.ADMIN] },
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

  const filterByRole = (items: NavItem[]) =>
    items.filter((item) => !item.roles || item.roles.includes(userRole));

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

      const longestMatchLength = Math.max(
        0,
        ...allItems.map((item) => item.pathname.length)
      );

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

  return (
    <aside className="hidden lg:flex lg:w-[110px] lg:flex-col lg:border-r lg:border-slate-700/80 bg-[#121b2b] text-slate-200 shadow-[inset_-1px_0_0_rgba(148,163,184,0.18)]">
      <div className="flex h-[72px] items-center justify-center border-b border-slate-700/80 px-2">
        <div className="flex flex-col items-center gap-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#c62828] shadow-sm">
            <Train className="h-4 w-4 text-white" />
          </div>
          <div className="text-center leading-none">
            <div className="text-[9px] font-black uppercase tracking-[0.16em] text-white">
              Rescue
            </div>
            <div className="text-[9px] font-black uppercase tracking-[0.16em] text-[#ff5a5a]">
              Platform
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-2 px-2 py-4">
        {visiblePlatformNav.map((item) => {
          const isActive = isNavActive(item.href);
          return (
            <Link
              key={item.href + item.labelKey}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-2 rounded-xl border px-1 py-3 text-[11px] font-medium transition-all",
                isActive
                  ? "border-[#1f2d42] bg-[#c62828] text-white shadow-inner"
                  : "border-transparent bg-transparent text-slate-300 hover:bg-slate-800/80 hover:text-white"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="leading-tight text-center">{tr(item.labelKey)}</span>
            </Link>
          );
        })}

        <div className="my-4 h-px bg-slate-700/80" />

        {visibleAdminNav.map((item) => {
          const isActive = isNavActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-2 rounded-xl border px-1 py-3 text-[11px] font-medium transition-all",
                isActive
                  ? "border-[#1f2d42] bg-[#c62828] text-white shadow-inner"
                  : "border-transparent bg-transparent text-slate-300 hover:bg-slate-800/80 hover:text-white"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="leading-tight text-center">{tr(item.labelKey)}</span>
            </Link>
          );
        })}
      </div>

      <div className="border-t border-slate-700/80 p-3">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-xs font-semibold text-slate-100">
            {userName.split(" ").map((n) => n[0]).join("")}
          </div>
          <div className="text-[10px] text-slate-300">{companyName}</div>
          <div className="w-full">
            <LogoutButton className="text-slate-300 hover:text-white" />
          </div>
        </div>
      </div>
    </aside>
  );
}
